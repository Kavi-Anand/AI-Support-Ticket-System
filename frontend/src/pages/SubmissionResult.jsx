import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  Copy, 
  Check, 
  MessageSquare,
  AlertTriangle,
  Lightbulb,
  CornerDownRight,
  Mail
} from 'lucide-react';

function SubmissionResult() {
  const location = useLocation();
  const navigate = useNavigate();
  const ticket = location.state?.ticket;
  
  const [copiedSolution, setCopiedSolution] = React.useState(false);
  const [copiedReply, setCopiedReply] = React.useState(false);

  // If page is accessed directly without ticket data, redirect back
  if (!ticket) {
    return (
      <div class="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
        <AlertTriangle class="h-12 w-12 text-amber-500 mb-4" />
        <h2 class="text-xl font-heading font-bold text-slate-100 mb-2">No Ticket Data Found</h2>
        <p class="text-slate-400 mb-6 max-w-sm">This page shows results for a newly submitted ticket. Please submit a ticket first.</p>
        <Link to="/" class="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all">
          Go to Submission Form
        </Link>
      </div>
    );
  }

  const copyToClipboard = (text, setCopiedState) => {
    navigator.clipboard.writeText(text);
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  // Color mapping configurations
  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-rose-500/10 text-rose-400 border border-rose-500/20 glow-rose';
      case 'High': return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'Medium': return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      default: return 'bg-slate-800 text-slate-400 border border-slate-700';
    }
  };

  const getSentimentBadgeClass = (sentiment) => {
    switch (sentiment) {
      case 'Angry': return 'bg-red-500/10 text-red-400 border border-red-500/20';
      case 'Frustrated': return 'bg-orange-500/10 text-orange-400 border border-orange-500/20';
      case 'Positive': return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 glow-emerald';
      default: return 'bg-slate-800 text-slate-300 border border-slate-700';
    }
  };

  const isDuplicate = ticket.duplicate_ticket && ticket.duplicate_ticket !== 'No';

  return (
    <div class="min-h-screen bg-slate-950 relative p-6 md:p-10 flex flex-col items-center justify-start overflow-x-hidden">
      <div class="absolute inset-0 radial-glow pointer-events-none"></div>

      <div class="w-full max-w-5xl z-10 space-y-6">
        {/* Navigation / Header */}
        <div class="flex items-center justify-between">
          <button 
            onClick={() => navigate('/')} 
            class="flex items-center gap-2 text-sm text-slate-400 hover:text-slate-200 font-semibold cursor-pointer group"
          >
            <ArrowLeft class="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Portal
          </button>
          
          <div class="flex items-center gap-2 text-indigo-400 font-medium text-sm">
            <Sparkles class="h-4 w-4 animate-pulse" />
            AI Ticket Intelligence Engine
          </div>
        </div>

        {/* Success Banner */}
        <div class="glass-panel p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 flex items-start gap-4">
          <CheckCircle2 class="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h2 class="font-heading font-bold text-lg text-emerald-400">Support Ticket Submitted Successfully!</h2>
            <p class="text-sm text-slate-300 mt-1">Ticket reference ID: <span class="font-mono text-slate-100 font-semibold">#{ticket.id}</span>. AI engine classification and analysis are displayed below.</p>
          </div>
        </div>

        {/* Two-Column Layout */}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Column 1: Customer Ticket Info (Left) */}
          <div class="lg:col-span-5 space-y-6">
            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-6">
              <div>
                <span class="text-[10px] text-indigo-400 font-bold tracking-widest uppercase">Submitted Ticket Content</span>
                <h3 class="font-heading font-bold text-xl text-slate-100 mt-1">{ticket.title}</h3>
                
                <div class="flex flex-wrap gap-2.5 mt-3">
                  <span class="text-[11px] bg-slate-800 text-slate-300 font-semibold px-2.5 py-1 rounded-md border border-slate-700">
                    Category: {ticket.category}
                  </span>
                  <span class={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${getPriorityBadgeClass(ticket.priority)}`}>
                    Priority: {ticket.priority}
                  </span>
                  <span class={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${getSentimentBadgeClass(ticket.sentiment)}`}>
                    Sentiment: {ticket.sentiment}
                  </span>
                </div>
              </div>

              <div class="h-px bg-slate-800/80"></div>

              {/* Submitter Details */}
              <div class="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p class="text-slate-500 font-medium">Customer Name</p>
                  <p class="text-slate-200 font-semibold mt-0.5">{ticket.name}</p>
                </div>
                <div>
                  <p class="text-slate-500 font-medium">Customer Email</p>
                  <p class="text-slate-200 font-semibold mt-0.5 truncate">{ticket.email}</p>
                </div>
              </div>

              {/* Description */}
              <div class="space-y-1.5">
                <p class="text-xs text-slate-500 font-medium">Ticket Description</p>
                <div class="bg-slate-950/40 p-4 rounded-xl border border-slate-800/50 text-sm text-slate-300 leading-relaxed max-h-56 overflow-y-auto">
                  {ticket.description}
                </div>
              </div>

              <div class="h-px bg-slate-800/80"></div>

              {/* Assignment Team */}
              <div class="flex items-center justify-between text-sm bg-indigo-950/20 p-3.5 rounded-xl border border-indigo-500/10">
                <span class="text-slate-400 font-medium">Assigned Routing:</span>
                <span class="font-bold text-indigo-300 flex items-center gap-1.5">
                  <CornerDownRight class="h-4 w-4" />
                  {ticket.assigned_team}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: AI Routing & Response (Right) */}
          <div class="lg:col-span-7 space-y-6">
            
            {/* Duplicate Check Warning */}
            {isDuplicate ? (
              <div class="glass-panel p-5 rounded-2xl border border-amber-500/20 bg-amber-500/5 flex gap-3 text-sm text-amber-400">
                <AlertTriangle class="h-5 w-5 shrink-0 mt-0.5" />
                <div>
                  <p class="font-bold">Potential Duplicate Ticket Detected</p>
                  <p class="text-xs text-slate-400 mt-1 leading-normal">This request appears similar to existing records in our system (<span class="font-mono text-slate-200 font-semibold">{ticket.duplicate_ticket}</span>). Support agents will bundle this request with the original parent ticket.</p>
                </div>
              </div>
            ) : (
              <div class="glass-panel p-5 rounded-2xl border border-slate-800/80 bg-slate-900/10 flex gap-3 text-sm text-slate-400">
                <CheckCircle2 class="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-slate-300">Unique Issue Verification</p>
                  <p class="text-xs text-slate-400 mt-0.5">No immediate duplicates detected. Ticket logged as an independent thread.</p>
                </div>
              </div>
            )}

            {/* AI Suggested Resolution */}
            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-3 relative group">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 text-indigo-400 text-xs font-bold tracking-widest uppercase">
                  <Lightbulb class="h-4 w-4 text-indigo-400" />
                  AI Suggested Solution Plan
                </div>
                <button 
                  onClick={() => copyToClipboard(ticket.suggested_solution, setCopiedSolution)}
                  class="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors"
                >
                  {copiedSolution ? <Check class="h-4 w-4 text-emerald-400" /> : <Copy class="h-4 w-4" />}
                </button>
              </div>
              <p class="text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-4 rounded-xl border border-slate-900/60">
                {ticket.suggested_solution || 'No initial solution drafted by AI.'}
              </p>
            </div>

            {/* AI Generated Auto Reply */}
            <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 text-indigo-400 text-xs font-bold tracking-widest uppercase">
                  <MessageSquare class="h-4 w-4" />
                  Auto Reply Draft (Dispatched Email)
                </div>
                <div class="flex items-center gap-2">
                  <a 
                    href={`mailto:${encodeURIComponent(ticket.email)}?subject=${encodeURIComponent(`Re: [INFOSPARK #${ticket.id}] ${ticket.title}`)}&body=${encodeURIComponent(ticket.auto_reply)}`}
                    class="flex items-center gap-1 bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/30 text-indigo-300 text-[10px] font-semibold px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    <Mail class="h-3.5 w-3.5" />
                    Send via Email
                  </a>
                  <button 
                    onClick={() => copyToClipboard(ticket.auto_reply, setCopiedReply)}
                    class="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-100 transition-colors cursor-pointer"
                  >
                    {copiedReply ? <Check class="h-4 w-4 text-emerald-400" /> : <Copy class="h-4 w-4" />}
                  </button>
                </div>
              </div>
              
              {/* Fake Email client wrapper */}
              <div class="rounded-xl border border-slate-800/80 overflow-hidden bg-slate-950/40">
                <div class="bg-slate-900/60 px-4 py-2 border-b border-slate-800 text-[10px] text-slate-500 font-semibold space-y-0.5">
                  <p><span class="text-slate-400">To:</span> {ticket.email}</p>
                  <p><span class="text-slate-400">Subject:</span> Re: [INFOSPARK #{ticket.id}] {ticket.title}</p>
                </div>
                <div class="p-4 text-xs text-slate-300 leading-relaxed font-mono whitespace-pre-line">
                  {ticket.auto_reply}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Action Options */}
        <div class="flex flex-col sm:flex-row gap-4 pt-4 justify-end">
          <Link to="/" class="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-center font-semibold py-3 px-6 rounded-xl text-sm transition-colors">
            Submit Another Ticket
          </Link>
          <a 
            href={`mailto:${encodeURIComponent(ticket.email)}?subject=${encodeURIComponent(`Re: [INFOSPARK #${ticket.id}] ${ticket.title}`)}&body=${encodeURIComponent(ticket.auto_reply)}`}
            class="bg-indigo-600 hover:bg-indigo-500 text-white text-center font-semibold py-3 px-6 rounded-xl text-sm shadow-md hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Mail class="h-4.5 w-4.5" />
            Send Auto-Reply to Inbox
          </a>
          <Link to="/admin" class="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-center font-semibold py-3 px-6 rounded-xl text-sm transition-colors">
            Access Admin Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SubmissionResult;
