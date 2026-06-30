import { useState } from 'react';
import {
  Plus, Search, MoreHorizontal, Shield, Mail, Phone,
  CheckCircle2, XCircle, Crown, UserCog, User, Edit2,
  Trash2, Lock, TrendingUp, Users2, Target, DollarSign, ChevronDown
} from 'lucide-react';
import { TopBar } from '../components/layout/TopBar';
import { Avatar } from '../components/ui/Avatar';
import { Modal } from '../components/ui/Modal';
import { formatDate, formatCurrency, cn } from '../lib/utils';
import { mockUsers } from '../data/mockData';
import { useApp } from '../contexts/AppContext';
import type { UserRole, User as UserType } from '../types';

const roleConfig: Record<UserRole, { label: string; icon: React.ElementType; color: string; bg: string; border: string }> = {
  admin:     { label: 'Admin',           icon: Crown,   color: 'text-amber-400', bg: 'bg-amber-400/10',  border: 'border-amber-400/20' },
  manager:   { label: 'Manager',         icon: Shield,  color: 'text-blue-400',  bg: 'bg-blue-400/10',   border: 'border-blue-400/20' },
  executive: { label: 'Sales Executive', icon: User,    color: 'text-slate-400', bg: 'bg-slate-400/10',  border: 'border-slate-400/20' },
};

const permissions = [
  { perm: 'View all leads',      admin: true,  manager: true,  executive: false },
  { perm: 'Create leads',        admin: true,  manager: true,  executive: true  },
  { perm: 'Edit any lead',       admin: true,  manager: true,  executive: false },
  { perm: 'Delete leads',        admin: true,  manager: false, executive: false },
  { perm: 'Assign leads',        admin: true,  manager: true,  executive: false },
  { perm: 'View analytics',      admin: true,  manager: true,  executive: false },
  { perm: 'Export data',         admin: true,  manager: true,  executive: false },
  { perm: 'Invite users',        admin: true,  manager: false, executive: false },
  { perm: 'Manage roles',        admin: true,  manager: false, executive: false },
  { perm: 'Manage settings',     admin: true,  manager: false, executive: false },
  { perm: 'View own leads',      admin: true,  manager: true,  executive: true  },
  { perm: 'Log activities',      admin: true,  manager: true,  executive: true  },
];

export function UsersPage() {
  const { addToast } = useApp();
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState<UserRole | ''>('');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'members' | 'permissions'>('members');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', role: 'executive' as UserRole, department: 'Sales', phone: '' });

  const filtered = mockUsers.filter(u => {
    const q = search.toLowerCase();
    return (!q || [u.name, u.email, u.department].some(s => s.toLowerCase().includes(q)))
      && (!filterRole || u.role === filterRole);
  });

  const handleInvite = () => {
    if (!form.name || !form.email) { addToast({ type: 'error', title: 'Required', message: 'Name and email are required' }); return; }
    setShowInviteModal(false);
    setForm({ name: '', email: '', role: 'executive', department: 'Sales', phone: '' });
    addToast({ type: 'success', title: 'Invitation Sent', message: `Invite sent to ${form.email}` });
  };

  const teamStats = [
    { label: 'Total Members', value: mockUsers.length, icon: Users2, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Active', value: mockUsers.filter(u => u.isActive).length, icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Total Leads', value: mockUsers.reduce((s, u) => s + u.leadsCount, 0), icon: Target, color: 'text-brand-primary', bg: 'bg-brand-primary/10' },
    { label: 'Total Revenue', value: formatCurrency(mockUsers.reduce((s, u) => s + u.convertedCount * 69451, 0)), icon: DollarSign, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  return (
    <div>
      <TopBar
        breadcrumbs={[{ label: 'Pulse CRM' }, { label: 'Team' }]}
        actions={
          <button onClick={() => setShowInviteModal(true)} className="btn-primary flex items-center gap-1.5">
            <Plus size={14} />Invite Member
          </button>
        }
      />

      <div className="pt-16 p-6 space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-display font-bold text-slate-100">Team Management</h1>
            <p className="text-sm text-slate-500 mt-1">Manage your sales team, roles, and access permissions</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {teamStats.map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card p-4">
                <div className="flex items-center gap-3">
                  <div className={cn('w-9 h-9 rounded-[10px] flex items-center justify-center', s.bg)}>
                    <Icon size={18} className={s.color} />
                  </div>
                  <div>
                    <p className="text-lg font-bold font-display text-slate-100">{s.value}</p>
                    <p className="text-xs text-slate-500">{s.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-brand-border gap-1">
          {(['members', 'permissions'] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={cn('px-5 py-2.5 text-sm font-medium capitalize transition-colors border-b-2 -mb-px', activeTab === tab ? 'border-brand-primary text-brand-primary' : 'border-transparent text-slate-500 hover:text-slate-300')}>
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'members' && (
          <>
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 flex-1 min-w-52 max-w-xs bg-brand-card border border-brand-border rounded-[8px] px-3 py-2">
                <Search size={14} className="text-slate-500" />
                <input className="bg-transparent flex-1 text-sm text-slate-200 placeholder:text-slate-600 outline-none" placeholder="Search by name, email…" value={search} onChange={e => setSearch(e.target.value)} />
              </div>
              <select className="input w-auto text-xs py-2 pr-8" value={filterRole} onChange={e => setFilterRole(e.target.value as UserRole | '')}>
                <option value="">All Roles</option>
                {Object.entries(roleConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>

            {/* Members Table */}
            <div className="card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-bg/40">
                    {['Member', 'Role', 'Department', 'Leads Assigned', 'Converted', 'Win Rate', 'Status', 'Last Active', ''].map(h => (
                      <th key={h} className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-5 py-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {filtered.map(user => {
                    const rcfg = roleConfig[user.role];
                    const RIcon = rcfg.icon;
                    const rate = Math.round((user.convertedCount / user.leadsCount) * 100);
                    return (
                      <tr key={user.id} className="hover:bg-white/2 transition-colors group">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <Avatar name={user.name} size="md" />
                              <span className={cn('absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-brand-card', user.isActive ? 'bg-green-400' : 'bg-slate-600')} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-200">{user.name}</p>
                              <p className="text-xs text-slate-500">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] border text-xs font-medium', rcfg.bg, rcfg.color, rcfg.border)}>
                            <RIcon size={11} />{rcfg.label}
                          </div>
                        </td>
                        <td className="px-5 py-4"><span className="text-xs text-slate-400">{user.department}</span></td>
                        <td className="px-5 py-4"><span className="text-sm font-bold text-slate-300">{user.leadsCount}</span></td>
                        <td className="px-5 py-4"><span className="text-sm font-bold text-green-400">{user.convertedCount}</span></td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-1.5 bg-brand-bg rounded-full overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${rate}%`, backgroundColor: rate >= 40 ? '#22C55E' : rate >= 25 ? '#F59E0B' : '#EF4444' }} />
                            </div>
                            <span className="text-xs font-semibold text-slate-300">{rate}%</span>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <div className={cn('inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-medium', user.isActive ? 'bg-green-400/10 text-green-400' : 'bg-slate-600/20 text-slate-500')}>
                            {user.isActive ? <CheckCircle2 size={11} /> : <XCircle size={11} />}
                            {user.isActive ? 'Active' : 'Inactive'}
                          </div>
                        </td>
                        <td className="px-5 py-4"><span className="text-xs text-slate-500 whitespace-nowrap">{formatDate(user.lastActive)}</span></td>
                        <td className="px-5 py-4">
                          <div className="relative">
                            <button
                              onClick={() => setOpenMenu(openMenu === user.id ? null : user.id)}
                              className="opacity-0 group-hover:opacity-100 p-1.5 rounded-[6px] text-slate-500 hover:text-slate-200 hover:bg-brand-border transition-all"
                            >
                              <MoreHorizontal size={14} />
                            </button>
                            {openMenu === user.id && (
                              <>
                                <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />
                                <div className="absolute right-0 top-8 bg-brand-card border border-brand-border rounded-[10px] shadow-elevated z-20 py-1 w-44 animate-slide-up">
                                  {[
                                    { icon: Edit2, label: 'Edit profile', color: '' },
                                    { icon: Mail, label: 'Send email', color: '' },
                                    { icon: Lock, label: 'Reset password', color: '' },
                                    { icon: user.isActive ? XCircle : CheckCircle2, label: user.isActive ? 'Deactivate' : 'Activate', color: user.isActive ? 'text-red-400' : 'text-green-400' },
                                  ].map(item => {
                                    const Icon = item.icon;
                                    return (
                                      <button key={item.label} onClick={() => { setOpenMenu(null); addToast({ type: 'info', title: item.label, message: `Action performed for ${user.name}` }); }} className={cn('w-full flex items-center gap-2.5 px-3 py-2 text-xs hover:bg-white/5 transition-colors', item.color || 'text-slate-400 hover:text-slate-200')}>
                                        <Icon size={13} />{item.label}
                                      </button>
                                    );
                                  })}
                                </div>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {activeTab === 'permissions' && (
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-brand-border">
              <h3 className="text-sm font-semibold text-slate-200">Role-Based Access Control</h3>
              <p className="text-xs text-slate-500 mt-0.5">Permissions matrix for all roles in your organization</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-border bg-brand-bg/40">
                    <th className="text-left text-[10px] font-semibold text-slate-600 uppercase tracking-wider px-6 py-3 w-72">Permission</th>
                    {Object.entries(roleConfig).map(([k, v]) => {
                      const Icon = v.icon;
                      return (
                        <th key={k} className="text-center px-6 py-3">
                          <div className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] border text-xs font-medium', v.bg, v.color, v.border)}>
                            <Icon size={11} />{v.label}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border">
                  {permissions.map(p => (
                    <tr key={p.perm} className="hover:bg-white/2 transition-colors">
                      <td className="px-6 py-3 text-sm text-slate-400">{p.perm}</td>
                      {[p.admin, p.manager, p.executive].map((allowed, i) => (
                        <td key={i} className="px-6 py-3 text-center">
                          {allowed
                            ? <div className="flex justify-center"><div className="w-6 h-6 rounded-full bg-green-400/10 flex items-center justify-center"><CheckCircle2 size={13} className="text-green-400" /></div></div>
                            : <div className="flex justify-center"><div className="w-6 h-6 rounded-full bg-slate-800/50 flex items-center justify-center"><XCircle size={13} className="text-slate-700" /></div></div>
                          }
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Invite Modal */}
      <Modal isOpen={showInviteModal} onClose={() => setShowInviteModal(false)} title="Invite Team Member">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Full Name *</label>
            <input className="input" placeholder="Jane Smith" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))} autoFocus />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Work Email *</label>
            <input type="email" className="input" placeholder="jane@company.com" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Role</label>
              <select className="input" value={form.role} onChange={e => setForm(p => ({...p, role: e.target.value as UserRole}))}>
                {Object.entries(roleConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 mb-1.5 block">Department</label>
              <input className="input" placeholder="Sales" value={form.department} onChange={e => setForm(p => ({...p, department: e.target.value}))} />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 mb-1.5 block">Phone (optional)</label>
            <input type="tel" className="input" placeholder="+1 555-0100" value={form.phone} onChange={e => setForm(p => ({...p, phone: e.target.value}))} />
          </div>
          <div className="bg-brand-primary/5 border border-brand-primary/15 rounded-[10px] p-3">
            <p className="text-xs text-slate-400 leading-relaxed">An invitation email will be sent to the provided address. The user will set their password upon first login. Access will be based on their assigned role.</p>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-5 pt-4 border-t border-brand-border">
          <button onClick={() => setShowInviteModal(false)} className="btn-secondary">Cancel</button>
          <button onClick={handleInvite} className="btn-primary flex items-center gap-1.5"><Mail size={13} />Send Invitation</button>
        </div>
      </Modal>
    </div>
  );
}
