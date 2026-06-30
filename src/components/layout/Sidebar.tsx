import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Target, BarChart3, Calendar, Settings,
  ChevronLeft, ChevronRight, Zap, UserCog, Bell,
  TrendingUp, Building2, Users2, HelpCircle, LogOut
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Avatar } from '../ui/Avatar';
import { formatCurrency, cn } from '../../lib/utils';
import { mockStats } from '../../data/mockData';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/leads',     icon: Target,          label: 'Leads',    badge: '248' },
  { path: '/analytics', icon: BarChart3,        label: 'Analytics' },
  { path: '/calendar',  icon: Calendar,         label: 'Calendar' },
  { path: '/users',     icon: UserCog,          label: 'Team' },
  { path: '/settings',  icon: Settings,         label: 'Settings' },
];

export function Sidebar() {
  const { sidebarCollapsed, setSidebarCollapsed, currentUser, unreadCount, leads } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <aside className={cn(
      'fixed left-0 top-0 h-full bg-brand-surface border-r border-brand-border z-40 flex flex-col transition-all duration-300 ease-in-out',
      sidebarCollapsed ? 'w-16' : 'w-60'
    )}>
      {/* Logo */}
      <div className={cn(
        'flex items-center h-16 border-b border-brand-border flex-shrink-0 px-4',
        sidebarCollapsed ? 'justify-center' : 'gap-3'
      )}>
        <button
          onClick={() => navigate('/')}
          className="w-8 h-8 bg-brand-primary rounded-[8px] flex items-center justify-center flex-shrink-0 hover:bg-amber-400 transition-colors shadow-glow"
        >
          <Zap size={16} className="text-brand-bg" fill="currentColor" />
        </button>
        {!sidebarCollapsed && (
          <div className="min-w-0 cursor-pointer" onClick={() => navigate('/')}>
            <span className="font-display font-bold text-white text-base tracking-wide">Pulse</span>
            <span className="font-display font-bold text-brand-primary text-base tracking-wide">CRM</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {!sidebarCollapsed && (
          <p className="text-[10px] font-bold text-slate-700 uppercase tracking-widest px-3 pb-2">Navigation</p>
        )}

        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          const Icon = item.icon;
          return (
            <div
              key={item.path}
              className="relative"
              onMouseEnter={() => setHoveredItem(item.path)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <NavLink
                to={item.path}
                className={cn(
                  isActive ? 'sidebar-item-active' : 'sidebar-item',
                  sidebarCollapsed ? 'justify-center px-2' : ''
                )}
              >
                <Icon size={17} className="flex-shrink-0" />
                {!sidebarCollapsed && (
                  <>
                    <span className="flex-1 text-sm">{item.label}</span>
                    {item.badge && (
                      <span className={cn('text-[10px] px-1.5 py-0.5 rounded-full font-bold', isActive ? 'bg-brand-primary/20 text-brand-primary' : 'bg-slate-700/60 text-slate-500')}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>

              {/* Tooltip */}
              {sidebarCollapsed && hoveredItem === item.path && (
                <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-brand-card border border-brand-border text-slate-200 text-xs px-3 py-1.5 rounded-[8px] whitespace-nowrap shadow-elevated pointer-events-none z-50 flex items-center gap-2">
                  <span>{item.label}</span>
                  {item.badge && <span className="bg-brand-primary/20 text-brand-primary px-1.5 py-0.5 rounded-full text-[10px] font-bold">{item.badge}</span>}
                </div>
              )}
            </div>
          );
        })}

        {/* Pipeline Summary — only when expanded */}
        {!sidebarCollapsed && (
          <div className="pt-5 pb-1">
            <p className="text-[10px] font-bold text-slate-700 uppercase tracking-widest px-3 pb-3">Pipeline Summary</p>
            <div className="mx-1 p-3 bg-brand-primary/5 rounded-[10px] border border-brand-primary/10 space-y-2.5">
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 bg-brand-primary/15 rounded-[5px] flex items-center justify-center flex-shrink-0">
                  <TrendingUp size={11} className="text-brand-primary" />
                </div>
                <span className="text-slate-500 flex-1 text-[11px]">Pipeline</span>
                <span className="font-bold text-slate-200 text-[11px]">$18.2M</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 bg-blue-400/15 rounded-[5px] flex items-center justify-center flex-shrink-0">
                  <Building2 size={11} className="text-blue-400" />
                </div>
                <span className="text-slate-500 flex-1 text-[11px]">Active Leads</span>
                <span className="font-bold text-slate-200 text-[11px]">{leads.length || 248}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 bg-green-400/15 rounded-[5px] flex items-center justify-center flex-shrink-0">
                  <Users2 size={11} className="text-green-400" />
                </div>
                <span className="text-slate-500 flex-1 text-[11px]">Win Rate</span>
                <span className="font-bold text-green-400 text-[11px]">16.5%</span>
              </div>
              <div className="h-px bg-brand-border/50" />
              <div className="flex items-center gap-2 text-xs">
                <div className="w-5 h-5 bg-brand-primary/15 rounded-[5px] flex items-center justify-center flex-shrink-0">
                  <BarChart3 size={11} className="text-brand-primary" />
                </div>
                <span className="text-slate-500 flex-1 text-[11px]">Revenue</span>
                <span className="font-bold text-brand-primary text-[11px]">{formatCurrency(mockStats.totalRevenue)}</span>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Help Link */}
      {!sidebarCollapsed && (
        <div className="px-3 py-2">
          <button className="sidebar-item w-full">
            <HelpCircle size={16} />
            <span className="text-sm">Help & Support</span>
          </button>
        </div>
      )}

      {/* User Profile */}
      <div className="border-t border-brand-border p-3 flex-shrink-0">
        {!sidebarCollapsed ? (
          <div className="flex items-center gap-2.5 p-2 rounded-[8px] hover:bg-white/5 transition-colors cursor-pointer group">
            <Avatar name={currentUser.name} size="sm" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-200 truncate group-hover:text-white">{currentUser.name}</p>
              <p className="text-[10px] text-slate-600 capitalize">{currentUser.role}</p>
            </div>
            <div className="relative flex-shrink-0">
              <Bell size={14} className="text-slate-600 hover:text-slate-300 transition-colors" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-brand-primary rounded-full flex items-center justify-center text-[8px] text-brand-bg font-bold">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="relative cursor-pointer">
              <Avatar name={currentUser.name} size="sm" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-brand-primary rounded-full flex items-center justify-center text-[8px] text-brand-bg font-bold">
                  {unreadCount}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="absolute -right-3 top-[72px] w-6 h-6 bg-brand-card border border-brand-border rounded-full flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-brand-border transition-all shadow-card z-10"
      >
        {sidebarCollapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}
