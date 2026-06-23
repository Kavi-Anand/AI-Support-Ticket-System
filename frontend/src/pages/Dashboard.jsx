import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Trash2, 
  Eye, 
  Loader2, 
  Plus, 
  CheckCircle, 
  Clock, 
  Inbox, 
  AlertOctagon,
  XCircle,
  HelpCircle
} from 'lucide-react';
import { ticketService, dashboardService } from '../services/api.js';

function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({ total: 0, open: 0, resolved: 0, highPriority: 0 });
  const [loading, setLoading] = useState(true);
  
  // Search and Filter States
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [teamFilter, setTeamFilter] = useState('');

  // Categories list matching backend schema
  const categories = [
    'Authentication', 'Payment', 'Database', 'Frontend/UI', 'Backend/API', 'Network', 'Security', 'Performance', 'Other'
  ];
  
  // Teams list
  const teams = [
    'Frontend Team', 'Backend Team', 'Database Team', 'DevOps Team', 'Security Team'
  ];

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const filters = {
        status: statusFilter,
        priority: priorityFilter,
        category: categoryFilter,
        team: teamFilter,
        search
      };
      
      const [ticketsResponse, statsResponse] = await Promise.all([
        ticketService.getTickets(filters),
        dashboardService.getStats()
      ]);

      if (ticketsResponse.success) setTickets(ticketsResponse.data);
      if (statsResponse.success) setStats(statsResponse.data);
    } catch (error) {
      console.error('Failed to load dashboard statistics/tickets:', error);
    } finally {
      setLoading(false);
    }
  };

  // Trigger fetch when search or filters change
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchDashboardData();
    }, 300); // 300ms debounce on search input

    return () => clearTimeout(delayDebounceFn);
  }, [search, statusFilter, priorityFilter, categoryFilter, teamFilter]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await ticketService.updateTicketStatus(id, newStatus);
      if (response.success) {
        // Refetch tickets to keep status list and dashboard KPI stats updated
        fetchDashboardData();
      }
    } catch (error) {
      alert('Failed to update ticket status. Check server logs.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete ticket #${id}?`)) return;

    try {
      const response = await ticketService.deleteTicket(id);
      if (response.success) {
        setTickets(prev => prev.filter(t => t.id !== id));
        fetchDashboardData(); // Update stats
      }
    } catch (error) {
      alert('Failed to delete ticket.');
    }
  };

  // Reset all dashboard filter controls
  const handleResetFilters = () => {
    setSearch('');
    setStatusFilter('');
    setPriorityFilter('');
    setCategoryFilter('');
    setTeamFilter('');
  };

  // Badge utility stylers
  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      case 'High': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Medium': return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      default: return 'bg-slate-800 text-slate-400 border border-slate-700';
    }
  };

  const getStatusIconClass = (status) => {
    switch (status) {
      case 'Resolved': return 'text-emerald-400';
      case 'In Progress': return 'text-amber-400';
      default: return 'text-indigo-400';
    }
  };

  return (
    <div class="space-y-8">
      {/* Page Header */}
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 class="font-heading font-bold text-3xl text-slate-100">Ticket Workspace</h1>
          <p class="text-sm text-slate-400">Track and respond to incoming requests classified by Gemini AI.</p>
        </div>
        <Link to="/" class="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-md hover:shadow-indigo-500/25 transition-all">
          <Plus class="h-4.5 w-4.5" />
          Create Support Request
        </Link>
      </div>

      {/* KPI Cards Grid */}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Card 1: Total */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Total Tickets</p>
            <h3 class="font-heading font-extrabold text-3xl text-slate-100 mt-2">{stats.total}</h3>
          </div>
          <div class="h-12 w-12 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-slate-400">
            <Inbox class="h-6 w-6" />
          </div>
        </div>

        {/* Card 2: Open */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Open Tickets</p>
            <h3 class="font-heading font-extrabold text-3xl text-indigo-400 mt-2">{stats.open}</h3>
          </div>
          <div class="h-12 w-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Clock class="h-6 w-6" />
          </div>
        </div>

        {/* Card 3: Resolved */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Resolved Tickets</p>
            <h3 class="font-heading font-extrabold text-3xl text-emerald-400 mt-2">{stats.resolved}</h3>
          </div>
          <div class="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle class="h-6 w-6" />
          </div>
        </div>

        {/* Card 4: Critical/High */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 flex items-center justify-between">
          <div>
            <p class="text-xs text-slate-400 font-semibold uppercase tracking-wider">High Priority</p>
            <h3 class="font-heading font-extrabold text-3xl text-rose-400 mt-2">{stats.highPriority}</h3>
          </div>
          <div class="h-12 w-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 glow-rose">
            <AlertOctagon class="h-6 w-6 animate-pulse" />
          </div>
        </div>

      </div>

      {/* Filters Section */}
      <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
        <div class="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-widest">
          <Filter class="h-4 w-4 text-indigo-400" />
          Filter & Search Tickets
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Search bar */}
          <div class="relative">
            <Search class="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search title, desc, user..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              class="w-full bg-slate-900/60 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Status filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            class="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          {/* Priority filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            class="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          {/* Category filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            class="bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            <option value="">All Categories</option>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>

          {/* Team filter */}
          <div class="flex gap-2">
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              class="flex-1 bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="">All Teams</option>
              {teams.map(team => <option key={team} value={team}>{team}</option>)}
            </select>
            
            <button 
              onClick={handleResetFilters}
              class="bg-slate-850 hover:bg-slate-800 text-xs font-semibold px-3 rounded-xl border border-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              Reset
            </button>
          </div>

        </div>
      </div>

      {/* Ticket List Table */}
      <div class="glass-card rounded-2xl border border-slate-800 overflow-hidden">
        {loading ? (
          <div class="p-16 flex flex-col items-center justify-center gap-4 text-slate-400">
            <Loader2 class="h-10 w-10 text-indigo-500 animate-spin" />
            <span class="text-xs">Fetching support tickets...</span>
          </div>
        ) : tickets.length === 0 ? (
          <div class="p-16 flex flex-col items-center justify-center gap-3 text-slate-400 text-center">
            <HelpCircle class="h-12 w-12 text-slate-600" />
            <p class="font-bold text-slate-300">No Tickets Found</p>
            <p class="text-xs text-slate-500 max-w-xs">There are no records matching your current filter criteria. Adjust your search or filters.</p>
          </div>
        ) : (
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-900/80 border-b border-slate-850 text-slate-400 font-heading text-xs tracking-wider uppercase">
                  <th class="px-6 py-4 font-semibold">ID</th>
                  <th class="px-6 py-4 font-semibold">Title</th>
                  <th class="px-6 py-4 font-semibold">Category</th>
                  <th class="px-6 py-4 font-semibold">Priority</th>
                  <th class="px-6 py-4 font-semibold">Assigned Team</th>
                  <th class="px-6 py-4 font-semibold">Status</th>
                  <th class="px-6 py-4 font-semibold">Created Date</th>
                  <th class="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-850">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} class="hover:bg-slate-900/30 transition-colors group">
                    {/* ID */}
                    <td class="px-6 py-4 text-xs font-mono font-bold text-indigo-400">
                      #{ticket.id}
                    </td>

                    {/* Title & Submitter */}
                    <td class="px-6 py-4">
                      <div class="max-w-[180px] md:max-w-xs truncate">
                        <Link to={`/admin/tickets/${ticket.id}`} class="font-semibold text-sm text-slate-200 hover:text-indigo-400 transition-colors">
                          {ticket.title}
                        </Link>
                        <p class="text-xs text-slate-500 truncate mt-0.5">{ticket.name} ({ticket.email})</p>
                      </div>
                    </td>

                    {/* Category */}
                    <td class="px-6 py-4 text-xs text-slate-300">
                      {ticket.category}
                    </td>

                    {/* Priority */}
                    <td class="px-6 py-4">
                      <span class={`text-[10px] font-bold px-2 py-0.5 rounded ${getPriorityBadgeClass(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </td>

                    {/* Team */}
                    <td class="px-6 py-4 text-xs text-slate-300">
                      {ticket.assigned_team}
                    </td>

                    {/* Status inline action dropdown */}
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-1.5">
                        <span class={`h-2 w-2 rounded-full ${getStatusIconClass(ticket.status)} fill-current animate-pulse`}></span>
                        <select
                          value={ticket.status}
                          onChange={(e) => handleStatusChange(ticket.id, e.target.value)}
                          class="bg-transparent border-0 text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer focus:ring-0 select-none"
                        >
                          <option value="Open" class="bg-slate-900">Open</option>
                          <option value="In Progress" class="bg-slate-900">In Progress</option>
                          <option value="Resolved" class="bg-slate-900">Resolved</option>
                        </select>
                      </div>
                    </td>

                    {/* Created Date */}
                    <td class="px-6 py-4 text-xs text-slate-400 font-mono">
                      {new Date(ticket.created_at).toLocaleDateString(undefined, { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </td>

                    {/* Action buttons */}
                    <td class="px-6 py-4 text-right">
                      <div class="flex items-center justify-end gap-2.5">
                        <Link 
                          to={`/admin/tickets/${ticket.id}`} 
                          title="View Details"
                          class="p-1.5 rounded-lg bg-slate-800/80 hover:bg-indigo-600/25 border border-slate-700/60 text-slate-400 hover:text-indigo-400 transition-all"
                        >
                          <Eye class="h-3.5 w-3.5" />
                        </Link>
                        <button 
                          onClick={() => handleDelete(ticket.id)}
                          title="Delete Ticket"
                          class="p-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-500/20 border border-slate-700/60 text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
                        >
                          <Trash2 class="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
