import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { LeadStatus, LeadPriority, LeadSource } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(0)}K`;
  return `$${value.toLocaleString()}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}

export const statusConfig: Record<LeadStatus, { label: string; color: string; bg: string; dot: string }> = {
  new: { label: 'New', color: 'text-blue-400', bg: 'bg-blue-400/10', dot: 'bg-blue-400' },
  contacted: { label: 'Contacted', color: 'text-purple-400', bg: 'bg-purple-400/10', dot: 'bg-purple-400' },
  qualified: { label: 'Qualified', color: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' },
  proposal: { label: 'Proposal Sent', color: 'text-orange-400', bg: 'bg-orange-400/10', dot: 'bg-orange-400' },
  negotiation: { label: 'Negotiation', color: 'text-sky-400', bg: 'bg-sky-400/10', dot: 'bg-sky-400' },
  converted: { label: 'Converted', color: 'text-green-400', bg: 'bg-green-400/10', dot: 'bg-green-400' },
  lost: { label: 'Lost', color: 'text-red-400', bg: 'bg-red-400/10', dot: 'bg-red-400' },
};

export const priorityConfig: Record<LeadPriority, { label: string; color: string; bg: string }> = {
  low: { label: 'Low', color: 'text-slate-400', bg: 'bg-slate-400/10' },
  medium: { label: 'Medium', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  high: { label: 'High', color: 'text-amber-400', bg: 'bg-amber-400/10' },
  urgent: { label: 'Urgent', color: 'text-red-400', bg: 'bg-red-400/10' },
};

export const sourceConfig: Record<LeadSource, { label: string }> = {
  website: { label: 'Website' },
  referral: { label: 'Referral' },
  'cold-call': { label: 'Cold Call' },
  email: { label: 'Email Campaign' },
  linkedin: { label: 'LinkedIn' },
  'trade-show': { label: 'Trade Show' },
  partner: { label: 'Partner' },
  inbound: { label: 'Inbound' },
};

export function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function generateAvatarColor(name: string): string {
  const colors = ['#F59E0B', '#3B82F6', '#22C55E', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316', '#06B6D4'];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}
