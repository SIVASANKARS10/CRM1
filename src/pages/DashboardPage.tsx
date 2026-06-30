import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp, TrendingDown, Users2, Target, CheckCircle2,
  XCircle, DollarSign, ArrowUpRight, BarChart3, Calendar,
  Plus, Phone, Mail, Clock, Zap, Activity, AlertCircle,
  FileText, UserPlus, RefreshCw
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { TopBar } from '../components/layout/TopBar';
import { Avatar } from '../components/ui/Avatar';
import { StatusBadge, PriorityBadge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { formatCurrency, formatRelativeTime, formatDate } from '../lib/utils';
import { mockStats, monthlyData, sourceData, pipelineData, mockActivities, mockTasks, weeklyPerformance } from '../data/mockData';
import { useApp } from '../contexts/AppContext';
import { cn } from '../lib/utils';
import type { LeadSource, LeadStatus, LeadPriority } from '../types';
import { mockUsers } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-brand-card border border-brand-border rounded-[10px] p-3 shadow-elevated text-xs">
        <p className="text-slate-400 mb-2 font-semibold">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2 mb-1 last:mb-0">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color || p.stroke }} />
            <span className="text-slate-400 capitalize">{p.name}:</span>
            <span className="font-semibold text-slate-200">
              {p.name === 'revenue' ? formatCurrency(p.value) : p.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function DashboardPage() {
  const navigate = useNavigate();
  const { leads, addLead, addToast } = useApp();
  const [activeChart, setActiveChart] = useState<'revenue' | 'leads' | 'converted'>('revenue');
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [quickLead, setQuickLead] = useState({ name: '', company: '', email: '', phone: '', value: '', source: 'website' as LeadSource, status: 'new' as LeadStatus, priority: 'medium' as LeadPriority, assignedTo: 'u1', industry: 'Technology', country: 'USA', tags: '', score: 50 });

  const recentLeads = leads.slice(0, 6);
  const recentActivities = mockActivities.slice(0, 5);
  const pendingTasks = mockTasks.filter(t => t.status !== 'completed').slice(0, 4);

  const kpiCards = [
    { label: 'Total Leads', value: String(leads.length || 248), sub: `${mockStats.newLeads} new this month`, change: '+12.5%', up: true, icon: Users2, color: 'text-blue-400', bg: 'bg-blue-400/10', onClick: () => navigate('/leads') },
    { label: 'Converted', value: String(mockStats.converted), sub: `${mockStats.conversionRate}% win rate`, change: '+8.2%', up: true, icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-400/10', onClick: () => navigate('/leads') },
    { label: 'Total Revenue', value: formatCurrency(mockStats.totalRevenue), sub: formatCurrency(mockStats.revenueThisMonth) + ' this month', change: '+18.9%', up: true, icon: DollarSign, color: 'text-brand-primary', bg: 'bg-brand-primary/10', onClick: () => navigate('/analytics') },
    { label: 'Avg Deal Size', value: formatCurrency(mockStats.avgDealSize), sub: 'Per closed deal', change: '+6.1%', up: true, icon: BarChart3, color: 'text-sky-400', bg: 'bg-sky-400/10', onClick: () => navigate('/analytics') },
    { label: 'Proposals Sent', value: String(mockStats.proposalSent), sub: '8 awaiting response', change: '+4.7%', up: true, icon: FileText, color: 'text-purple-400', bg: 'bg-purple-400/10', onClick: () => navigate('/leads') },
    { label: 'Lost Leads', value: String(mockStats.lost), sub: '6.5% loss rate', change: '-3.4%', up: true, icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10', onClick: () => navigate('/leads') },
  ];

  const handleQuickAddLead = () => {
    if (!quickLead.name || !quickLead.email) {
      addToast({ type: 'error', title: 'Validation Error', message: 'Name and email are required' });
      return;
    }
    const assignedUser = mockUsers.find(u => u.id === quickLead.assignedTo);
    addLead({
      id: `l${Date.now()}`,
      ...quickLead,
      assignedToName: assignedUser?.name || 'Unassigned',
      value: parseFloat(quickLead.value) || 0,
      tags: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    setShowQuickAdd(false);
    setQuickLead({ name: '', company: '', email: '', phone: '', value: '', source: 'website', status: 'new', priority: 'medium', assignedTo: 'u1', industry: 'Technology', country: 'USA', tags: '', score: 50 });
    addToast({ type: 'success', title: 'Lead Added', message: `${quickLead.name} added to pipeline` });
  };

  return (
    <div>
      <TopBar
        breadcrumbs={[{ label: 'Pulse CRM' }, { label: 'Dashboard' }]}
        actions={
          <div className="flex items-center gap-2">
            <button onClick={() => setShowQuickAdd(true)} className="btn-primary flex items-center gap-1.5">
              <Plus size={14} />Add Lead
            </button>
          </div>
        }
      />

      <div className="pt-16 p-6 space-y-6 animate-fade-in">

        {/* Welcome Banner */}
        <div className="card p-5 bg-gradient-to-r from-brand-primary/10 via-brand-card to-brand-card border-brand-primary/20 overflow-hidden relative">
          <div className="absolute right-4 top-0 h-full flex items-center opacity-[0.04] pointer-events-none">
            <Zap size={180} className="text-brand-primary" />
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative">
            <div>
              <h2 className="text-lg font-display font-bold text-slate-100">Good morning, Alex 👋</h2>
              <p className="text-sm text-slate-400 mt-1">
                You have <span className="text-brand-primary font-semibold">3 follow-ups</span> due today and{' '}
                <span className="text-amber-400 font-semibold">2 proposals</span> awaiting response.
              </p>
              <div className="flex items-center gap-3 mt-3">
                <button onClick={() => navigate('/leads')} className="btn-secondary text-xs py-1.5 flex items-center gap-1.5">
                  <Target size={12} />View Pipeline
                </button>
                <button onClick={() => navigate('/calendar')} className="btn-ghost text-xs py-1.5 flex items-center gap-1.5">
                  <Calendar size={12} />Today's Schedule
                </button>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-3 gap-4 flex-shrink-0">
              {[
                { label: 'This Month', value: formatCurrency(mockStats.revenueThisMonth), sub: '+18.9% vs last month', color: 'text-brand-primary' },
                { label: 'New Leads', value: String(mockStats.newLeads), sub: 'In December', color: 'text-blue-400' },
                { label: 'Win Rate', value: `${mockStats.conversionRate}%`, sub: '+2.1% vs last quarter', color: 'text-green-400' },
              ].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-xs text-slate-500">{s.label}</p>
                  <p className={cn('text-xl font-bold font-display', s.color)}>{s.value}</p>
                  <p className="text-[10px] text-green-400 flex items-center justify-center gap-0.5 mt-0.5">
                    <TrendingUp size={9} />{s.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpiCards.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="card p-4 hover:border-slate-600 transition-all hover:-translate-y-0.5 cursor-pointer group"
                onClick={kpi.onClick}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={cn('w-8 h-8 rounded-[8px] flex items-center justify-center', kpi.bg)}>
                    <Icon size={16} className={kpi.color} />
                  </div>
                  <div className={cn('flex items-center gap-0.5 text-[11px] font-medium', kpi.up ? 'text-green-400' : 'text-red-400')}>
                    {kpi.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                    {kpi.change}
                  </div>
                </div>
                <p className="text-xl font-bold text-slate-100 font-display leading-none">{kpi.value}</p>
                <p className="text-[10px] text-slate-500 mt-1.5 leading-snug">{kpi.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Main Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Chart */}
          <div className="lg:col-span-2 card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Performance Overview</h3>
                <p className="text-xs text-slate-500 mt-0.5">12-month trend — {new Date().getFullYear()}</p>
              </div>
              <div className="flex gap-1 bg-brand-bg rounded-[8px] p-1">
                {(['revenue', 'leads', 'converted'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveChart(tab)}
                    className={cn('px-3 py-1.5 rounded-[6px] text-xs font-medium transition-colors capitalize', activeChart === tab ? 'bg-brand-card text-slate-200 shadow-card' : 'text-slate-500 hover:text-slate-300')}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={monthlyData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradConverted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22C55E" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={false} tickLine={false}
                  tickFormatter={v => activeChart === 'revenue' ? `$${(v / 1000).toFixed(0)}k` : String(v)}
                />
                <Tooltip content={<CustomTooltip />} />
                {activeChart === 'revenue' && <Area type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2.5} fill="url(#gradRevenue)" dot={false} activeDot={{ r: 4, fill: '#F59E0B' }} />}
                {activeChart === 'leads' && <Area type="monotone" dataKey="leads" stroke="#3B82F6" strokeWidth={2.5} fill="url(#gradLeads)" dot={false} activeDot={{ r: 4, fill: '#3B82F6' }} />}
                {activeChart === 'converted' && <Area type="monotone" dataKey="converted" stroke="#22C55E" strokeWidth={2.5} fill="url(#gradConverted)" dot={false} activeDot={{ r: 4, fill: '#22C55E' }} />}
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Lead Sources */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-200 mb-1">Lead Sources</h3>
            <p className="text-xs text-slate-500 mb-4">Acquisition channel breakdown</p>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={sourceData} cx="50%" cy="50%" innerRadius={44} outerRadius={68} paddingAngle={3} dataKey="value" startAngle={90} endAngle={-270}>
                  {sourceData.map((entry, i) => <Cell key={i} fill={entry.color} strokeWidth={0} />)}
                </Pie>
                <Tooltip formatter={(v: number) => [`${v}%`, 'Share']} contentStyle={{ background: '#1E293B', border: '1px solid #2D3748', borderRadius: 10, fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-3">
              {sourceData.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-xs text-slate-400 flex-1">{s.name}</span>
                  <div className="w-14 h-1 bg-brand-bg rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, backgroundColor: s.color }} />
                  </div>
                  <span className="text-xs font-semibold text-slate-300 w-7 text-right">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pipeline + Activity + Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sales Pipeline */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Sales Pipeline</h3>
                <p className="text-xs text-slate-500 mt-0.5">Stage conversion flow</p>
              </div>
              <button onClick={() => navigate('/analytics')} className="text-xs text-brand-primary hover:underline">Analytics →</button>
            </div>
            <div className="space-y-3.5">
              {pipelineData.map((stage, i) => {
                const maxCount = Math.max(...pipelineData.map(s => s.count));
                const pct = (stage.count / maxCount) * 100;
                const colors = ['#3B82F6', '#8B5CF6', '#F59E0B', '#F97316', '#06B6D4', '#22C55E'];
                return (
                  <div key={stage.stage}>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-400 w-22 font-medium">{stage.stage}</span>
                      <span className="text-slate-500 text-[10px]">{stage.count} leads</span>
                      <span className="text-slate-300 font-semibold">{formatCurrency(stage.value)}</span>
                    </div>
                    <div className="h-2 bg-brand-bg rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${pct}%`, backgroundColor: colors[i] }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 pt-4 border-t border-brand-border flex items-center justify-between">
              <span className="text-xs text-slate-500">Total Pipeline</span>
              <span className="text-sm font-bold text-slate-200">{formatCurrency(pipelineData.reduce((s, d) => s + d.value, 0))}</span>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Recent Activity</h3>
                <p className="text-xs text-slate-500 mt-0.5">Latest team updates</p>
              </div>
              <button className="text-xs text-brand-primary hover:underline">View all →</button>
            </div>
            <div className="space-y-4">
              {recentActivities.map(act => {
                const iconMap: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
                  call: { icon: Phone, color: 'text-green-400', bg: 'bg-green-400/10' },
                  email: { icon: Mail, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                  meeting: { icon: Calendar, color: 'text-purple-400', bg: 'bg-purple-400/10' },
                  note: { icon: FileText, color: 'text-slate-400', bg: 'bg-slate-400/10' },
                  status_change: { icon: RefreshCw, color: 'text-brand-primary', bg: 'bg-brand-primary/10' },
                  follow_up: { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
                  task: { icon: CheckCircle2, color: 'text-sky-400', bg: 'bg-sky-400/10' },
                };
                const cfg = iconMap[act.type] || iconMap.note;
                const Icon = cfg.icon;
                return (
                  <div key={act.id} className="flex items-start gap-3 group">
                    <div className={cn('w-7 h-7 rounded-[8px] flex items-center justify-center flex-shrink-0 mt-0.5', cfg.bg)}>
                      <Icon size={13} className={cfg.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-white">{act.title}</p>
                        <span className="text-[10px] text-slate-600 flex-shrink-0">{formatRelativeTime(act.createdAt)}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed line-clamp-1">{act.description}</p>
                      <p className="text-[10px] text-slate-600 mt-0.5">{act.leadName} · {act.createdByName}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Upcoming Tasks</h3>
                <p className="text-xs text-slate-500 mt-0.5">{pendingTasks.length} tasks pending</p>
              </div>
              <button onClick={() => navigate('/calendar')} className="text-xs text-brand-primary hover:underline">Calendar →</button>
            </div>
            <div className="space-y-3">
              {pendingTasks.map(task => (
                <div key={task.id} className="flex items-start gap-3 p-3 bg-brand-bg rounded-[10px] hover:bg-white/3 transition-colors cursor-pointer group">
                  <input type="checkbox" className="accent-brand-primary w-3.5 h-3.5 mt-0.5 flex-shrink-0 cursor-pointer" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-300 leading-snug group-hover:text-white">{task.title}</p>
                    {task.leadName && <p className="text-[10px] text-slate-600 mt-0.5">{task.leadName}</p>}
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className={cn('text-[10px] font-semibold px-1.5 py-0.5 rounded',
                        task.priority === 'urgent' ? 'bg-red-400/10 text-red-400' :
                        task.priority === 'high' ? 'bg-amber-400/10 text-amber-400' :
                        'bg-slate-400/10 text-slate-500'
                      )}>
                        {task.priority}
                      </span>
                      <div className="flex items-center gap-1">
                        <Clock size={10} className="text-slate-600" />
                        <span className="text-[10px] text-slate-600">Due {task.dueDate}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => navigate('/calendar')} className="w-full mt-3 btn-ghost text-xs py-2 border border-dashed border-brand-border hover:border-brand-primary/30">
              + Add Task
            </button>
          </div>
        </div>

        {/* Weekly Activity + Recent Leads */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Weekly Performance */}
          <div className="lg:col-span-2 card p-5">
            <h3 className="text-sm font-semibold text-slate-200 mb-1">This Week's Activity</h3>
            <p className="text-xs text-slate-500 mb-5">Calls, emails, and meetings</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={weeklyPerformance} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="day" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="calls" fill="#22C55E40" stroke="#22C55E" strokeWidth={1} radius={[3, 3, 0, 0]} />
                <Bar dataKey="emails" fill="#3B82F640" stroke="#3B82F6" strokeWidth={1} radius={[3, 3, 0, 0]} />
                <Bar dataKey="meetings" fill="#8B5CF640" stroke="#8B5CF6" strokeWidth={1} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-3">
              {[{ c: '#22C55E', l: 'Calls' }, { c: '#3B82F6', l: 'Emails' }, { c: '#8B5CF6', l: 'Meetings' }].map(i => (
                <div key={i.l} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: i.c }} />
                  <span className="text-[10px] text-slate-500">{i.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Leads Table */}
          <div className="lg:col-span-3 card overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-brand-border">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Recent Leads</h3>
                <p className="text-xs text-slate-500 mt-0.5">Latest additions to your pipeline</p>
              </div>
              <button onClick={() => navigate('/leads')} className="btn-secondary flex items-center gap-1.5 text-xs py-1.5">
                <ArrowUpRight size={13} />View All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-bg/40">
                    {['Lead', 'Status', 'Value', 'Assigned'].map(h => (
                      <th key={h} className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-4 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {recentLeads.map(lead => (
                    <tr key={lead.id} className="hover:bg-white/2 transition-colors group cursor-pointer" onClick={() => navigate('/leads')}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <Avatar name={lead.name} size="sm" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-200 group-hover:text-white truncate">{lead.name}</p>
                            <p className="text-[10px] text-slate-500 truncate">{lead.company}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={lead.status} /></td>
                      <td className="px-4 py-3"><span className="text-xs font-semibold text-slate-200">{formatCurrency(lead.value)}</span></td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Avatar name={lead.assignedToName} size="xs" />
                          <span className="text-xs text-slate-400 truncate max-w-[80px]">{lead.assignedToName.split(' ')[0]}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Add Lead Modal */}
      <Modal isOpen={showQuickAdd} onClose={() => setShowQuickAdd(false)} title="Quick Add Lead" size="md">
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Full Name *', key: 'name', type: 'text', placeholder: 'John Smith' },
            { label: 'Company', key: 'company', type: 'text', placeholder: 'Acme Corp' },
            { label: 'Email *', key: 'email', type: 'email', placeholder: 'john@company.com' },
            { label: 'Phone', key: 'phone', type: 'tel', placeholder: '+1 555-0100' },
            { label: 'Deal Value ($)', key: 'value', type: 'number', placeholder: '50000' },
          ].map(f => (
            <div key={f.key} className={f.key === 'email' ? 'col-span-2' : ''}>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">{f.label}</label>
              <input type={f.type} className="input" placeholder={f.placeholder} value={(quickLead as any)[f.key]} onChange={e => setQuickLead(p => ({ ...p, [f.key]: e.target.value }))} />
            </div>
          ))}
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Priority</label>
            <select className="input" value={quickLead.priority} onChange={e => setQuickLead(p => ({ ...p, priority: e.target.value as LeadPriority }))}>
              {['low', 'medium', 'high', 'urgent'].map(v => <option key={v} value={v} className="capitalize">{v}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Assign To</label>
            <select className="input" value={quickLead.assignedTo} onChange={e => setQuickLead(p => ({ ...p, assignedTo: e.target.value }))}>
              {mockUsers.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-brand-border">
          <button onClick={() => setShowQuickAdd(false)} className="btn-secondary">Cancel</button>
          <button onClick={handleQuickAddLead} className="btn-primary flex items-center gap-1.5"><UserPlus size={13} />Add Lead</button>
        </div>
      </Modal>
    </div>
  );
}
