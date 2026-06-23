import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Send, ArrowRight, ShieldAlert, Sparkles, Loader2 } from 'lucide-react';
import { ticketService } from '../services/api.js';

function TicketSubmission() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    title: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      const response = await ticketService.createTicket(formData);
      if (response.success) {
        // Redirect to result page, passing the newly created ticket data
        navigate('/result', { state: { ticket: response.data } });
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.errors) {
        setErrors(err.response.data.errors);
      } else {
        setErrors([{ message: err.response?.data?.error || 'An unexpected error occurred. Please try again.' }]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="min-h-screen bg-slate-950 relative flex items-center justify-center p-6 overflow-hidden">
      {/* Background Radial Glow */}
      <div class="absolute inset-0 radial-glow pointer-events-none"></div>

      <div class="relative w-full max-w-2xl z-10">
        {/* Header Logo */}
        <div class="flex justify-between items-center mb-6">
          <div class="flex items-center gap-2">
            <div class="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md">
              <Sparkles class="h-4.5 w-4.5 text-white" />
            </div>
            <span class="font-heading font-bold text-xl bg-gradient-to-r from-indigo-100 to-indigo-400 bg-clip-text text-transparent">INFOSPARK</span>
          </div>
          <Link to="/admin" class="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium bg-indigo-600/10 hover:bg-indigo-600/20 px-3 py-1.5 rounded-lg border border-indigo-500/20 transition-all">
            Admin Panel
            <ArrowRight class="h-3 w-3" />
          </Link>
        </div>

        {/* Form Card */}
        <div class="glass-card rounded-2xl border border-slate-800 p-8 glow-indigo">
          <div class="mb-8">
            <h1 class="font-heading font-bold text-2xl text-slate-100 mb-2">Create a Support Request</h1>
            <p class="text-sm text-slate-400">Describe your issue in detail. Our automated AI agent will categorize, prioritize, and initiate routing immediately.</p>
          </div>

          {/* Validation Warnings */}
          {errors.length > 0 && (
            <div class="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex gap-3 text-sm text-rose-400">
              <ShieldAlert class="h-5 w-5 shrink-0" />
              <div class="space-y-1">
                <p class="font-semibold">Please resolve the following errors:</p>
                <ul class="list-disc list-inside space-y-0.5 text-xs text-rose-400/90">
                  {errors.map((err, idx) => (
                    <li key={idx}>{err.message}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div class="space-y-2">
                <label htmlFor="name" class="text-xs text-slate-300 font-semibold uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                  class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              {/* Email */}
              <div class="space-y-2">
                <label htmlFor="email" class="text-xs text-slate-300 font-semibold uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  placeholder="e.g. john@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>

            {/* Title */}
            <div class="space-y-2">
              <label htmlFor="title" class="text-xs text-slate-300 font-semibold uppercase tracking-wider">Ticket Summary (Title)</label>
              <input
                type="text"
                id="title"
                name="title"
                required
                placeholder="Briefly summarize your request"
                value={formData.title}
                onChange={handleChange}
                disabled={loading}
                class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Description */}
            <div class="space-y-2">
              <label htmlFor="description" class="text-xs text-slate-300 font-semibold uppercase tracking-wider">Detailed Description</label>
              <textarea
                id="description"
                name="description"
                required
                rows="5"
                placeholder="Please describe details of the issue. Mention any error messages, logs, or steps to reproduce..."
                value={formData.description}
                onChange={handleChange}
                disabled={loading}
                class="w-full bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              class="w-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
            >
              {loading ? (
                <>
                  <Loader2 class="h-5 w-5 animate-spin" />
                  AI Engines Analyzing Request...
                </>
              ) : (
                <>
                  <Send class="h-4.5 w-4.5" />
                  Submit Customer Ticket
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TicketSubmission;
