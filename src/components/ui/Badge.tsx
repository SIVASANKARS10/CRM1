import { cn, statusConfig, priorityConfig } from '../../lib/utils';
import type { LeadStatus, LeadPriority } from '../../types';

interface StatusBadgeProps {
  status: LeadStatus;
  className?: string;
}

interface PriorityBadgeProps {
  priority: LeadPriority;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const cfg = statusConfig[status];
  return (
    <span className={cn('badge', cfg.bg, cfg.color, className)}>
      <span className={cn('w-1.5 h-1.5 rounded-full', cfg.dot)} />
      {cfg.label}
    </span>
  );
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  const cfg = priorityConfig[priority];
  return (
    <span className={cn('badge', cfg.bg, cfg.color, className)}>
      {cfg.label}
    </span>
  );
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'danger' | 'warning' | 'info' | 'muted';
  className?: string;
}

const variantStyles = {
  default: 'bg-slate-700/50 text-slate-300',
  success: 'bg-green-500/10 text-green-400',
  danger: 'bg-red-500/10 text-red-400',
  warning: 'bg-amber-500/10 text-amber-400',
  info: 'bg-blue-500/10 text-blue-400',
  muted: 'bg-slate-700/30 text-slate-500',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span className={cn('badge', variantStyles[variant], className)}>
      {children}
    </span>
  );
}
