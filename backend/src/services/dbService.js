import { supabase } from '../config/db.js';
import logger from '../utils/logger.js';

const dbService = {
  // Get all tickets with filtering, searching, and sorting
  getAllTickets: async (filters = {}) => {
    const { status, priority, category, team, search } = filters;

    let query = supabase.from('tickets').select('*');

    if (status) query = query.eq('status', status);
    if (priority) query = query.eq('priority', priority);
    if (category) query = query.eq('category', category);
    if (team) query = query.eq('assigned_team', team);
    
    if (search) {
      query = query.or(`title.ilike.%${search}%,description.ilike.%${search}%,name.ilike.%${search}%,email.ilike.%${search}%`);
    }

    // Order by created_at descending
    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;
    if (error) {
      logger.error(`Supabase getAllTickets error: ${error.message}`);
      throw error;
    }
    return data || [];
  },

  // Get single ticket by ID and include its audit logs
  getTicketById: async (id) => {
    const { data: ticket, error: ticketError } = await supabase
      .from('tickets')
      .select('*')
      .eq('id', id)
      .single();

    if (ticketError) {
      logger.error(`Supabase getTicketById error: ${ticketError.message}`);
      return null;
    }

    const { data: logs, error: logsError } = await supabase
      .from('ticket_logs')
      .select('*')
      .eq('ticket_id', id)
      .order('updated_at', { ascending: true });

    return {
      ...ticket,
      logs: logsError ? [] : (logs || [])
    };
  },

  // Insert new ticket and add initial log entry
  createTicket: async (ticketData) => {
    const { data: ticket, error: ticketError } = await supabase
      .from('tickets')
      .insert([ticketData])
      .select()
      .single();

    if (ticketError) {
      logger.error(`Supabase createTicket error: ${ticketError.message}`);
      throw ticketError;
    }

    // Add audit log
    const { error: logError } = await supabase.from('ticket_logs').insert([
      { ticket_id: ticket.id, action: 'Ticket created and analyzed by AI' }
    ]);

    if (logError) {
      logger.error(`Supabase create audit log error: ${logError.message}`);
    }

    return ticket;
  },

  // Update status and append new log
  updateTicketStatus: async (id, status) => {
    const { data: ticket, error: ticketError } = await supabase
      .from('tickets')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (ticketError) {
      logger.error(`Supabase updateTicketStatus error: ${ticketError.message}`);
      throw ticketError;
    }

    // Add log
    const { error: logError } = await supabase.from('ticket_logs').insert([
      { ticket_id: id, action: `Status updated to ${status} by Admin` }
    ]);

    if (logError) {
      logger.error(`Supabase update audit log error: ${logError.message}`);
    }

    return ticket;
  },

  // Delete ticket (and clean up audit logs explicitly to prevent FK failures)
  deleteTicket: async (id) => {
    // 1. Delete associated logs
    const { error: logsError } = await supabase
      .from('ticket_logs')
      .delete()
      .eq('ticket_id', id);

    if (logsError) {
      logger.error(`Supabase logs deletion error: ${logsError.message}`);
    }

    // 2. Delete the ticket itself
    const { error: ticketError } = await supabase
      .from('tickets')
      .delete()
      .eq('id', id);

    if (ticketError) {
      logger.error(`Supabase ticket deletion error: ${ticketError.message}`);
      throw ticketError;
    }
    return true;
  },

  // Dashboard Stats calculation
  getDashboardStats: async () => {
    const { data: allTickets, error } = await supabase.from('tickets').select('status, priority');
    if (error) {
      logger.error(`Supabase getDashboardStats error: ${error.message}`);
      throw error;
    }

    const total = allTickets.length;
    const open = allTickets.filter(t => t.status === 'Open').length;
    const resolved = allTickets.filter(t => t.status === 'Resolved').length;
    const highPriority = allTickets.filter(t => t.priority === 'High' || t.priority === 'Critical').length;

    return { total, open, resolved, highPriority };
  },

  // Category Stats calculation
  getCategoryStats: async () => {
    const { data: tickets, error } = await supabase.from('tickets').select('category');
    if (error) {
      logger.error(`Supabase getCategoryStats error: ${error.message}`);
      throw error;
    }
    
    const counts = {};
    const standardCategories = [
      'Authentication', 'Payment', 'Database', 'Frontend/UI', 'Backend/API', 'Network', 'Security', 'Performance', 'Other'
    ];
    standardCategories.forEach(cat => { counts[cat] = 0; });

    tickets.forEach(t => {
      if (counts[t.category] !== undefined) {
        counts[t.category]++;
      } else {
        counts[t.category] = 1;
      }
    });
    return Object.entries(counts).map(([category, count]) => ({ category, count }));
  },

  // Priority Stats calculation
  getPriorityStats: async () => {
    const { data: tickets, error } = await supabase.from('tickets').select('priority');
    if (error) {
      logger.error(`Supabase getPriorityStats error: ${error.message}`);
      throw error;
    }
    
    const counts = { Low: 0, Medium: 0, High: 0, Critical: 0 };
    tickets.forEach(t => {
      if (counts[t.priority] !== undefined) {
        counts[t.priority]++;
      }
    });
    return Object.entries(counts).map(([priority, count]) => ({ priority, count }));
  },

  // Status Stats calculation
  getStatusStats: async () => {
    const { data: tickets, error } = await supabase.from('tickets').select('status');
    if (error) {
      logger.error(`Supabase getStatusStats error: ${error.message}`);
      throw error;
    }
    
    const counts = { Open: 0, 'In Progress': 0, Resolved: 0 };
    tickets.forEach(t => {
      if (counts[t.status] !== undefined) {
        counts[t.status]++;
      }
    });
    return Object.entries(counts).map(([status, count]) => ({ status, count }));
  },

  // Get ticket timeline creation counts (over the last 14 days)
  getTimelineStats: async () => {
    const { data: tickets, error } = await supabase.from('tickets').select('created_at');
    if (error) {
      logger.error(`Supabase getTimelineStats error: ${error.message}`);
      throw error;
    }

    return processTimeline(tickets);
  }
};

// Internal utility to aggregate ticket created dates
function processTimeline(tickets) {
  const dates = {};
  
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    dates[dateStr] = 0;
  }

  tickets.forEach(t => {
    if (!t.created_at) return;
    const dateStr = t.created_at.split('T')[0];
    if (dates[dateStr] !== undefined) {
      dates[dateStr] += 1;
    } else {
      const ticketDate = new Date(dateStr);
      const diffTime = Math.abs(new Date() - ticketDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays <= 14) {
        dates[dateStr] = 1;
      }
    }
  });

  return Object.entries(dates)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));
}

export default dbService;
