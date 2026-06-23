import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  Sparkles, 
  Trash2, 
  Database,
  Lightbulb, 
  MessageSquare,
  AlertTriangle,
  History,
  CheckCircle2,
  FileCheck,
  Mail
} from 'lucide-react';
import { ticketService } from '../services/api.js';

function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const fetchTicketDetails = async () => {
    try {
      setLoading(true);
      const response = await ticketService.getTicket(id);
      if (response.success) {
        setTicket(response.data);
      } else {
        setTicket(null);
      }
    } catch (error) {
      console.error('Failed to fetch ticket details:', error);
      setTicket(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicketDetails();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    try {
      setUpdating(true);
      const response = await ticketService.updateTicketStatus(id, newStatus);
      if (response.success) {
        // Refetch details to update audit log timeline list
        await fetchTicketDetails();
      }
    } catch (error) {
      alert('Failed to update status.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this ticket?')) return;
    try {
      const response = await ticketService.deleteTicket(id);
      if (response.success) {
        navigate('/admin');
      }
    } catch (error) {
      alert('Failed to delete ticket.');
    }
  };

  if (loading) {
    return (
      <div class="h-64 flex flex-col items-center justify-center gap-4 text-slate-400">
        <Clock class="h-8 w-8 text-indigo-500 animate-spin" />
        <span class="text-xs">Fetching ticket specifications...</span>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div class="text-center p-10 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-4">
        <AlertTriangle class="h-12 w-12 text-rose-500 mx-auto" />
        <h2 class="text-xl font-bold text-slate-200">Ticket Not Found</h2>
        <p class="text-xs text-slate-400">The ticket ID you requested does not exist or has been deleted.</p>
        <Link to="/admin" class="inline-block bg-slate-800 hover:bg-slate-700 text-slate-200 px-5 py-2 rounded-xl text-xs font-semibold">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      case 'High': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Medium': return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      default: return 'bg-slate-800 text-slate-400 border border-slate-700';
    }
  };

  const getSentimentBadgeClass = (sentiment) => {
    switch (sentiment) {
      case 'Angry': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      case 'Frustrated': return 'bg-orange-500/10 text-orange-400 border border-orange-500/20';
      case 'Positive': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      default: return 'bg-slate-800 text-slate-350 border border-slate-700';
    }
  };

  const isDuplicate = ticket.duplicate_ticket && ticket.duplicate_ticket !== 'No';

  return (
    <div class="space-y-8">
      {/* Top Breadcrumb Actions */}
      <div class="flex items-center justify-between">
        <Link to="/admin" class="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 transition-colors">
          <ArrowLeft class="h-4 w-4" />
          Back to Ticket Workspace
        </Link>

        <button 
          onClick={handleDelete}
          class="flex items-center gap-2 text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 px-4 py-2.5 rounded-xl border border-rose-500/20 cursor-pointer transition-all"
        >
          <Trash2 class="h-4 w-4" />
          Delete Ticket
        </button>
      </div>

      {/* Grid structure: Main details (Left), Audit trail logs (Right) */}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Details Pane */}
        <div class="lg:col-span-8 space-y-6">
          
          {/* Header Card */}
          <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span class="text-xs font-mono font-bold text-indigo-400">TICKET DETAILS #{ticket.id}</span>
                <h2 class="font-heading font-extrabold text-2xl text-slate-100 mt-1">{ticket.title}</h2>
              </div>
              
              {/* Status Selector */}
              <div class="flex items-center gap-2">
                <span class="text-xs text-slate-400 font-semibold uppercase tracking-wider">Status:</span>
                <select
                  value={ticket.status}
                  disabled={updating}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  class="bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer disabled:opacity-50"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
            </div>

            {/* Badges Info */}
            <div class="flex flex-wrap gap-2.5 pt-2">
              <span class="text-xs bg-indigo-950/20 text-indigo-300 font-semibold px-2.5 py-1 rounded-md border border-indigo-500/20 flex items-center gap-1.5">
                <Sparkles class="h-3.5 w-3.5" />
                Category: {ticket.category}
              </span>
              <span class={`text-xs font-semibold px-2.5 py-1 rounded-md ${getPriorityBadgeClass(ticket.priority)}`}>
                Priority: {ticket.priority}
              </span>
              <span class={`text-xs font-semibold px-2.5 py-1 rounded-md ${getSentimentBadgeClass(ticket.sentiment)}`}>
                Sentiment: {ticket.sentiment}
              </span>
              <span class="text-xs bg-slate-800 text-slate-300 font-semibold px-2.5 py-1 rounded-md border border-slate-700">
                Routed to: {ticket.assigned_team}
              </span>
            </div>

            <div class="h-px bg-slate-850"></div>

            {/* User Meta info */}
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-950/40 p-4 rounded-xl border border-slate-900/60">
              <div>
                <p class="text-slate-500 font-medium">Customer Name</p>
                <p class="text-slate-200 font-semibold mt-1">{ticket.name}</p>
              </div>
              <div>
                <p class="text-slate-500 font-medium">Email Address</p>
                <p class="text-slate-200 font-semibold mt-1 truncate">{ticket.email}</p>
              </div>
            </div>

            {/* Ticket Description */}
            <div class="space-y-1.5">
              <p class="text-xs text-slate-500 font-semibold uppercase tracking-wider">Ticket Description</p>
              <div class="bg-slate-950/30 p-5 rounded-xl border border-slate-850 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                {ticket.description}
              </div>
            </div>
          </div>

          {/* AI Solution Panel */}
          <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div class="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest">
              <Lightbulb class="h-4 w-4" />
              AI Suggested Solution Action Plan
            </div>
            <div class="p-5 bg-indigo-950/10 rounded-xl border border-indigo-500/10 text-sm text-slate-200 leading-relaxed font-sans">
              {ticket.suggested_solution || 'No initial solution generated.'}
            </div>
          </div>

          {/* AI Auto-reply Email Panel */}
          <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest">
                <MessageSquare class="h-4 w-4" />
                Auto Reply Draft
              </div>
              <a 
                href={`mailto:${encodeURIComponent(ticket.email)}?subject=${encodeURIComponent(`Re: [INFOSPARK #${ticket.id}] ${ticket.title}`)}&body=${encodeURIComponent(ticket.auto_reply)}`}
                class="flex items-center gap-1.5 bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/30 text-indigo-300 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <Mail class="h-3.5 w-3.5" />
                Send via Mail Client
              </a>
            </div>
            <div class="rounded-xl border border-slate-800 overflow-hidden bg-slate-950/40">
              <div class="bg-slate-900/60 px-4 py-2 border-b border-slate-850 text-[10px] text-slate-500 font-semibold">
                <p><span class="text-slate-400">To:</span> {ticket.email}</p>
                <p><span class="text-slate-400">Subject:</span> Re: [INFOSPARK #{ticket.id}] {ticket.title}</p>
              </div>
              <div class="p-5 text-xs text-slate-300 leading-relaxed font-mono whitespace-pre-line">
                {ticket.auto_reply}
              </div>
            </div>
          </div>

        </div>

        {/* Audit Logs Sidebar (Right) */}
        <div class="lg:col-span-4 space-y-6">
          
          {/* Duplicate Banner */}
          {isDuplicate ? (
            <div class="p-5 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400 space-y-1">
              <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <AlertTriangle class="h-4 w-4 shrink-0" />
                Duplicate Warning
              </div>
              <p class="text-[11px] text-slate-350 leading-relaxed">This ticket overlaps with: <span class="font-mono text-slate-200 font-semibold">{ticket.duplicate_ticket}</span>.</p>
            </div>
          ) : (
            <div class="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 space-y-1">
              <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <FileCheck class="h-4 w-4 shrink-0" />
                Verified Unique Thread
              </div>
              <p class="text-[11px] text-slate-350 leading-relaxed">No duplicate entries identified in index files.</p>
            </div>
          )}

          {/* Audit Timeline Card */}
          <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
            <div class="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-widest">
              <History class="h-4 w-4 text-indigo-405" />
              Audit Log History
            </div>

            {/* Logs timeline list */}
            {ticket.logs && ticket.logs.length > 0 ? (
              <div class="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
                {ticket.logs.map((log) => (
                  <div key={log.id} class="relative space-y-1">
                    {/* Circle marker */}
                    <span class="absolute -left-6 top-1 h-3.5 w-3.5 rounded-full bg-slate-900 border-2 border-indigo-500/80 flex items-center justify-center">
                      <span class="h-1 w-1 bg-indigo-100 rounded-full"></span>
                    </span>
                    
                    <p class="text-xs text-slate-200 font-semibold leading-tight">{log.action}</p>
                    <p class="text-[10px] text-slate-500 font-mono font-medium">
                      {new Date(log.updated_at).toLocaleString(undefined, { 
                        month: 'short', 
                        day: 'numeric', 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p class="text-xs text-slate-500">No logs recorded for this ticket.</p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

export default TicketDetails;
