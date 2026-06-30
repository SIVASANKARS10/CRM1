import { useState } from 'react';
import {
  Building2, User, Bell, Shield, Palette, Key, Save, Eye,
  EyeOff, Check, Moon, Sun, Monitor, Copy, RefreshCw,
  Plus, Trash2, Globe, Clock, CreditCard, Zap, Lock, Mail
} from 'lucide-react';
import { TopBar } from '../components/layout/TopBar';
import { Avatar } from '../components/ui/Avatar';
import { useApp } from '../contexts/AppContext';
import { cn } from '../lib/utils';

type Tab = 'organization' | 'profile' | 'notifications' | 'security' | 'appearance' | 'api';

const tabs: { id: Tab; label: string; icon: React.ElementType; desc: string }[] = [
  { id: 'organization', label: 'Organization', icon: Building2, desc: 'Company info & preferences' },
  { id: 'profile',      label: 'My Profile',   icon: User,      desc: 'Personal account settings' },
  { id: 'notifications',label: 'Notifications',icon: Bell,      desc: 'Alert & email preferences' },
  { id: 'security',     label: 'Security',      icon: Shield,    desc: 'Password & 2FA settings' },
  { id: 'appearance',   label: 'Appearance',    icon: Palette,   desc: 'Theme & display options' },
  { id: 'api',          label: 'API & Integrations', icon: Key,  desc: 'Keys & third-party apps' },
];

const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
  <button onClick={onChange} className={cn('w-11 h-6 rounded-full transition-colors relative flex-shrink-0', checked ? 'bg-brand-primary' : 'bg-brand-border')} style={{ minWidth: 44 }}>
    <span className={cn('absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform', checked ? 'translate-x-6' : 'translate-x-1')} />
  </button>
);

export function SettingsPage() {
  const { currentUser, addToast } = useApp();
  const [tab, setTab] = useState<Tab>('organization');
  const [saved, setSaved] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [showCopied, setShowCopied] = useState(false);

  const [org, setOrg] = useState({ name: 'Pulse CRM Inc.', domain: 'pulsecrm.io', industry: 'Technology', size: '51–200', timezone: 'UTC-5 (Eastern Time)', currency: 'USD', website: 'https://pulsecrm.io', address: '123 Market St, San Francisco, CA 94105' });
  const [profile, setProfile] = useState({ name: currentUser.name, email: currentUser.email, phone: currentUser.phone || '', department: currentUser.department, title: 'Sales Director', bio: 'Experienced sales leader with 10+ years in B2B SaaS.' });
  const [notifs, setNotifs] = useState({ leadAssigned: true, followUpDue: true, taskDue: true, leadConverted: true, mention: true, weeklyReport: false, dailyDigest: true, marketingEmails: false, smsAlerts: false });
  const [security, setSecurity] = useState({ twoFactor: false, sessionTimeout: '8h', loginNotif: true });
  const [accent, setAccent] = useState('#F59E0B');
  const [theme, setTheme] = useState('dark');

  const apiKey = 'pk_live_51AbCdEfGhIjKlMnOpQrStUvWxYz1234567890abcdef';

  const handleSave = () => {
    setSaved(true);
    addToast({ type: 'success', title: 'Settings Saved', message: 'Your changes have been applied successfully' });
    setTimeout(() => setSaved(false), 2500);
  };

  const handleCopyKey = () => {
    setShowCopied(true);
    addToast({ type: 'success', title: 'Copied!', message: 'API key copied to clipboard' });
    setTimeout(() => setShowCopied(false), 2000);
  };

  const notifItems = [
    { key: 'leadAssigned', label: 'Lead Assigned', desc: 'When a lead is assigned to you', category: 'Activity' },
    { key: 'followUpDue', label: 'Follow-up Due', desc: 'Reminders for scheduled follow-ups', category: 'Activity' },
    { key: 'taskDue', label: 'Task Due', desc: 'When a task deadline is approaching', category: 'Activity' },
    { key: 'leadConverted', label: 'Deal Closed', desc: 'When any lead is converted to a deal', category: 'Activity' },
    { key: 'mention', label: 'Mentions', desc: 'When someone @mentions you in a note', category: 'Activity' },
    { key: 'dailyDigest', label: 'Daily Digest', desc: 'Summary of activity at 8 AM daily', category: 'Reports' },
    { key: 'weeklyReport', label: 'Weekly Report', desc: 'Performance summary every Monday morning', category: 'Reports' },
    { key: 'marketingEmails', label: 'Product Updates', desc: 'News, features, and announcements', category: 'Marketing' },
    { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Critical alerts via SMS (requires phone)', category: 'Marketing' },
  ];

  const integrations = [
    { name: 'Slack', desc: 'Get real-time lead updates in Slack channels', connected: true, icon: '💬' },
    { name: 'Gmail', desc: 'Log sent emails automatically to leads', connected: true, icon: '📧' },
    { name: 'Zapier', desc: 'Automate workflows with 5,000+ apps', connected: false, icon: '⚡' },
    { name: 'HubSpot', desc: 'Bi-directional contact and deal sync', connected: false, icon: '🔶' },
    { name: 'Salesforce', desc: 'Import leads from your Salesforce instance', connected: false, icon: '☁️' },
    { name: 'Calendly', desc: 'Auto-create leads from Calendly bookings', connected: false, icon: '📅' },
  ];

  return (
    <div>
      <TopBar
        breadcrumbs={[{ label: 'Pulse CRM' }, { label: 'Settings' }]}
        actions={
          <button onClick={handleSave} className={cn('flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-[8px] transition-all', saved ? 'bg-green-500/20 text-green-400 border border-green-500/20' : 'btn-primary')}>
            {saved ? <><Check size={14} />Saved!</> : <><Save size={14} />Save Changes</>}
          </button>
        }
      />

      <div className="pt-16 p-6 animate-fade-in">
        <div className="flex gap-6">
          {/* Sidebar */}
          <div className="w-56 flex-shrink-0">
            <div className="card p-2 space-y-0.5 sticky top-20">
              {tabs.map(t => {
                const Icon = t.icon;
                return (
                  <button key={t.id} onClick={() => setTab(t.id)} className={cn('w-full flex items-start gap-3 px-3 py-3 rounded-[8px] text-left transition-colors group', tab === t.id ? 'bg-brand-primary/10 text-brand-primary' : 'text-slate-400 hover:text-slate-200 hover:bg-white/5')}>
                    <Icon size={16} className="flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold">{t.label}</p>
                      <p className={cn('text-[10px] mt-0.5 leading-tight', tab === t.id ? 'text-brand-primary/70' : 'text-slate-600')}>{t.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0 space-y-4">

            {/* Organization */}
            {tab === 'organization' && <>
              <div className="card p-6 space-y-6">
                <div><h2 className="text-base font-semibold text-slate-100">Organization Settings</h2><p className="text-sm text-slate-500 mt-1">Manage your company profile and default preferences</p></div>
                <div className="flex items-center gap-5 pb-5 border-b border-brand-border">
                  <div className="w-16 h-16 bg-brand-primary/15 rounded-[14px] flex items-center justify-center border border-brand-primary/20 shadow-glow">
                    <span className="text-2xl font-bold text-brand-primary">P</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-200">Company Logo</p>
                    <p className="text-xs text-slate-500 mt-0.5 mb-2">PNG or JPG. Max 2MB. Recommended 256×256px</p>
                    <div className="flex gap-2">
                      <button className="btn-secondary text-xs py-1 px-3">Upload Logo</button>
                      <button className="btn-ghost text-xs py-1 px-3 text-slate-500">Remove</button>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Company Name', key: 'name' },
                    { label: 'Primary Domain', key: 'domain' },
                    { label: 'Website', key: 'website' },
                    { label: 'Industry', key: 'industry' },
                    { label: 'Company Size', key: 'size' },
                    { label: 'Default Currency', key: 'currency' },
                    { label: 'Timezone', key: 'timezone' },
                  ].map(f => (
                    <div key={f.key} className={f.key === 'website' || f.key === 'timezone' ? 'col-span-2' : ''}>
                      <label className="text-xs font-medium text-slate-400 mb-1.5 block">{f.label}</label>
                      <input className="input" value={(org as any)[f.key]} onChange={e => setOrg(p => ({...p, [f.key]: e.target.value}))} />
                    </div>
                  ))}
                  <div className="col-span-2">
                    <label className="text-xs font-medium text-slate-400 mb-1.5 block">Business Address</label>
                    <input className="input" value={org.address} onChange={e => setOrg(p => ({...p, address: e.target.value}))} />
                  </div>
                </div>
              </div>
            </>}

            {/* Profile */}
            {tab === 'profile' && <>
              <div className="card p-6 space-y-6">
                <div><h2 className="text-base font-semibold text-slate-100">My Profile</h2><p className="text-sm text-slate-500 mt-1">Update your personal details and preferences</p></div>
                <div className="flex items-center gap-5 pb-5 border-b border-brand-border">
                  <div className="relative">
                    <Avatar name={currentUser.name} size="xl" />
                    <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-primary rounded-full flex items-center justify-center shadow border border-brand-bg">
                      <Plus size={12} className="text-brand-bg" />
                    </button>
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-100">{currentUser.name}</p>
                    <p className="text-xs text-slate-500 capitalize mt-0.5">{currentUser.role} · {currentUser.department}</p>
                    <div className="flex gap-2 mt-2">
                      <button className="btn-secondary text-xs py-1 px-3">Change Photo</button>
                      <button className="btn-ghost text-xs py-1 px-3 text-slate-500">Remove</button>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', key: 'name' },
                    { label: 'Job Title', key: 'title' },
                    { label: 'Email Address', key: 'email' },
                    { label: 'Phone Number', key: 'phone' },
                    { label: 'Department', key: 'department' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="text-xs font-medium text-slate-400 mb-1.5 block">{f.label}</label>
                      <input className="input" value={(profile as any)[f.key]} onChange={e => setProfile(p => ({...p, [f.key]: e.target.value}))} />
                    </div>
                  ))}
                  <div className="col-span-2">
                    <label className="text-xs font-medium text-slate-400 mb-1.5 block">Bio</label>
                    <textarea className="input resize-none" rows={2} value={profile.bio} onChange={e => setProfile(p => ({...p, bio: e.target.value}))} />
                  </div>
                </div>
              </div>
            </>}

            {/* Notifications */}
            {tab === 'notifications' && <>
              <div className="card p-6 space-y-2">
                <div className="mb-5"><h2 className="text-base font-semibold text-slate-100">Notification Preferences</h2><p className="text-sm text-slate-500 mt-1">Control which notifications you receive and how</p></div>
                {['Activity', 'Reports', 'Marketing'].map(cat => {
                  const items = notifItems.filter(n => n.category === cat);
                  return (
                    <div key={cat} className="mb-4">
                      <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold mb-3 px-1">{cat}</p>
                      <div className="space-y-1">
                        {items.map(n => (
                          <div key={n.key} className="flex items-center justify-between py-3 px-3 rounded-[10px] hover:bg-brand-bg transition-colors">
                            <div>
                              <p className="text-sm font-medium text-slate-200">{n.label}</p>
                              <p className="text-xs text-slate-500 mt-0.5">{n.desc}</p>
                            </div>
                            <Toggle checked={notifs[n.key as keyof typeof notifs]} onChange={() => setNotifs(p => ({...p, [n.key]: !p[n.key as keyof typeof notifs]}))} />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>}

            {/* Security */}
            {tab === 'security' && <>
              <div className="card p-6 space-y-5">
                <div><h2 className="text-base font-semibold text-slate-100">Change Password</h2><p className="text-sm text-slate-500 mt-1">Use a strong password that you don't use elsewhere</p></div>
                <div className="space-y-3 max-w-sm">
                  {['Current Password', 'New Password', 'Confirm New Password'].map(label => (
                    <div key={label}>
                      <label className="text-xs font-medium text-slate-400 mb-1.5 block">{label}</label>
                      <input type="password" className="input" placeholder="••••••••••" />
                    </div>
                  ))}
                </div>
                <div className="bg-brand-bg rounded-[10px] p-3 text-xs text-slate-500 space-y-1">
                  {['At least 8 characters', 'Contains uppercase and lowercase letters', 'Contains a number', 'Contains a special character'].map(r => (
                    <div key={r} className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-700" />{r}</div>
                  ))}
                </div>
                <button className="btn-primary text-sm flex items-center gap-1.5"><Lock size={13} />Update Password</button>
              </div>

              <div className="card p-6 space-y-4">
                <div><h2 className="text-base font-semibold text-slate-100">Two-Factor Authentication</h2><p className="text-sm text-slate-500 mt-1">Add an extra layer of security to your account</p></div>
                <div className="flex items-center justify-between p-4 bg-brand-bg rounded-[10px] border border-brand-border">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-blue-400/10 rounded-[8px] flex items-center justify-center"><Shield size={18} className="text-blue-400" /></div>
                    <div>
                      <p className="text-sm font-semibold text-slate-200">Authenticator App</p>
                      <p className="text-xs text-slate-500">Use Google Authenticator or Authy</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="badge bg-slate-700/50 text-slate-500 text-[11px]">Not enabled</span>
                    <Toggle checked={security.twoFactor} onChange={() => setSecurity(p => ({...p, twoFactor: !p.twoFactor}))} />
                  </div>
                </div>
                <div className="flex items-center justify-between py-3 px-3 rounded-[10px] hover:bg-brand-bg transition-colors">
                  <div>
                    <p className="text-sm font-medium text-slate-200">Login Notifications</p>
                    <p className="text-xs text-slate-500">Email me when a new login is detected</p>
                  </div>
                  <Toggle checked={security.loginNotif} onChange={() => setSecurity(p => ({...p, loginNotif: !p.loginNotif}))} />
                </div>
              </div>

              <div className="card p-6 space-y-4">
                <div><h2 className="text-base font-semibold text-slate-100">Active Sessions</h2><p className="text-sm text-slate-500 mt-1">Devices currently signed in to your account</p></div>
                {[
                  { device: 'MacBook Pro 16"', location: 'San Francisco, CA', time: 'Active now', current: true },
                  { device: 'iPhone 15 Pro', location: 'San Francisco, CA', time: '2 hours ago', current: false },
                  { device: 'Chrome on Windows', location: 'New York, NY', time: '3 days ago', current: false },
                ].map((s, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-brand-border last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-brand-card rounded-[8px] flex items-center justify-center"><Monitor size={15} className="text-slate-400" /></div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-slate-200">{s.device}</p>
                          {s.current && <span className="badge bg-green-400/10 text-green-400 text-[10px]">Current</span>}
                        </div>
                        <p className="text-xs text-slate-500">{s.location} · {s.time}</p>
                      </div>
                    </div>
                    {!s.current && <button className="text-xs text-red-400 hover:text-red-300 transition-colors">Revoke</button>}
                  </div>
                ))}
              </div>
            </>}

            {/* Appearance */}
            {tab === 'appearance' && <>
              <div className="card p-6 space-y-6">
                <div><h2 className="text-base font-semibold text-slate-100">Appearance</h2><p className="text-sm text-slate-500 mt-1">Customize the look and feel of your workspace</p></div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 mb-3">Theme Mode</p>
                  <div className="grid grid-cols-3 gap-3 max-w-sm">
                    {[{ value: 'dark', label: 'Dark', icon: Moon }, { value: 'light', label: 'Light', icon: Sun }, { value: 'system', label: 'System', icon: Monitor }].map(t => {
                      const Icon = t.icon;
                      return (
                        <button key={t.value} onClick={() => setTheme(t.value)} className={cn('flex flex-col items-center gap-2 p-4 rounded-[10px] border transition-all', theme === t.value ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' : 'border-brand-border text-slate-500 hover:border-slate-600 hover:text-slate-300')}>
                          <Icon size={20} /><span className="text-xs font-semibold">{t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 mb-3">Accent Color</p>
                  <div className="flex items-center gap-3 flex-wrap">
                    {['#F59E0B','#3B82F6','#22C55E','#8B5CF6','#EC4899','#06B6D4','#F97316','#EF4444'].map(c => (
                      <button key={c} onClick={() => setAccent(c)} className="w-8 h-8 rounded-full transition-all hover:scale-110 flex items-center justify-center" style={{ backgroundColor: c, boxShadow: accent === c ? `0 0 0 3px #0B1120, 0 0 0 5px ${c}` : 'none' }}>
                        {accent === c && <Check size={14} className="text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 mb-3">Display Density</p>
                  <div className="flex gap-3">
                    {['Comfortable', 'Compact', 'Spacious'].map(d => (
                      <button key={d} className={cn('px-4 py-2 rounded-[8px] text-sm border transition-colors', d === 'Comfortable' ? 'border-brand-primary text-brand-primary bg-brand-primary/10' : 'border-brand-border text-slate-500 hover:border-slate-600')}>{d}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 mb-3">Sidebar</p>
                  <div className="flex gap-3">
                    {['Expanded by default', 'Collapsed by default'].map(d => (
                      <button key={d} className={cn('px-4 py-2 rounded-[8px] text-sm border transition-colors', d === 'Expanded by default' ? 'border-brand-primary text-brand-primary bg-brand-primary/10' : 'border-brand-border text-slate-500 hover:border-slate-600')}>{d}</button>
                    ))}
                  </div>
                </div>
              </div>
            </>}

            {/* API */}
            {tab === 'api' && <>
              <div className="card p-6 space-y-5">
                <div><h2 className="text-base font-semibold text-slate-100">API Keys</h2><p className="text-sm text-slate-500 mt-1">Manage API access for your integrations</p></div>
                <div className="bg-brand-bg border border-brand-border rounded-[12px] p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-200">Live API Key</p>
                      <p className="text-xs text-slate-500 mt-0.5">Created Dec 1, 2024 · Last used 2 hours ago</p>
                    </div>
                    <span className="badge bg-green-400/10 text-green-400 border border-green-400/20">Active</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-brand-surface text-xs text-slate-400 font-mono px-3 py-2.5 rounded-[8px] truncate border border-brand-border">
                      {showApiKey ? apiKey : `${apiKey.slice(0, 14)}${'•'.repeat(32)}`}
                    </code>
                    <button onClick={() => setShowApiKey(!showApiKey)} className="btn-ghost p-2.5 rounded-[8px]">{showApiKey ? <EyeOff size={14} /> : <Eye size={14} />}</button>
                    <button onClick={handleCopyKey} className="btn-ghost p-2.5 rounded-[8px]">{showCopied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}</button>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button className="btn-secondary flex items-center gap-1.5 text-sm"><RefreshCw size={13} />Regenerate Key</button>
                  <button className="btn-secondary flex items-center gap-1.5 text-sm"><Plus size={13} />Create New Key</button>
                </div>
              </div>

              <div className="card p-6 space-y-4">
                <div><h2 className="text-base font-semibold text-slate-100">Integrations</h2><p className="text-sm text-slate-500 mt-1">Connect Pulse CRM with your existing tools</p></div>
                <div className="space-y-3">
                  {integrations.map(int => (
                    <div key={int.name} className="flex items-center justify-between p-4 bg-brand-bg rounded-[12px] border border-brand-border hover:border-slate-600 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-card rounded-[10px] flex items-center justify-center text-lg border border-brand-border">{int.icon}</div>
                        <div>
                          <p className="text-sm font-semibold text-slate-200">{int.name}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{int.desc}</p>
                        </div>
                      </div>
                      <button className={cn('text-xs font-semibold px-4 py-2 rounded-[8px] border transition-all', int.connected ? 'border-green-500/20 bg-green-500/10 text-green-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20' : 'border-brand-border text-slate-400 hover:border-brand-primary hover:text-brand-primary')}
                        onClick={() => addToast({ type: int.connected ? 'info' : 'success', title: int.connected ? `Disconnecting ${int.name}` : `Connecting ${int.name}`, message: int.connected ? 'Integration disconnected' : 'Redirecting to authorization…' })}>
                        {int.connected ? 'Connected ✓' : 'Connect'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6 space-y-4">
                <div><h2 className="text-base font-semibold text-slate-100">Webhooks</h2><p className="text-sm text-slate-500 mt-1">Send real-time event data to your endpoints</p></div>
                <div className="text-center py-8 border-2 border-dashed border-brand-border rounded-[12px]">
                  <Zap size={28} className="text-slate-700 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-500">No webhooks configured</p>
                  <p className="text-xs text-slate-600 mt-1 mb-3">Receive events like lead_created, deal_closed, etc.</p>
                  <button className="btn-secondary text-xs py-1.5 flex items-center gap-1.5 mx-auto"><Plus size={12} />Add Webhook</button>
                </div>
              </div>
            </>}

          </div>
        </div>
      </div>
    </div>
  );
}
