import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart3, 
  PlusCircle, 
  Database, 
  BrainCircuit, 
  Menu, 
  X,
  Sparkles
} from 'lucide-react';
import { dashboardService } from '../services/api.js';

function MainLayout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [systemStatus, setSystemStatus] = useState({
    databaseStatus: 'Loading',
    aiStatus: 'Loading'
  });

  useEffect(() => {
    async function fetchStatus() {
      try {
        const status = await dashboardService.getSystemStatus();
        setSystemStatus({
          databaseStatus: status.databaseStatus || 'Error Connecting',
          aiStatus: status.aiStatus || 'Error Connecting'
        });
      } catch (error) {
        setSystemStatus({ databaseStatus: 'Error Connecting', aiStatus: 'Error Connecting' });
      }
    }
    fetchStatus();
  }, []);

  const navItems = [
    {
      name: 'Ticket Management',
      path: '/admin',
      icon: LayoutDashboard
    },
    {
      name: 'Analytics Dashboard',
      path: '/admin/analytics',
      icon: BarChart3
    },
    {
      name: 'Submit Ticket Portal',
      path: '/',
      icon: PlusCircle
    }
  ];

  return (
    <div class="min-h-screen bg-slate-950 flex flex-col md:flex-row text-slate-100 font-sans">
      {/* Sidebar Navigation */}
      <aside class={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900/80 backdrop-blur-md border-r border-slate-800/80 p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:relative md:transform-none ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div>
          {/* Logo */}
          <div class="flex items-center gap-3 mb-10">
            <div class="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center glow-indigo">
              <Sparkles class="h-5 w-5 text-indigo-100 animate-pulse" />
            </div>
            <div>
              <span class="font-heading font-bold text-lg tracking-tight bg-gradient-to-r from-indigo-200 via-indigo-100 to-indigo-400 bg-clip-text text-transparent">INFOSPARK</span>
              <p class="text-[10px] text-indigo-400 font-medium tracking-wider uppercase">AI Intelligence</p>
            </div>
            <button class="md:hidden ml-auto text-slate-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>
              <X class="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav class="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  class={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100 border border-transparent'}`}
                >
                  <Icon class={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span class="font-medium text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer/System Status */}
        <div class="pt-6 border-t border-slate-800/80 space-y-3">
          <p class="text-[10px] text-slate-500 font-semibold tracking-widest uppercase">System Integration</p>
          
          {/* DB Badge */}
          <div class="flex items-center justify-between text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/50">
            <span class="flex items-center gap-2 text-slate-400">
              <Database class="h-3.5 w-3.5" />
              Database
            </span>
            <span class={`font-semibold px-2 py-0.5 rounded text-[10px] tracking-wider ${systemStatus.databaseStatus === 'Supabase Connected' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 glow-emerald' : systemStatus.databaseStatus === 'Loading' ? 'bg-slate-800 text-slate-400 animate-pulse' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20 glow-rose'}`}>
              {systemStatus.databaseStatus}
            </span>
          </div>

          {/* AI Badge */}
          <div class="flex items-center justify-between text-xs bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/50">
            <span class="flex items-center gap-2 text-slate-400">
              <BrainCircuit class="h-3.5 w-3.5" />
              AI Router
            </span>
            <span class={`font-semibold px-2 py-0.5 rounded text-[10px] tracking-wider ${systemStatus.aiStatus === 'Gemini Connected' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : systemStatus.aiStatus === 'Loading' ? 'bg-slate-800 text-slate-400 animate-pulse' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20 glow-rose'}`}>
              {systemStatus.aiStatus}
            </span>
          </div>
        </div>

      </aside>

      {/* Main Content Area */}
      <div class="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header class="bg-slate-900/40 backdrop-blur-md border-b border-slate-800/80 px-6 py-4 flex items-center justify-between md:justify-end">
          <button class="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800" onClick={() => setMobileMenuOpen(true)}>
            <Menu class="h-6 w-6" />
          </button>
          
          <div class="flex items-center gap-4">
            <span class="text-xs text-slate-400">Administrator Mode</span>
            <div class="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-sm text-white shadow-inner">
              AD
            </div>
          </div>
        </header>

        {/* Routed Subpages */}
        <main class="flex-1 p-6 md:p-10 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
