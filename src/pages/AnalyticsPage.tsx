import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, ComposedChart
} from 'recharts';
import { TopBar } from '../components/layout/TopBar';
import {
  TrendingUp, TrendingDown, DollarSign, Target, Users2, BarChart3,
  Download, Calendar, ArrowUpRight, Zap, Activity, RefreshCw
} from 'lucide-react';
import { formatCurrency, cn } from '../lib/utils';
import { monthlyData, sourceData, pipelineData, mockUsers, weeklyPerformance } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-brand-card border border-brand-border rounded-[10px] p-3 shadow-elevated text-xs">
      <p className="text-slate-400 mb-2 font-semibold">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2 mb-1 last:mb-0">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color || p.fill || p.stroke }} />
          <span className="text-slate-400 capitalize">{p.name}:</span>
          <span className="font-semibold text-slate-200">
            {(p.name === 'revenue' || p.name === 'value') ? formatCurrency(p.value) : p.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const quarterlyData = [
  { quarter: 'Q1 2024', revenue: 590000, target: 550000, leads: 101 },
  { quarter: 'Q2 2024', revenue: 835000, target: 800000, leads: 134 },
  { quarter: 'Q3 2024', revenue: 877000, target: 900000, leads: 142 },
  { quarter: 'Q4 2024', revenue: 545500, target: 600000, leads: 94 },
];

const conversionFunnel = [
  { stage: 'New Leads', count: 248, pct: 100, color: '#3B82F6' },
  { stage: 'Contacted', count: 186, pct: 75, color: '#8B5CF6' },
  { stage: 'Qualified', count: 124, pct: 50, color: '#F59E0B' },
  { stage: 'Proposal Sent', count: 82, pct: 33, color: '#F97316' },
  { stage: 'Negotiation', count: 55, pct: 22, color: '#06B6D4' },
  { stage: 'Converted', count: 41, pct: 16.5, color: '#22C55E' },
];

const teamPerf = mockUsers.filter(u => u.isActive).map(u => ({
  name: u.name.split(' ')[0],
  fullName: u.name,
  leads: u.leadsCount,
  converted: u.convertedCount,
  revenue: u.convertedCount * 69451,
  rate: Math.round((u.convertedCount / u.leadsCount) * 100),
}));

const forecastData = [
  { month: 'Jan', actual: 185000, forecast: null },
  { month: 'Feb', actual: 210000, forecast: null },
  { month: 'Mar', actual: 195000, forecast: null },
  { month: 'Apr', actual: 248000, forecast: null },
  { month: 'May', actual: 302000, forecast: null },
  { month: 'Jun', actual: 285000, forecast: null },
  { month: 'Jul', actual: 264000, forecast: null },
  { month: 'Aug', actual: 318000, forecast: null },
  { month: 'Sep', actual: 295000, forecast: null },
  { month: 'Oct', actual: 341000, forecast: null },
  { month: 'Nov', actual: 377000, forecast: null },
  { month: 'Dec', actual: 384000, forecast: 384000 },
  { month: 'Jan+', actual: null, forecast: 410000 },
  { month: 'Feb+', actual: null, forecast: 435000 },
  { month: 'Mar+', actual: null, forecast: 460000 },
];

type Range = '3m' | '6m' | '12m';

export function AnalyticsPage() {
  const [range, setRange] = useState<Range>('12m');
  const [activeMetric, setActiveMetric] = useState<'revenue' | 'leads' | 'converted'>('revenue');

  const rangeSlice = { '3m': 9, '6m': 6, '12m': 0 };
  const chartData = range === '12m' ? monthlyData : monthlyData.slice(rangeSlice[range]);

  const totalRevenue = monthlyData.reduce((s, d) => s + d.revenue, 0);
  const totalLeads = monthlyData.reduce((s, d) => s + d.leads, 0);
  const totalConverted = monthlyData.reduce((s, d) => s + d.converted, 0);
  const avgMonthly = totalRevenue / 12;

  const kpis = [
    { label: 'Total Revenue', value: formatCurrency(totalRevenue), sub: `Avg ${formatCurrency(avgMonthly)}/mo`, change: '+18.9%', up: true, icon: DollarSign, color: 'text-brand-primary', bg: 'bg-brand-primary/10' },
    { label: 'Conversion Rate', value: '16.5%', sub: 'Industry avg: 12%', change: '+2.1%', up: true, icon: Target, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Avg Deal Size', value: '$69.5K', sub: 'Up from $65.4K', change: '+6.1%', up: true, icon: BarChart3, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Pipeline Value', value: '$18.2M', sub: '208 active deals', change: '-4.2%', up: false, icon: TrendingUp, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    { label: 'Total Leads', value: String(totalLeads), sub: 'Across all sources', change: '+23.4%', up: true, icon: Users2, color: 'text-sky-400', bg: 'bg-sky-400/10' },
    { label: 'Closed Won', value: String(totalConverted), sub: `${formatCurrency(totalConverted * 69451)} total`, change: '+14.2%', up: true, icon: Zap, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  ];

  return (
    <div>
      <TopBar
        breadcrumbs={[{ label: 'Pulse CRM' }, { label: 'Analytics' }]}
        actions={
          <div className="flex items-center gap-2">
            <div className="flex gap-1 bg-brand-card border border-brand-border rounded-[8px] p-1">
              {(['3m', '6m', '12m'] as Range[]).map(r => (
                <button key={r} onClick={() => setRange(r)} className={cn('px-3 py-1 rounded-[6px] text-xs font-medium transition-colors', range === r ? 'bg-brand-surface text-slate-200 shadow-sm' : 'text-slate-500 hover:text-slate-300')}>{r}</button>
              ))}
            </div>
            <button className="btn-secondary flex items-center gap-1.5 text-xs py-1.5"><Download size={13} />Export</button>
          </div>
        }
      />

      <div className="pt-16 p-6 space-y-6 animate-fade-in">
        <div>
          <h1 className="text-xl font-display font-bold text-slate-100">Analytics & Insights</h1>
          <p className="text-sm text-slate-500 mt-1">Revenue performance, pipeline health, and team metrics</p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {kpis.map(k => {
            const Icon = k.icon;
            return (
              <div key={k.label} className="card p-4 hover:border-slate-600 transition-all hover:-translate-y-0.5">
                <div className="flex items-center justify-between mb-3">
                  <div className={cn('w-8 h-8 rounded-[8px] flex items-center justify-center', k.bg)}>
                    <Icon size={16} className={k.color} />
                  </div>
                  <span className={cn('text-[11px] font-medium flex items-center gap-0.5', k.up ? 'text-green-400' : 'text-red-400')}>
                    {k.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}{k.change}
                  </span>
                </div>
                <p className="text-xl font-bold font-display text-slate-100 leading-none">{k.value}</p>
                <p className="text-[10px] text-slate-500 mt-1.5">{k.sub}</p>
              </div>
            );
          })}
        </div>

        {/* Main Revenue Chart */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Revenue & Lead Trends</h3>
              <p className="text-xs text-slate-500 mt-0.5">Monthly performance over selected period</p>
            </div>
            <div className="flex gap-1 bg-brand-bg rounded-[8px] p-1">
              {(['revenue', 'leads', 'converted'] as const).map(m => (
                <button key={m} onClick={() => setActiveMetric(m)} className={cn('px-3 py-1.5 rounded-[6px] text-xs font-medium capitalize transition-colors', activeMetric === m ? 'bg-brand-card text-slate-200' : 'text-slate-500 hover:text-slate-300')}>{m}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <ComposedChart data={chartData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={activeMetric === 'revenue' ? '#F59E0B' : activeMetric === 'leads' ? '#3B82F6' : '#22C55E'} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={activeMetric === 'revenue' ? '#F59E0B' : activeMetric === 'leads' ? '#3B82F6' : '#22C55E'} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => activeMetric === 'revenue' ? `$${(v/1000).toFixed(0)}k` : String(v)} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey={activeMetric} stroke={activeMetric === 'revenue' ? '#F59E0B' : activeMetric === 'leads' ? '#3B82F6' : '#22C55E'} strokeWidth={2.5} fill="url(#areaGrad)" dot={false} activeDot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Quarterly Targets + Conversion Funnel */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quarterly Performance */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-200 mb-1">Quarterly Performance vs Target</h3>
            <p className="text-xs text-slate-500 mb-5">Actual revenue against quarterly targets</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={quarterlyData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="quarter" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" name="revenue" fill="#F59E0B30" stroke="#F59E0B" strokeWidth={1.5} radius={[4,4,0,0]} />
                <Bar dataKey="target" name="target" fill="#3B82F620" stroke="#3B82F6" strokeWidth={1.5} radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-6 mt-3">
              {[{ c: '#F59E0B', l: 'Actual Revenue' }, { c: '#3B82F6', l: 'Target' }].map(i => (
                <div key={i.l} className="flex items-center gap-1.5"><span className="w-3 h-1.5 rounded-full" style={{ backgroundColor: i.c }} /><span className="text-[11px] text-slate-500">{i.l}</span></div>
              ))}
            </div>
          </div>

          {/* Conversion Funnel */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-200 mb-1">Conversion Funnel</h3>
            <p className="text-xs text-slate-500 mb-5">Lead progression through sales stages</p>
            <div className="space-y-3">
              {conversionFunnel.map(stage => (
                <div key={stage.stage}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: stage.color }} />
                      <span className="text-slate-400 font-medium">{stage.stage}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-500 text-[10px]">{stage.count} leads</span>
                      <span className="font-semibold w-10 text-right" style={{ color: stage.color }}>{stage.pct}%</span>
                    </div>
                  </div>
                  <div className="h-2.5 bg-brand-bg rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700" style={{ width: `${stage.pct}%`, backgroundColor: stage.color + '60', border: `1px solid ${stage.color}` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-brand-border flex items-center justify-between">
              <span className="text-xs text-slate-500">Overall Conversion</span>
              <span className="text-sm font-bold text-green-400">16.5%</span>
            </div>
          </div>
        </div>

        {/* Team Performance + Lead Sources + Weekly */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Performance Table */}
          <div className="lg:col-span-2 card overflow-hidden">
            <div className="px-5 py-4 border-b border-brand-border">
              <h3 className="text-sm font-semibold text-slate-200">Team Performance</h3>
              <p className="text-xs text-slate-500 mt-0.5">Individual sales rep metrics</p>
            </div>
            <table className="w-full">
              <thead>
                <tr className="border-b border-brand-border bg-brand-bg/40">
                  {['Rep', 'Leads', 'Converted', 'Revenue', 'Win Rate'].map(h => (
                    <th key={h} className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {teamPerf.map((rep, i) => (
                  <tr key={rep.name} className="hover:bg-white/2 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background: ['#F59E0B20','#3B82F620','#22C55E20','#8B5CF620'][i%4], color: ['#F59E0B','#3B82F6','#22C55E','#8B5CF6'][i%4], border: `1px solid ${['#F59E0B','#3B82F6','#22C55E','#8B5CF6'][i%4]}40` }}>
                            {rep.fullName.split(' ').map((n:string) => n[0]).join('')}
                          </div>
                          {i === 0 && <span className="absolute -top-1 -right-1 text-[8px]">👑</span>}
                        </div>
                        <span className="text-xs font-semibold text-slate-200">{rep.fullName}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3"><span className="text-sm font-bold text-slate-300">{rep.leads}</span></td>
                    <td className="px-5 py-3"><span className="text-sm font-bold text-green-400">{rep.converted}</span></td>
                    <td className="px-5 py-3"><span className="text-sm font-bold text-brand-primary">{formatCurrency(rep.revenue)}</span></td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-brand-bg rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${rep.rate}%`, backgroundColor: rep.rate >= 40 ? '#22C55E' : rep.rate >= 25 ? '#F59E0B' : '#EF4444' }} />
                        </div>
                        <span className="text-xs font-semibold text-slate-300">{rep.rate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Lead Sources Donut */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-200 mb-1">Lead Sources</h3>
            <p className="text-xs text-slate-500 mb-4">By acquisition channel</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={sourceData} cx="50%" cy="50%" innerRadius={46} outerRadius={70} paddingAngle={3} dataKey="value" startAngle={90} endAngle={-270}>
                  {sourceData.map((e, i) => <Cell key={i} fill={e.color} strokeWidth={0} />)}
                </Pie>
                <Tooltip formatter={(v: number) => [`${v}%`, 'Share']} contentStyle={{ background: '#1E293B', border: '1px solid #2D3748', borderRadius: 10, fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2.5 mt-2">
              {sourceData.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-xs text-slate-400 flex-1">{s.name}</span>
                  <div className="w-14 h-1 bg-brand-bg rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.value}%`, backgroundColor: s.color }} />
                  </div>
                  <span className="text-xs font-bold text-slate-300 w-7 text-right">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Forecast + Weekly Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Forecast */}
          <div className="lg:col-span-3 card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-slate-200">Revenue Forecast</h3>
                <p className="text-xs text-slate-500 mt-0.5">Projected revenue for next quarter</p>
              </div>
              <span className="badge bg-blue-400/10 text-blue-400">AI Forecast</span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={forecastData} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="forecastGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="78%" stopColor="#F59E0B" />
                    <stop offset="78.1%" stopColor="#3B82F6" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="month" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="actual" stroke="#F59E0B" strokeWidth={2.5} dot={false} connectNulls={false} name="actual" />
                <Line type="monotone" dataKey="forecast" stroke="#3B82F6" strokeWidth={2} strokeDasharray="5 4" dot={false} connectNulls={false} name="forecast" />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-6 mt-3">
              {[{ c: '#F59E0B', l: 'Actual' }, { c: '#3B82F6', l: 'Forecast', dash: true }].map(i => (
                <div key={i.l} className="flex items-center gap-1.5">
                  <div className="w-5 h-0.5 rounded-full" style={{ backgroundColor: i.c, borderTop: i.dash ? `2px dashed ${i.c}` : undefined, background: i.dash ? 'none' : i.c, borderBottom: 'none' }}>
                    {i.dash && <div style={{ borderTop: `2px dashed ${i.c}`, width: '100%' }} />}
                  </div>
                  <span className="text-[11px] text-slate-500">{i.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pipeline by Stage Bar */}
          <div className="lg:col-span-2 card p-5">
            <h3 className="text-sm font-semibold text-slate-200 mb-1">Pipeline Value by Stage</h3>
            <p className="text-xs text-slate-500 mb-5">Estimated deal value per stage</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={pipelineData} layout="vertical" margin={{ left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000000).toFixed(1)}M`} />
                <YAxis type="category" dataKey="stage" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} width={72} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name="value" radius={[0,4,4,0]}>
                  {pipelineData.map((_, i) => {
                    const colors = ['#3B82F6','#8B5CF6','#F59E0B','#F97316','#06B6D4','#22C55E'];
                    return <Cell key={i} fill={colors[i] + '30'} stroke={colors[i]} strokeWidth={1.5} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
