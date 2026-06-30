import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, Notification, Lead } from '../types';
import { mockUsers, mockNotifications, mockLeads } from '../data/mockData';
import { api, isAuthenticated } from '../lib/api';

interface AppContextType {
  currentUser: User;
  notifications: Notification[];
  leads: Lead[];
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  markNotificationRead: (id: string) => void;
  unreadCount: number;
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  updateLead: (id: string, data: Partial<Lead>) => void;
  addLead: (lead: Lead) => void;
  isBackendConnected: boolean;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentUser] = useState<User>(mockUsers[0]);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isBackendConnected, setIsBackendConnected] = useState(false);

  // Try to load live data from the API; silently fall back to mock data if unavailable
  useEffect(() => {
    if (!isAuthenticated()) return;
    (async () => {
      try {
        const data = await api.getLeads({ limit: '100' });
        if (data.leads) {
          const mapped: Lead[] = data.leads.map((l: any) => ({
            id: l._id,
            name: l.name,
            company: l.company,
            email: l.email,
            phone: l.phone || '',
            industry: l.industry || '',
            source: l.source,
            status: l.status,
            priority: l.priority,
            assignedTo: l.assignedTo?._id || l.assignedTo || '',
            assignedToName: l.assignedTo?.name || 'Unassigned',
            value: l.value,
            createdAt: l.createdAt,
            updatedAt: l.updatedAt,
            nextFollowUp: l.nextFollowUp,
            tags: l.tags || [],
            country: l.country || '',
            website: l.website,
            notes: l.notes,
            score: l.score,
          }));
          setLeads(mapped);
          setIsBackendConnected(true);
        }
      } catch {
        // Backend not reachable — keep using mock data silently
        setIsBackendConnected(false);
      }
    })();
  }, []);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  }, []);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateLead = useCallback(async (id: string, data: Partial<Lead>) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, ...data, updatedAt: new Date().toISOString() } : l));
    if (isAuthenticated()) {
      try { await api.updateLead(id, data); } catch { /* offline/demo mode — local state already updated */ }
    }
  }, []);

  const addLead = useCallback(async (lead: Lead) => {
    setLeads(prev => [lead, ...prev]);
    if (isAuthenticated()) {
      try { await api.createLead(lead as unknown as Record<string, unknown>); } catch { /* offline/demo mode — local state already updated */ }
    }
  }, []);

  return (
    <AppContext.Provider value={{
      currentUser, notifications, leads, sidebarCollapsed, setSidebarCollapsed,
      markNotificationRead, unreadCount, toasts, addToast, removeToast, updateLead, addLead, isBackendConnected
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
