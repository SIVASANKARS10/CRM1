import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Plus, Command, X, ChevronRight, Settings, LogOut, User } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Avatar } from '../ui/Avatar';
import { formatRelativeTime, cn } from '../../lib/utils';

interface TopBarProps {
  breadcrumbs?: { label: string; path?: string }[];
  title?: string;
  actions?: React.ReactNode;
}

const notifTypeConfig: Record<string, { label: string; color: string }> = {
  lead_assigned:  { label: 'Assigned',  color: 'bg-blue-400/10 text-blue-400' },
  follow_up_due:  { label: 'Follow-up', color: 'bg-amber-400/10 text-amber-400' },
  task_due:       { label: 'Task',      color: 'bg-orange-400/10 text-orange-400' },
  lead_converted: { label: 'Converted', color: 'bg-green-400/10 text-green-400' },
  mention:        { label: 'Mention',   color: 'bg-purple-400/10 text-purple-400' },
  system:         { label: 'System',    color: 'bg-slate-400/10 text-slate-400' },
};

export function TopBar({ breadcrumbs, title, actions }: TopBarProps) {
  const navigate = useNavigate();
  const { currentUser, notifications, unreadCount, markNotificationRead, sidebarCollapsed, isBackendConnected } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setShowSearch(true); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const markAllRead = () => {
    notifications.filter(n => !n.isRead).forEach(n => markNotificationRead(n.id));
  };

  const searchResults = searchQuery.length > 1 ? [
    { label: 'James Whitfield — Nexus Technologies', path: '/leads', type: 'Lead' },
    { label: 'David Kim — FinTech Partners', path: '/leads', type: 'Lead' },
    { label: 'Elena Vasquez — Global Retail', path: '/leads', type: 'Lead' },
    { label: 'Analytics Dashboard', path: '/analytics', type: 'Page' },
    { label: 'Calendar & Tasks', path: '/calendar', type: 'Page' },
  ].filter(r => r.label.toLowerCase().includes(searchQuery.toLowerCase())) : [];

  return (
    <>
      <header className={cn(
        'fixed top-0 right-0 h-16 bg-brand-surface/90 backdrop-blur-md border-b border-brand-border z-30 flex items-center px-5 gap-4 transition-all duration-300',
        sidebarCollapsed ? 'left-16' : 'left-60'
      )}>
        {/* Breadcrumb / Title */}
        <div className="flex-1 min-w-0">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              {breadcrumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight size={11} className="text-slate-700" />}
                  <span className={cn('transition-colors', i === breadcrumbs.length - 1 ? 'text-slate-300 font-semibold' : 'text-slate-600 hover:text-slate-400 cursor-pointer')}
                    onClick={() => crumb.path && navigate(crumb.path)}>
                    {crumb.label}
                  </span>
                </span>
              ))}
            </div>
          ) : title ? (
            <h1 className="text-sm font-bold text-slate-100">{title}</h1>
          ) : null}
        </div>

        {/* Data source indicator */}
        <span className={cn('hidden lg:flex items-center gap-1.5 text-[10px] font-semibold px-2 py-1 rounded-full flex-shrink-0',
          isBackendConnected ? 'bg-green-400/10 text-green-400' : 'bg-amber-400/10 text-amber-400')}>
          <span className={cn('w-1.5 h-1.5 rounded-full', isBackendConnected ? 'bg-green-400' : 'bg-amber-400')} />
          {isBackendConnected ? 'Live Data' : 'Demo Mode'}
        </span>

        {/* Global Search Trigger */}
        <button
          onClick={() => setShowSearch(true)}
          className="hidden md:flex items-center gap-2 bg-brand-card border border-brand-border rounded-[8px] px-3 py-2 text-sm text-slate-600 hover:text-slate-400 hover:border-slate-600 transition-all w-52"
        >
          <Search size={13} />
          <span className="flex-1 text-left text-xs">Search…</span>
          <div className="flex items-center gap-0.5 text-[9px] bg-brand-border rounded px-1.5 py-0.5 font-mono text-slate-600">
            <Command size={9} />K
          </div>
        </button>

        {/* Actions slot */}
        {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}

        {/* Notifications */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => { setShowNotifs(!showNotifs); setShowUserMenu(false); }}
            className={cn('relative p-2 rounded-[8px] transition-colors', showNotifs ? 'bg-brand-card text-slate-200' : 'text-slate-500 hover:text-slate-200 hover:bg-brand-card')}
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[14px] h-3.5 bg-brand-primary text-brand-bg text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
              <div className="absolute right-0 top-12 w-[360px] bg-brand-card border border-brand-border rounded-[14px] shadow-elevated z-50 overflow-hidden animate-slide-up">
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-brand-border">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-200">Notifications</h3>
                    {unreadCount > 0 && <span className="w-5 h-5 bg-brand-primary text-brand-bg text-[10px] font-bold rounded-full flex items-center justify-center">{unreadCount}</span>}
                  </div>
                  {unreadCount > 0 && (
                    <button onClick={markAllRead} className="text-xs text-brand-primary hover:underline transition-colors">Mark all read</button>
                  )}
                </div>
                <div className="max-h-[400px] overflow-y-auto divide-y divide-brand-border">
                  {notifications.length === 0 ? (
                    <div className="py-12 text-center">
                      <Bell size={28} className="text-slate-700 mx-auto mb-2" />
                      <p className="text-xs text-slate-600">You're all caught up!</p>
                    </div>
                  ) : notifications.map(n => {
                    const cfg = notifTypeConfig[n.type] || notifTypeConfig.system;
                    return (
                      <div
                        key={n.id}
                        className={cn('p-4 hover:bg-white/3 cursor-pointer transition-colors', !n.isRead && 'bg-brand-primary/3')}
                        onClick={() => { markNotificationRead(n.id); setShowNotifs(false); }}
                      >
                        <div className="flex items-start gap-3">
                          <span className={cn('text-[10px] px-1.5 py-0.5 rounded font-semibold whitespace-nowrap flex-shrink-0', cfg.color)}>{cfg.label}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-200 leading-snug">{n.title}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">{n.message}</p>
                            <p className="text-[10px] text-slate-700 mt-1">{formatRelativeTime(n.createdAt)}</p>
                          </div>
                          {!n.isRead && <span className="w-2 h-2 bg-brand-primary rounded-full flex-shrink-0 mt-1" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="px-4 py-2.5 border-t border-brand-border bg-brand-bg/30">
                  <button className="text-xs text-slate-500 hover:text-slate-300 transition-colors w-full text-center">View all notifications</button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* User Menu */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifs(false); }}
            className="flex items-center gap-2.5 pl-3 border-l border-brand-border cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Avatar name={currentUser.name} size="sm" />
            <div className="hidden lg:block text-left">
              <p className="text-xs font-bold text-slate-200 leading-none">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 capitalize mt-0.5">{currentUser.role}</p>
            </div>
          </button>

          {showUserMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
              <div className="absolute right-0 top-12 w-52 bg-brand-card border border-brand-border rounded-[12px] shadow-elevated z-50 overflow-hidden animate-slide-up">
                <div className="px-4 py-3 border-b border-brand-border">
                  <p className="text-xs font-bold text-slate-200">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{currentUser.email}</p>
                </div>
                <div className="py-1">
                  {[
                    { icon: User, label: 'My Profile', action: () => navigate('/settings') },
                    { icon: Settings, label: 'Settings', action: () => navigate('/settings') },
                  ].map(item => {
                    const Icon = item.icon;
                    return (
                      <button key={item.label} onClick={() => { item.action(); setShowUserMenu(false); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-colors">
                        <Icon size={14} />{item.label}
                      </button>
                    );
                  })}
                </div>
                <div className="border-t border-brand-border py-1">
                  <button onClick={() => { setShowUserMenu(false); navigate('/login'); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-400/5 transition-colors">
                    <LogOut size={14} />Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Search Overlay */}
      {showSearch && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => { setShowSearch(false); setSearchQuery(''); }} />
          <div className="relative w-full max-w-xl bg-brand-card border border-brand-border rounded-[16px] shadow-elevated overflow-hidden animate-slide-up">
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-brand-border">
              <Search size={16} className="text-slate-500 flex-shrink-0" />
              <input
                autoFocus
                className="flex-1 bg-transparent text-slate-200 placeholder:text-slate-600 outline-none text-sm"
                placeholder="Search leads, companies, contacts, pages…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              <button onClick={() => { setShowSearch(false); setSearchQuery(''); }} className="text-slate-600 hover:text-slate-300 transition-colors">
                <X size={15} />
              </button>
            </div>

            <div className="p-2 max-h-80 overflow-y-auto">
              {searchQuery.length < 2 ? (
                <>
                  <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold px-3 py-2">Quick Navigation</p>
                  {[
                    { label: 'Dashboard', path: '/dashboard', type: 'Page' },
                    { label: 'All Leads', path: '/leads', type: 'Page' },
                    { label: 'Analytics', path: '/analytics', type: 'Page' },
                    { label: 'Calendar & Tasks', path: '/calendar', type: 'Page' },
                    { label: 'Team Management', path: '/users', type: 'Page' },
                    { label: 'Settings', path: '/settings', type: 'Page' },
                  ].map(item => (
                    <button key={item.label} onClick={() => { navigate(item.path); setShowSearch(false); setSearchQuery(''); }} className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[8px] hover:bg-white/5 transition-colors group">
                      <span className="text-sm text-slate-300 group-hover:text-white">{item.label}</span>
                      <span className="text-[10px] text-slate-600 bg-brand-bg px-2 py-0.5 rounded font-medium">{item.type}</span>
                    </button>
                  ))}
                </>
              ) : searchResults.length > 0 ? (
                <>
                  <p className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold px-3 py-2">Results</p>
                  {searchResults.map(result => (
                    <button key={result.label} onClick={() => { navigate(result.path); setShowSearch(false); setSearchQuery(''); }} className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[8px] hover:bg-white/5 transition-colors group">
                      <span className="text-sm text-slate-300 group-hover:text-white">{result.label}</span>
                      <span className="text-[10px] text-slate-600 bg-brand-bg px-2 py-0.5 rounded font-medium">{result.type}</span>
                    </button>
                  ))}
                </>
              ) : (
                <div className="py-8 text-center">
                  <p className="text-sm text-slate-600">No results for "{searchQuery}"</p>
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-brand-border bg-brand-bg/30 flex items-center gap-4 text-[10px] text-slate-700">
              <span>↵ to select</span><span>↑↓ to navigate</span><span>esc to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
