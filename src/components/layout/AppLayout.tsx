import React from 'react';
import { Sidebar } from './Sidebar';
import { ToastContainer } from '../ui/Toast';
import { useApp } from '../../contexts/AppContext';
import { cn } from '../../lib/utils';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { sidebarCollapsed } = useApp();

  return (
    <div className="min-h-screen bg-brand-bg">
      <Sidebar />
      <main className={cn('transition-all duration-300', sidebarCollapsed ? 'ml-16' : 'ml-60')}>
        {children}
      </main>
      <ToastContainer />
    </div>
  );
}
