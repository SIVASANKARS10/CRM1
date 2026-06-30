export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'converted' | 'lost';
export type LeadPriority = 'low' | 'medium' | 'high' | 'urgent';
export type LeadSource = 'website' | 'referral' | 'cold-call' | 'email' | 'linkedin' | 'trade-show' | 'partner' | 'inbound';
export type UserRole = 'admin' | 'manager' | 'executive';
export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department: string;
  phone?: string;
  isActive: boolean;
  createdAt: string;
  lastActive: string;
  leadsCount: number;
  convertedCount: number;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  source: LeadSource;
  status: LeadStatus;
  priority: LeadPriority;
  assignedTo: string;
  assignedToName: string;
  value: number;
  createdAt: string;
  updatedAt: string;
  nextFollowUp?: string;
  tags: string[];
  country: string;
  website?: string;
  notes?: string;
  score: number;
}

export interface Activity {
  id: string;
  leadId: string;
  leadName: string;
  type: 'call' | 'email' | 'meeting' | 'note' | 'status_change' | 'task' | 'follow_up';
  title: string;
  description: string;
  createdBy: string;
  createdByName: string;
  createdAt: string;
}

export interface Task {
  id: string;
  leadId?: string;
  leadName?: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: LeadPriority;
  assignedTo: string;
  assignedToName: string;
  dueDate: string;
  createdAt: string;
  completedAt?: string;
}

export interface Notification {
  id: string;
  type: 'lead_assigned' | 'follow_up_due' | 'task_due' | 'lead_converted' | 'mention' | 'system';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface DashboardStats {
  totalLeads: number;
  newLeads: number;
  contacted: number;
  qualified: number;
  proposalSent: number;
  converted: number;
  lost: number;
  totalRevenue: number;
  conversionRate: number;
  avgDealSize: number;
  leadsThisMonth: number;
  revenueThisMonth: number;
}
