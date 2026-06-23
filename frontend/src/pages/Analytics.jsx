import React, { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area, 
  Legend
} from 'recharts';
import { 
  BarChart3, 
  Loader2, 
  Calendar, 
  TrendingUp, 
  PieChart as PieIcon, 
  FolderGit2 
} from 'lucide-react';
import { dashboardService } from '../services/api.js';

function Analytics() {
  const [categoriesData, setCategoriesData] = useState([]);
  const [prioritiesData, setPrioritiesData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [timelineData, setTimelineData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Palette definitions
  const PRIORITY_COLORS = {
    Low: '#64748b',       // Slate
    Medium: '#6366f1',    // Indigo
    High: '#f59e0b',      // Amber
    Critical: '#f43f5e'   // Rose
  };

  const STATUS_COLORS = {
    Open: '#6366f1',         // Indigo
    'In Progress': '#f59e0b', // Amber
    Resolved: '#10b981'      // Emerald
  };

  const CATEGORY_COLORS = [
    '#6366f1', '#3b82f6', '#0ea5e9', '#10b981', 
    '#8b5cf6', '#d946ef', '#f43f5e', '#f59e0b', '#64748b'
  ];

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        setLoading(true);
        const [catRes, priRes, statRes, timeRes] = await Promise.all([
          dashboardService.getCategories(),
          dashboardService.getPriorities(),
          dashboardService.getStatus(),
          dashboardService.getTimeline()
        ]);

        if (catRes.success) setCategoriesData(catRes.data);
        if (priRes.success) setPrioritiesData(priRes.data);
        if (statRes.success) setStatusData(statRes.data);
        if (timeRes.success) setTimelineData(timeRes.data);
      } catch (error) {
        console.error('Failed to load analytics data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchAnalytics();
  }, []);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div class="bg-slate-900 border border-slate-800 px-3.5 py-2.5 rounded-xl shadow-lg text-xs font-semibold">
          {label && <p class="text-slate-400 mb-1 font-mono">{label}</p>}
          <p class="text-slate-200">{`${payload[0].name}: ${payload[0].value} tickets`}</p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div class="h-64 flex flex-col items-center justify-center gap-4 text-slate-400">
        <Loader2 class="h-10 w-10 text-indigo-500 animate-spin" />
        <span class="text-xs">Aggregating analytical statistics...</span>
      </div>
    );
  }

  return (
    <div class="space-y-8">
      {/* Page Header */}
      <div>
        <h1 class="font-heading font-bold text-3xl text-slate-100 flex items-center gap-2">
          Analytics & Intelligence
        </h1>
        <p class="text-sm text-slate-400">Evaluate ticket distributions, category densities, and throughput statistics over time.</p>
      </div>

      {/* Grid of 4 Charts */}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Category Distribution */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div class="flex items-center gap-2 text-xs font-bold text-slate-350 uppercase tracking-widest border-b border-slate-850 pb-2.5">
            <FolderGit2 class="h-4 w-4 text-indigo-400" />
            Tickets by Category
          </div>
          
          <div class="h-[280px] w-full text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoriesData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <XAxis dataKey="category" stroke="#64748b" tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }} />
                <Bar dataKey="count" name="Category" radius={[6, 6, 0, 0]}>
                  {categoriesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Priority Distribution */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div class="flex items-center gap-2 text-xs font-bold text-slate-350 uppercase tracking-widest border-b border-slate-850 pb-2.5">
            <BarChart3 class="h-4 w-4 text-indigo-400" />
            Priority Distribution
          </div>
          
          <div class="h-[280px] w-full flex items-center justify-center text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={prioritiesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="priority"
                  name="Priority"
                >
                  {prioritiesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.priority] || '#cbd5e1'} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Status Distribution */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div class="flex items-center gap-2 text-xs font-bold text-slate-350 uppercase tracking-widest border-b border-slate-850 pb-2.5">
            <PieIcon class="h-4 w-4 text-indigo-400" />
            Status Distribution
          </div>
          
          <div class="h-[280px] w-full flex items-center justify-center text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  dataKey="count"
                  nameKey="status"
                  name="Status"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status] || '#cbd5e1'} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', color: '#94a3b8', marginTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Creation Rate Timeline */}
        <div class="glass-card p-6 rounded-2xl border border-slate-800 space-y-4">
          <div class="flex items-center gap-2 text-xs font-bold text-slate-350 uppercase tracking-widest border-b border-slate-850 pb-2.5">
            <TrendingUp class="h-4 w-4 text-indigo-400" />
            Tickets Created Over Time
          </div>
          
          <div class="h-[280px] w-full text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  stroke="#64748b" 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(val) => {
                    const parts = val.split('-');
                    return parts.length >= 3 ? `${parts[1]}/${parts[2]}` : val;
                  }}
                />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  name="Tickets Submitted" 
                  stroke="#6366f1" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorCount)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Analytics;
