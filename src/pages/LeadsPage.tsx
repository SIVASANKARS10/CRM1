import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Search, Filter, Download, Upload, MoreHorizontal,
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
  Eye, Phone, Mail, X, RefreshCw, Tag, Star, Trash2,
  ArrowUpDown, Users2, TrendingUp, DollarSign, Target,
  MessageSquare, Calendar, FileText, Clock, CheckCircle2,
  Edit2, Copy, ExternalLink, MapPin, Globe, Building2, Zap,
  Activity
} from 'lucide-react';
import { TopBar } from '../components/layout/TopBar';
import { Avatar } from '../components/ui/Avatar';
import { StatusBadge, PriorityBadge, Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { formatCurrency, formatDate, formatRelativeTime, sourceConfig, statusConfig, priorityConfig, cn } from '../lib/utils';
import { useApp } from '../contexts/AppContext';
import { mockUsers, mockActivities } from '../data/mockData';
import type { Lead, LeadStatus, LeadPriority, LeadSource } from '../types';

type SortField = keyof Lead;
type SortDir = 'asc' | 'desc';

const INDUSTRIES = ['Technology', 'Finance', 'Healthcare', 'Retail', 'Education', 'Energy', 'Automotive', 'Logistics', 'Telecommunications', 'Manufacturing'];
const STATUSES: LeadStatus[] = ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'converted', 'lost'];
const PRIORITIES: LeadPriority[] = ['low', 'medium', 'high', 'urgent'];

const emptyLead = { name: '', company: '', email: '', phone: '', industry: 'Technology', source: 'website' as LeadSource, status: 'new' as LeadStatus, priority: 'medium' as LeadPriority, value: '', assignedTo: 'u1', country: 'USA', website: '', tags: '', notes: '' };

export function LeadsPage() {
  const navigate = useNavigate();
  const { leads, addLead, updateLead, addToast } = useApp();
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [showFilters, setShowFilters] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [detailLead, setDetailLead] = useState<Lead | null>(null);
  const [detailTab, setDetailTab] = useState<'overview' | 'activity' | 'tasks'>('overview');
  const [editingStatus, setEditingStatus] = useState<string | null>(null);
  const [filters, setFilters] = useState({ status: '' as LeadStatus | '', priority: '' as LeadPriority | '', source: '' as LeadSource | '', industry: '', assignedTo: '' });
  const [form, setForm] = useState({ ...emptyLead });

  const filtered = useMemo(() => {
    return leads.filter(l => {
      const q = search.toLowerCase();
      const matchSearch = !q || [l.name, l.company, l.email, l.phone, l.industry, l.country].some(s => s?.toLowerCase().includes(q));
      return matchSearch
        && (!filters.status || l.status === filters.status)
        && (!filters.priority || l.priority === filters.priority)
        && (!filters.source || l.source === filters.source)
        && (!filters.industry || l.industry === filters.industry)
        && (!filters.assignedTo || l.assignedTo === filters.assignedTo);
    }).sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      if (typeof av === 'string' && typeof bv === 'string') return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      if (typeof av === 'number' && typeof bv === 'number') return sortDir === 'asc' ? av - bv : bv - av;
      return 0;
    });
  }, [leads, search, filters, sortField, sortDir]);

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);
  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };
  const toggleSelect = (id: string) => { const s = new Set(selectedIds); s.has(id) ? s.delete(id) : s.add(id); setSelectedIds(s); };
  const toggleAll = () => selectedIds.size === paginated.length ? setSelectedIds(new Set()) : setSelectedIds(new Set(paginated.map(l => l.id)));
  const clearFilters = () => { setFilters({ status: '', priority: '', source: '', industry: '', assignedTo: '' }); setPage(1); };

  const handleExport = () => {
    const headers = ['Name', 'Company', 'Email', 'Phone', 'Industry', 'Country', 'Status', 'Priority', 'Value', 'Source', 'Assigned To', 'Created'];
    const rows = filtered.map(l => [l.name, l.company, l.email, l.phone, l.industry, l.country, l.status, l.priority, l.value, l.source, l.assignedToName, formatDate(l.createdAt)]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pulse-leads.csv'; a.click();
    addToast({ type: 'success', title: 'Export Complete', message: `${filtered.length} leads exported` });
  };

  const handleAddLead = () => {
    if (!form.name || !form.email || !form.company) { addToast({ type: 'error', title: 'Validation Error', message: 'Name, email, and company are required' }); return; }
    const user = mockUsers.find(u => u.id === form.assignedTo);
    addLead({ id: `l${Date.now()}`, ...form, value: parseFloat(form.value) || 0, assignedToName: user?.name || '', tags: form.tags.split(',').map(t => t.trim()).filter(Boolean), createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), score: Math.floor(Math.random() * 40) + 40 });
    setShowAddModal(false); setForm({ ...emptyLead });
    addToast({ type: 'success', title: 'Lead Created', message: `${form.name} from ${form.company} added` });
  };

  const handleStatusChange = (id: string, status: LeadStatus) => {
    updateLead(id, { status });
    setEditingStatus(null);
    addToast({ type: 'success', title: 'Status Updated', message: `Lead status changed to ${status}` });
  };

  const leadActivities = detailLead ? mockActivities.filter(a => a.leadId === detailLead.id) : [];
  const scoreColor = (s: number) => s >= 80 ? '#22C55E' : s >= 50 ? '#F59E0B' : '#EF4444';

  const SortBtn = ({ field }: { field: SortField }) => (
    <span className="ml-1 opacity-50 group-hover:opacity-100">
      {sortField === field ? (sortDir === 'asc' ? <ChevronUp size={11} className="opacity-100" /> : <ChevronDown size={11} className="opacity-100" />) : <ArrowUpDown size={10} />}
    </span>
  );

  // Summary stats
  const stats = [
    { label: 'Total', value: filtered.length, color: 'text-slate-200' },
    { label: 'Pipeline Value', value: formatCurrency(filtered.reduce((s, l) => s + l.value, 0)), color: 'text-brand-primary' },
    { label: 'Converted', value: filtered.filter(l => l.status === 'converted').length, color: 'text-green-400' },
    { label: 'Urgent', value: filtered.filter(l => l.priority === 'urgent').length, color: 'text-red-400' },
  ];

  return (
    <div>
      <TopBar
        breadcrumbs={[{ label: 'Pulse CRM' }, { label: 'Leads' }]}
        actions={
          <div className="flex items-center gap-2">
            <button onClick={handleExport} className="btn-secondary flex items-center gap-1.5 text-xs py-1.5"><Download size={13} />Export</button>
            <button className="btn-secondary flex items-center gap-1.5 text-xs py-1.5"><Upload size={13} />Import</button>
            <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-1.5"><Plus size={14} />New Lead</button>
          </div>
        }
      />

      <div className="pt-16 p-6 space-y-4 animate-fade-in">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label} className="card p-4">
              <p className="text-xs text-slate-500 mb-1">{s.label}</p>
              <p className={cn('text-xl font-bold font-display', s.color)}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="card p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-52 max-w-sm bg-brand-bg border border-brand-border rounded-[8px] px-3 py-2">
              <Search size={14} className="text-slate-500 flex-shrink-0" />
              <input className="bg-transparent flex-1 text-sm text-slate-200 placeholder:text-slate-600 outline-none" placeholder="Search name, company, email, country…" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
              {search && <button onClick={() => setSearch('')}><X size={13} className="text-slate-500 hover:text-slate-300" /></button>}
            </div>
            <button onClick={() => setShowFilters(!showFilters)} className={cn('btn-secondary flex items-center gap-1.5', showFilters && 'border-brand-primary/50 text-brand-primary')}>
              <Filter size={13} />Filters
              {activeFiltersCount > 0 && <span className="w-4 h-4 bg-brand-primary text-brand-bg text-[9px] font-bold rounded-full flex items-center justify-center">{activeFiltersCount}</span>}
            </button>
            {activeFiltersCount > 0 && <button onClick={clearFilters} className="btn-ghost flex items-center gap-1 text-xs text-slate-500"><RefreshCw size={11} />Clear</button>}
            <div className="ml-auto flex items-center gap-3">
              {selectedIds.size > 0 && (
                <div className="flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 rounded-[8px] px-3 py-1.5">
                  <span className="text-xs text-brand-primary font-semibold">{selectedIds.size} selected</span>
                  <button className="text-xs text-blue-400 hover:text-blue-300">Assign</button>
                  <span className="text-slate-700">·</span>
                  <button className="text-xs text-red-400 hover:text-red-300">Delete</button>
                </div>
              )}
              <span className="text-xs text-slate-500 font-medium">{filtered.length} results</span>
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4 pt-4 border-t border-brand-border">
              {[
                { label: 'Status', key: 'status', options: STATUSES },
                { label: 'Priority', key: 'priority', options: PRIORITIES },
              ].map(f => (
                <div key={f.key}>
                  <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1.5 block">{f.label}</label>
                  <select className="input text-xs py-1.5" value={(filters as any)[f.key]} onChange={e => { setFilters(p => ({ ...p, [f.key]: e.target.value })); setPage(1); }}>
                    <option value="">All</option>
                    {f.options.map(o => <option key={o} value={o} className="capitalize">{o}</option>)}
                  </select>
                </div>
              ))}
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1.5 block">Source</label>
                <select className="input text-xs py-1.5" value={filters.source} onChange={e => { setFilters(p => ({ ...p, source: e.target.value as LeadSource | '' })); setPage(1); }}>
                  <option value="">All Sources</option>
                  {Object.entries(sourceConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1.5 block">Industry</label>
                <select className="input text-xs py-1.5" value={filters.industry} onChange={e => { setFilters(p => ({ ...p, industry: e.target.value })); setPage(1); }}>
                  <option value="">All Industries</option>
                  {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-1.5 block">Assigned To</label>
                <select className="input text-xs py-1.5" value={filters.assignedTo} onChange={e => { setFilters(p => ({ ...p, assignedTo: e.target.value })); setPage(1); }}>
                  <option value="">All Members</option>
                  {mockUsers.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-brand-border bg-brand-bg/50">
                  <th className="px-4 py-3 w-10">
                    <input type="checkbox" checked={selectedIds.size === paginated.length && paginated.length > 0} onChange={toggleAll} className="accent-brand-primary w-3.5 h-3.5" />
                  </th>
                  {[
                    { key: 'name', label: 'Lead' },
                    { key: 'company', label: 'Company' },
                    { key: 'industry', label: 'Industry' },
                    { key: 'source', label: 'Source' },
                    { key: 'status', label: 'Status' },
                    { key: 'priority', label: 'Priority' },
                    { key: 'value', label: 'Value' },
                    { key: 'score', label: 'Score' },
                    { key: 'assignedToName', label: 'Owner' },
                    { key: 'nextFollowUp', label: 'Follow-up' },
                  ].map(col => (
                    <th key={col.key} className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-3 py-3 cursor-pointer hover:text-slate-400 whitespace-nowrap select-none group" onClick={() => handleSort(col.key as SortField)}>
                      <span className="flex items-center gap-1">{col.label}<SortBtn field={col.key as SortField} /></span>
                    </th>
                  ))}
                  <th className="px-3 py-3 w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {paginated.length === 0 ? (
                  <tr><td colSpan={12} className="px-4 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 bg-brand-card rounded-full flex items-center justify-center"><Target size={24} className="text-slate-700" /></div>
                      <p className="text-sm font-semibold text-slate-500">No leads found</p>
                      <p className="text-xs text-slate-600">Try adjusting your search or filters</p>
                      {activeFiltersCount > 0 && <button onClick={clearFilters} className="btn-secondary text-xs py-1.5">Clear all filters</button>}
                    </div>
                  </td></tr>
                ) : paginated.map(lead => (
                  <tr key={lead.id} className={cn('hover:bg-white/2 transition-colors group cursor-pointer', selectedIds.has(lead.id) && 'bg-brand-primary/3')} onClick={() => { setDetailLead(lead); setDetailTab('overview'); }}>
                    <td className="px-4 py-3" onClick={e => { e.stopPropagation(); toggleSelect(lead.id); }}>
                      <input type="checkbox" checked={selectedIds.has(lead.id)} onChange={() => toggleSelect(lead.id)} className="accent-brand-primary w-3.5 h-3.5" />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={lead.name} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-200 group-hover:text-white truncate max-w-[120px]">{lead.name}</p>
                          <p className="text-[10px] text-slate-500 truncate max-w-[120px]">{lead.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <p className="text-xs font-medium text-slate-300 truncate max-w-[110px]">{lead.company}</p>
                      <p className="text-[10px] text-slate-600 flex items-center gap-1"><MapPin size={9} />{lead.country}</p>
                    </td>
                    <td className="px-3 py-3"><span className="text-xs text-slate-400">{lead.industry}</span></td>
                    <td className="px-3 py-3"><span className="text-xs text-slate-400">{sourceConfig[lead.source]?.label}</span></td>
                    <td className="px-3 py-3" onClick={e => { e.stopPropagation(); setEditingStatus(editingStatus === lead.id ? null : lead.id); }}>
                      <div className="relative">
                        <StatusBadge status={lead.status} className="cursor-pointer hover:opacity-80" />
                        {editingStatus === lead.id && (
                          <div className="absolute top-full left-0 mt-1 bg-brand-card border border-brand-border rounded-[10px] shadow-elevated z-20 py-1 min-w-36" onClick={e => e.stopPropagation()}>
                            {STATUSES.map(s => {
                              const cfg = statusConfig[s];
                              return (
                                <button key={s} onClick={() => handleStatusChange(lead.id, s)} className={cn('w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-white/5 transition-colors', cfg.color)}>
                                  <span className={cn('w-1.5 h-1.5 rounded-full', cfg.dot)} />{cfg.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3"><PriorityBadge priority={lead.priority} /></td>
                    <td className="px-3 py-3"><span className="text-xs font-bold text-slate-200">{formatCurrency(lead.value)}</span></td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        <div className="w-12 h-1.5 bg-brand-bg rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${lead.score}%`, backgroundColor: scoreColor(lead.score) }} />
                        </div>
                        <span className="text-[10px] font-semibold" style={{ color: scoreColor(lead.score) }}>{lead.score}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5">
                        <Avatar name={lead.assignedToName} size="xs" />
                        <span className="text-xs text-slate-400 truncate max-w-[70px]">{lead.assignedToName.split(' ')[0]}</span>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      {lead.nextFollowUp ? (
                        <div className="flex items-center gap-1 text-[10px] text-amber-400">
                          <Clock size={10} />
                          {formatDate(lead.nextFollowUp)}
                        </div>
                      ) : <span className="text-[10px] text-slate-700">—</span>}
                    </td>
                    <td className="px-3 py-3" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => { setDetailLead(lead); setDetailTab('overview'); }} className="p-1.5 rounded-[6px] text-slate-500 hover:text-slate-200 hover:bg-brand-border transition-colors" title="View"><Eye size={13} /></button>
                        <button className="p-1.5 rounded-[6px] text-slate-500 hover:text-green-400 hover:bg-green-400/10 transition-colors" title="Call"><Phone size={13} /></button>
                        <button className="p-1.5 rounded-[6px] text-slate-500 hover:text-blue-400 hover:bg-blue-400/10 transition-colors" title="Email"><Mail size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-brand-border bg-brand-bg/30">
            <p className="text-xs text-slate-500">
              Showing <span className="text-slate-300 font-medium">{Math.min((page-1)*pageSize+1, filtered.length)}–{Math.min(page*pageSize, filtered.length)}</span> of <span className="text-slate-300 font-medium">{filtered.length}</span> leads
            </p>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(1)} disabled={page===1} className="p-1.5 rounded-[6px] text-slate-600 hover:text-slate-300 disabled:opacity-30 transition-colors text-xs px-2">«</button>
              <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1} className="p-1.5 rounded-[6px] text-slate-500 hover:text-slate-200 disabled:opacity-30"><ChevronLeft size={14} /></button>
              {Array.from({length: Math.min(5, totalPages)}, (_, i) => {
                const start = Math.max(1, Math.min(page-2, totalPages-4));
                const pg = start + i;
                if (pg > totalPages) return null;
                return <button key={pg} onClick={() => setPage(pg)} className={cn('w-7 h-7 text-xs rounded-[6px] transition-colors', page===pg ? 'bg-brand-primary text-brand-bg font-bold' : 'text-slate-500 hover:text-slate-200 hover:bg-brand-card')}>{pg}</button>;
              })}
              <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages} className="p-1.5 rounded-[6px] text-slate-500 hover:text-slate-200 disabled:opacity-30"><ChevronRight size={14} /></button>
              <button onClick={() => setPage(totalPages)} disabled={page===totalPages} className="p-1.5 rounded-[6px] text-slate-600 hover:text-slate-300 disabled:opacity-30 transition-colors text-xs px-2">»</button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Lead Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Create New Lead" size="lg">
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Full Name *', key: 'name', type: 'text', placeholder: 'John Smith' },
            { label: 'Company *', key: 'company', type: 'text', placeholder: 'Acme Corp' },
            { label: 'Work Email *', key: 'email', type: 'email', placeholder: 'john@company.com' },
            { label: 'Phone', key: 'phone', type: 'tel', placeholder: '+1 555-0100' },
            { label: 'Deal Value ($)', key: 'value', type: 'number', placeholder: '50000' },
            { label: 'Country', key: 'country', type: 'text', placeholder: 'United States' },
            { label: 'Website', key: 'website', type: 'text', placeholder: 'company.com' },
          ].map(f => (
            <div key={f.key}>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">{f.label}</label>
              <input type={f.type} className="input" placeholder={f.placeholder} value={(form as any)[f.key]} onChange={e => setForm(p => ({...p, [f.key]: e.target.value}))} />
            </div>
          ))}
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Industry</label>
            <select className="input" value={form.industry} onChange={e => setForm(p => ({...p, industry: e.target.value}))}>
              {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Lead Source</label>
            <select className="input" value={form.source} onChange={e => setForm(p => ({...p, source: e.target.value as LeadSource}))}>
              {Object.entries(sourceConfig).map(([k,v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Status</label>
            <select className="input" value={form.status} onChange={e => setForm(p => ({...p, status: e.target.value as LeadStatus}))}>
              {STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Priority</label>
            <select className="input" value={form.priority} onChange={e => setForm(p => ({...p, priority: e.target.value as LeadPriority}))}>
              {PRIORITIES.map(p => <option key={p} value={p} className="capitalize">{p}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Assign To</label>
            <select className="input" value={form.assignedTo} onChange={e => setForm(p => ({...p, assignedTo: e.target.value}))}>
              {mockUsers.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </div>
          <div className="col-span-2">
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Tags (comma-separated)</label>
            <input className="input" placeholder="enterprise, priority, saas" value={form.tags} onChange={e => setForm(p => ({...p, tags: e.target.value}))} />
          </div>
          <div className="col-span-2">
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Notes</label>
            <textarea className="input resize-none" rows={2} placeholder="Initial notes about this lead…" value={form.notes} onChange={e => setForm(p => ({...p, notes: e.target.value}))} />
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-brand-border">
          <button onClick={() => setShowAddModal(false)} className="btn-secondary">Cancel</button>
          <button onClick={handleAddLead} className="btn-primary flex items-center gap-1.5"><Plus size={13} />Create Lead</button>
        </div>
      </Modal>

      {/* Lead Detail Slide-in */}
      {detailLead && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDetailLead(null)} />
          <div className="relative w-full max-w-xl bg-brand-surface border-l border-brand-border shadow-elevated overflow-y-auto animate-slide-in">
            {/* Header */}
            <div className="sticky top-0 bg-brand-surface/95 backdrop-blur-sm border-b border-brand-border z-10">
              <div className="flex items-center justify-between p-5">
                <div className="flex items-center gap-3">
                  <Avatar name={detailLead.name} size="lg" />
                  <div>
                    <h2 className="text-base font-bold text-slate-100">{detailLead.name}</h2>
                    <p className="text-xs text-slate-400 flex items-center gap-1.5"><Building2 size={11} />{detailLead.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="btn-ghost p-1.5 rounded-[8px]" title="Edit"><Edit2 size={14} /></button>
                  <button className="btn-ghost p-1.5 rounded-[8px]" title="Copy link"><Copy size={14} /></button>
                  <button onClick={() => setDetailLead(null)} className="btn-ghost p-1.5 rounded-[8px]"><X size={16} /></button>
                </div>
              </div>
              {/* Status + badges */}
              <div className="flex items-center gap-2 px-5 pb-4">
                <StatusBadge status={detailLead.status} />
                <PriorityBadge priority={detailLead.priority} />
                {detailLead.tags.map(tag => <Badge key={tag} variant="muted">#{tag}</Badge>)}
              </div>
              {/* Tabs */}
              <div className="flex border-b border-brand-border px-5">
                {(['overview', 'activity', 'tasks'] as const).map(tab => (
                  <button key={tab} onClick={() => setDetailTab(tab)} className={cn('px-4 py-2.5 text-xs font-medium capitalize transition-colors border-b-2 -mb-px', detailTab === tab ? 'border-brand-primary text-brand-primary' : 'border-transparent text-slate-500 hover:text-slate-300')}>
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 space-y-5">
              {detailTab === 'overview' && (
                <>
                  {/* Action buttons */}
                  <div className="grid grid-cols-3 gap-2">
                    <button className="flex flex-col items-center gap-1.5 py-3 bg-green-400/10 border border-green-400/20 rounded-[10px] hover:bg-green-400/20 transition-colors">
                      <Phone size={16} className="text-green-400" />
                      <span className="text-xs font-medium text-green-400">Call</span>
                    </button>
                    <button className="flex flex-col items-center gap-1.5 py-3 bg-blue-400/10 border border-blue-400/20 rounded-[10px] hover:bg-blue-400/20 transition-colors">
                      <Mail size={16} className="text-blue-400" />
                      <span className="text-xs font-medium text-blue-400">Email</span>
                    </button>
                    <button className="flex flex-col items-center gap-1.5 py-3 bg-purple-400/10 border border-purple-400/20 rounded-[10px] hover:bg-purple-400/20 transition-colors">
                      <Calendar size={16} className="text-purple-400" />
                      <span className="text-xs font-medium text-purple-400">Schedule</span>
                    </button>
                  </div>

                  {/* Lead Score */}
                  <div className="bg-brand-card rounded-[12px] p-4">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-xs font-semibold text-slate-300">Lead Score</p>
                      <span className="text-lg font-bold font-display" style={{ color: scoreColor(detailLead.score) }}>{detailLead.score}<span className="text-xs text-slate-500 font-normal">/100</span></span>
                    </div>
                    <div className="h-2.5 bg-brand-bg rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${detailLead.score}%`, backgroundColor: scoreColor(detailLead.score) }} />
                    </div>
                    <p className="text-[10px] text-slate-600 mt-1.5">{detailLead.score >= 80 ? 'High quality — prioritize outreach' : detailLead.score >= 50 ? 'Medium quality — nurture carefully' : 'Low quality — verify interest first'}</p>
                  </div>

                  {/* Contact Info */}
                  <div>
                    <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold mb-3">Contact Information</p>
                    <div className="space-y-2.5">
                      {[
                        { icon: Mail, label: detailLead.email, action: 'Copy' },
                        { icon: Phone, label: detailLead.phone, action: 'Call' },
                        { icon: Building2, label: detailLead.company, action: null },
                        { icon: MapPin, label: detailLead.country, action: null },
                        ...(detailLead.website ? [{ icon: Globe, label: detailLead.website, action: 'Visit' }] : []),
                      ].map((item, i) => {
                        const Icon = item.icon;
                        return (
                          <div key={i} className="flex items-center gap-3 py-2 group">
                            <div className="w-7 h-7 bg-brand-card rounded-[8px] flex items-center justify-center flex-shrink-0">
                              <Icon size={13} className="text-slate-500" />
                            </div>
                            <span className="text-sm text-slate-300 flex-1">{item.label}</span>
                            {item.action && <button className="text-[10px] text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity hover:underline">{item.action}</button>}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Deal Details */}
                  <div>
                    <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold mb-3">Deal Details</p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: 'Deal Value', value: formatCurrency(detailLead.value) },
                        { label: 'Industry', value: detailLead.industry },
                        { label: 'Lead Source', value: sourceConfig[detailLead.source]?.label },
                        { label: 'Assigned To', value: detailLead.assignedToName },
                        { label: 'Created', value: formatDate(detailLead.createdAt) },
                        { label: 'Last Updated', value: formatDate(detailLead.updatedAt) },
                        ...(detailLead.nextFollowUp ? [{ label: 'Next Follow-up', value: formatDate(detailLead.nextFollowUp) }] : []),
                      ].map(item => (
                        <div key={item.label} className="bg-brand-card rounded-[8px] p-3">
                          <p className="text-[10px] text-slate-600 uppercase tracking-wider font-semibold mb-1">{item.label}</p>
                          <p className="text-xs font-semibold text-slate-200">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {detailLead.notes && (
                    <div>
                      <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold mb-2">Notes</p>
                      <div className="bg-brand-card rounded-[10px] p-3 text-xs text-slate-400 leading-relaxed">{detailLead.notes}</div>
                    </div>
                  )}
                </>
              )}

              {detailTab === 'activity' && (
                <div className="space-y-4">
                  <button className="btn-secondary w-full flex items-center justify-center gap-2 text-xs py-2.5">
                    <Plus size={13} />Log Activity
                  </button>
                  {leadActivities.length === 0 ? (
                    <div className="text-center py-12">
                      <Activity size={32} className="text-slate-700 mx-auto mb-3" />
                      <p className="text-sm font-medium text-slate-500">No activity yet</p>
                      <p className="text-xs text-slate-600 mt-1">Log a call, email, or meeting to get started</p>
                    </div>
                  ) : leadActivities.map(act => {
                    const iconMap: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
                      call: { icon: Phone, color: 'text-green-400', bg: 'bg-green-400/10' },
                      email: { icon: Mail, color: 'text-blue-400', bg: 'bg-blue-400/10' },
                      meeting: { icon: Calendar, color: 'text-purple-400', bg: 'bg-purple-400/10' },
                      note: { icon: FileText, color: 'text-slate-400', bg: 'bg-slate-400/10' },
                      status_change: { icon: RefreshCw, color: 'text-brand-primary', bg: 'bg-brand-primary/10' },
                      follow_up: { icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
                    };
                    const cfg = iconMap[act.type] || iconMap.note;
                    const Icon = cfg.icon;
                    return (
                      <div key={act.id} className="flex gap-3">
                        <div className={cn('w-8 h-8 rounded-[8px] flex items-center justify-center flex-shrink-0', cfg.bg)}>
                          <Icon size={14} className={cfg.color} />
                        </div>
                        <div className="flex-1 bg-brand-card rounded-[10px] p-3">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-xs font-semibold text-slate-200">{act.title}</p>
                            <span className="text-[10px] text-slate-600">{formatRelativeTime(act.createdAt)}</span>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">{act.description}</p>
                          <p className="text-[10px] text-slate-600 mt-2">By {act.createdByName}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {detailTab === 'tasks' && (
                <div className="space-y-3">
                  <button className="btn-secondary w-full flex items-center justify-center gap-2 text-xs py-2.5">
                    <Plus size={13} />Add Task
                  </button>
                  <div className="text-center py-12">
                    <CheckCircle2 size={32} className="text-slate-700 mx-auto mb-3" />
                    <p className="text-sm font-medium text-slate-500">No tasks yet</p>
                    <p className="text-xs text-slate-600 mt-1">Create tasks to track follow-up actions</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
