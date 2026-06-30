import type { Lead, User, Activity, Task, Notification, DashboardStats } from '../types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Alex Morgan', email: 'alex@pulsecrm.io', role: 'admin', department: 'Sales', isActive: true, createdAt: '2024-01-15', lastActive: '2024-12-20', leadsCount: 45, convertedCount: 18, phone: '+1 555-0101' },
  { id: 'u2', name: 'Sarah Chen', email: 'sarah@pulsecrm.io', role: 'manager', department: 'Sales', isActive: true, createdAt: '2024-02-10', lastActive: '2024-12-20', leadsCount: 38, convertedCount: 14, phone: '+1 555-0102' },
  { id: 'u3', name: 'Jordan Lee', email: 'jordan@pulsecrm.io', role: 'executive', department: 'Sales', isActive: true, createdAt: '2024-03-05', lastActive: '2024-12-19', leadsCount: 52, convertedCount: 21, phone: '+1 555-0103' },
  { id: 'u4', name: 'Priya Sharma', email: 'priya@pulsecrm.io', role: 'executive', department: 'Sales', isActive: true, createdAt: '2024-03-20', lastActive: '2024-12-18', leadsCount: 29, convertedCount: 11, phone: '+1 555-0104' },
  { id: 'u5', name: 'Marcus Webb', email: 'marcus@pulsecrm.io', role: 'executive', department: 'Sales', isActive: false, createdAt: '2024-04-01', lastActive: '2024-11-30', leadsCount: 17, convertedCount: 5, phone: '+1 555-0105' },
];

export const mockLeads: Lead[] = [
  { id: 'l1', name: 'James Whitfield', company: 'Nexus Technologies', email: 'james@nexustech.com', phone: '+1 555-1001', industry: 'Technology', source: 'website', status: 'qualified', priority: 'high', assignedTo: 'u3', assignedToName: 'Jordan Lee', value: 85000, createdAt: '2024-12-01', updatedAt: '2024-12-18', nextFollowUp: '2024-12-22', tags: ['enterprise', 'saas'], country: 'USA', website: 'nexustech.com', notes: 'Very interested in the enterprise tier. Needs custom API integrations with their existing ERP system.', score: 82 },
  { id: 'l2', name: 'Elena Vasquez', company: 'Global Retail Co', email: 'elena@globalretail.com', phone: '+1 555-1002', industry: 'Retail', source: 'linkedin', status: 'proposal', priority: 'urgent', assignedTo: 'u2', assignedToName: 'Sarah Chen', value: 120000, createdAt: '2024-11-28', updatedAt: '2024-12-19', nextFollowUp: '2024-12-21', tags: ['high-value', 'retail'], country: 'USA', notes: 'Contract review in progress. Decision maker is CFO Mark Williams.', score: 91 },
  { id: 'l3', name: 'Raj Patel', company: 'InnovateSoft', email: 'raj@innovatesoft.in', phone: '+91 98765-43210', industry: 'Technology', source: 'referral', status: 'contacted', priority: 'medium', assignedTo: 'u4', assignedToName: 'Priya Sharma', value: 45000, createdAt: '2024-12-05', updatedAt: '2024-12-15', nextFollowUp: '2024-12-23', tags: ['startup', 'india'], country: 'India', score: 67 },
  { id: 'l4', name: 'Michelle Torres', company: 'HealthFirst Corp', email: 'michelle@healthfirst.com', phone: '+1 555-1004', industry: 'Healthcare', source: 'cold-call', status: 'new', priority: 'medium', assignedTo: 'u3', assignedToName: 'Jordan Lee', value: 67000, createdAt: '2024-12-10', updatedAt: '2024-12-10', tags: ['healthcare', 'compliance'], country: 'USA', score: 45 },
  { id: 'l5', name: 'David Kim', company: 'FinTech Partners', email: 'david@fintechpartners.com', phone: '+82 10-1234-5678', industry: 'Finance', source: 'partner', status: 'negotiation', priority: 'urgent', assignedTo: 'u1', assignedToName: 'Alex Morgan', value: 250000, createdAt: '2024-11-15', updatedAt: '2024-12-20', nextFollowUp: '2024-12-22', tags: ['enterprise', 'fintech', 'priority'], country: 'South Korea', notes: 'Legal review in progress. Expect sign-off by Dec 28.', score: 94 },
  { id: 'l6', name: 'Amara Okafor', company: 'EduLearn Ltd', email: 'amara@edulearn.co.uk', phone: '+44 20-7946-0001', industry: 'Education', source: 'email', status: 'converted', priority: 'low', assignedTo: 'u2', assignedToName: 'Sarah Chen', value: 32000, createdAt: '2024-11-01', updatedAt: '2024-12-05', tags: ['education', 'uk'], country: 'United Kingdom', score: 100 },
  { id: 'l7', name: 'Carlos Mendez', company: 'Logistics Pro', email: 'carlos@logpro.mx', phone: '+52 55-1234-5678', industry: 'Logistics', source: 'trade-show', status: 'lost', priority: 'low', assignedTo: 'u3', assignedToName: 'Jordan Lee', value: 18000, createdAt: '2024-10-20', updatedAt: '2024-11-30', tags: ['logistics'], country: 'Mexico', score: 20 },
  { id: 'l8', name: 'Fatima Al-Hassan', company: 'GreenEnergy MENA', email: 'fatima@greenenergy.ae', phone: '+971 50-123-4567', industry: 'Energy', source: 'inbound', status: 'qualified', priority: 'high', assignedTo: 'u1', assignedToName: 'Alex Morgan', value: 180000, createdAt: '2024-12-08', updatedAt: '2024-12-18', nextFollowUp: '2024-12-24', tags: ['energy', 'mena', 'green'], country: 'UAE', score: 78 },
  { id: 'l9', name: 'Sophie Laurent', company: 'Fashion House Paris', email: 'sophie@fashionparis.fr', phone: '+33 1-23-45-67-89', industry: 'Retail', source: 'referral', status: 'contacted', priority: 'medium', assignedTo: 'u4', assignedToName: 'Priya Sharma', value: 54000, createdAt: '2024-12-12', updatedAt: '2024-12-17', tags: ['retail', 'fashion', 'europe'], country: 'France', score: 58 },
  { id: 'l10', name: 'Kenji Tanaka', company: 'AutoMotive JP', email: 'kenji@automotivejp.com', phone: '+81 3-1234-5678', industry: 'Automotive', source: 'website', status: 'new', priority: 'high', assignedTo: 'u2', assignedToName: 'Sarah Chen', value: 95000, createdAt: '2024-12-15', updatedAt: '2024-12-15', tags: ['automotive', 'japan'], country: 'Japan', score: 52 },
  { id: 'l11', name: 'Isabella Rossi', company: 'MedTech Italia', email: 'isabella@medtech.it', phone: '+39 02-1234-5678', industry: 'Healthcare', source: 'linkedin', status: 'proposal', priority: 'high', assignedTo: 'u1', assignedToName: 'Alex Morgan', value: 135000, createdAt: '2024-11-20', updatedAt: '2024-12-16', nextFollowUp: '2024-12-25', tags: ['medtech', 'europe'], country: 'Italy', score: 85 },
  { id: 'l12', name: 'Omar Farouk', company: 'TeleCom Egypt', email: 'omar@telecomeg.com', phone: '+20 2-1234-5678', industry: 'Telecommunications', source: 'cold-call', status: 'qualified', priority: 'medium', assignedTo: 'u3', assignedToName: 'Jordan Lee', value: 72000, createdAt: '2024-12-03', updatedAt: '2024-12-14', tags: ['telecom', 'africa'], country: 'Egypt', score: 71 },
  { id: 'l13', name: 'Anika Müller', company: 'Bavarian Industrial', email: 'anika@bavarian.de', phone: '+49 89-1234-5678', industry: 'Manufacturing', source: 'trade-show', status: 'new', priority: 'medium', assignedTo: 'u4', assignedToName: 'Priya Sharma', value: 62000, createdAt: '2024-12-18', updatedAt: '2024-12-18', tags: ['manufacturing', 'germany'], country: 'Germany', score: 38 },
  { id: 'l14', name: 'Liam O\'Brien', company: 'Dublin SaaS Co', email: 'liam@dublinsaas.ie', phone: '+353 1-234-5678', industry: 'Technology', source: 'website', status: 'contacted', priority: 'medium', assignedTo: 'u2', assignedToName: 'Sarah Chen', value: 41000, createdAt: '2024-12-13', updatedAt: '2024-12-17', tags: ['saas', 'ireland'], country: 'Ireland', score: 62 },
  { id: 'l15', name: 'Yuki Nakamura', company: 'Tokyo Fintech', email: 'yuki@tokyofintech.jp', phone: '+81 3-9876-5432', industry: 'Finance', source: 'partner', status: 'qualified', priority: 'high', assignedTo: 'u1', assignedToName: 'Alex Morgan', value: 88000, createdAt: '2024-12-07', updatedAt: '2024-12-19', nextFollowUp: '2024-12-26', tags: ['fintech', 'japan'], country: 'Japan', score: 76 },
];

export const mockActivities: Activity[] = [
  { id: 'a1', leadId: 'l1', leadName: 'James Whitfield', type: 'call', title: 'Discovery Call', description: 'Conducted a 45-minute discovery call. Client very interested in enterprise plan. Needs custom API integrations with their SAP ERP. Follow-up scheduled for December 22.', createdBy: 'u3', createdByName: 'Jordan Lee', createdAt: '2024-12-18T14:30:00Z' },
  { id: 'a2', leadId: 'l2', leadName: 'Elena Vasquez', type: 'email', title: 'Proposal Sent', description: 'Sent detailed proposal document with pricing tiers and 6-month implementation timeline. Waiting for CFO approval.', createdBy: 'u2', createdByName: 'Sarah Chen', createdAt: '2024-12-19T10:15:00Z' },
  { id: 'a3', leadId: 'l5', leadName: 'David Kim', type: 'meeting', title: 'Executive Presentation', description: 'Presented to C-suite team at FinTech Partners HQ. Very positive reception. Legal review in progress with their counsel.', createdBy: 'u1', createdByName: 'Alex Morgan', createdAt: '2024-12-17T16:00:00Z' },
  { id: 'a4', leadId: 'l8', leadName: 'Fatima Al-Hassan', type: 'note', title: 'Internal Note', description: 'Client mentioned budget approval pending board meeting on Dec 28. Key stakeholder is COO Ahmed Khalil. Follow up after board meeting.', createdBy: 'u1', createdByName: 'Alex Morgan', createdAt: '2024-12-18T09:00:00Z' },
  { id: 'a5', leadId: 'l6', leadName: 'Amara Okafor', type: 'status_change', title: 'Lead Converted', description: 'Successfully closed deal. Contract signed for £26,000 annual subscription. Onboarding scheduled for Jan 8.', createdBy: 'u2', createdByName: 'Sarah Chen', createdAt: '2024-12-05T11:30:00Z' },
  { id: 'a6', leadId: 'l3', leadName: 'Raj Patel', type: 'follow_up', title: 'Follow-up Scheduled', description: 'Scheduled follow-up call for Dec 23 to discuss technical requirements and integration scope.', createdBy: 'u4', createdByName: 'Priya Sharma', createdAt: '2024-12-15T13:00:00Z' },
  { id: 'a7', leadId: 'l11', leadName: 'Isabella Rossi', type: 'email', title: 'Compliance Docs Sent', description: 'Sent GDPR and HIPAA compliance documentation package as requested during last call.', createdBy: 'u1', createdByName: 'Alex Morgan', createdAt: '2024-12-16T15:45:00Z' },
  { id: 'a8', leadId: 'l12', leadName: 'Omar Farouk', type: 'call', title: 'Qualification Call', description: 'Completed qualification call. Budget confirmed at $72K. Decision timeline is end of Q1 2025. Strong fit for mid-tier plan.', createdBy: 'u3', createdByName: 'Jordan Lee', createdAt: '2024-12-14T11:00:00Z' },
  { id: 'a9', leadId: 'l15', leadName: 'Yuki Nakamura', type: 'meeting', title: 'Technical Deep Dive', description: 'Technical workshop with their engineering team. API integration requirements documented. No blockers identified.', createdBy: 'u1', createdByName: 'Alex Morgan', createdAt: '2024-12-19T09:30:00Z' },
  { id: 'a10', leadId: 'l4', leadName: 'Michelle Torres', type: 'note', title: 'Initial Research', description: 'HealthFirst Corp runs 24 clinics across 3 states. HIPAA compliance is top priority. Referred by Dr. James Patterson at Midwest Health.', createdBy: 'u3', createdByName: 'Jordan Lee', createdAt: '2024-12-10T16:00:00Z' },
];

export const mockTasks: Task[] = [
  { id: 't1', leadId: 'l2', leadName: 'Elena Vasquez', title: 'Send final contract draft', description: 'Prepare and send the finalized contract draft for CFO review', status: 'pending', priority: 'urgent', assignedTo: 'u2', assignedToName: 'Sarah Chen', dueDate: '2024-12-21', createdAt: '2024-12-19' },
  { id: 't2', leadId: 'l5', leadName: 'David Kim', title: 'Legal review follow-up', description: 'Check status of legal review with their counsel team', status: 'in-progress', priority: 'high', assignedTo: 'u1', assignedToName: 'Alex Morgan', dueDate: '2024-12-22', createdAt: '2024-12-17' },
  { id: 't3', leadId: 'l1', leadName: 'James Whitfield', title: 'Prepare custom API demo', description: 'Set up custom API demo environment showing SAP ERP integration for Nexus Tech', status: 'pending', priority: 'high', assignedTo: 'u3', assignedToName: 'Jordan Lee', dueDate: '2024-12-23', createdAt: '2024-12-18' },
  { id: 't4', title: 'Q4 Pipeline Review', description: 'Review all active leads and update revenue forecasts for Q4 close', status: 'pending', priority: 'medium', assignedTo: 'u1', assignedToName: 'Alex Morgan', dueDate: '2024-12-22', createdAt: '2024-12-15' },
  { id: 't5', leadId: 'l11', leadName: 'Isabella Rossi', title: 'Send compliance documentation', description: 'Prepare GDPR and healthcare compliance documentation package', status: 'completed', priority: 'high', assignedTo: 'u1', assignedToName: 'Alex Morgan', dueDate: '2024-12-20', createdAt: '2024-12-16', completedAt: '2024-12-20' },
  { id: 't6', leadId: 'l8', leadName: 'Fatima Al-Hassan', title: 'Post board meeting follow-up', description: 'Follow up after GreenEnergy board meeting on Dec 28', status: 'pending', priority: 'high', assignedTo: 'u1', assignedToName: 'Alex Morgan', dueDate: '2024-12-29', createdAt: '2024-12-18' },
  { id: 't7', leadId: 'l15', leadName: 'Yuki Nakamura', title: 'Prepare integration spec', description: 'Document API integration specifications from the technical workshop', status: 'in-progress', priority: 'medium', assignedTo: 'u1', assignedToName: 'Alex Morgan', dueDate: '2024-12-24', createdAt: '2024-12-19' },
  { id: 't8', title: 'Update CRM pipeline data', description: 'Ensure all deals are accurately reflected with latest values and close dates', status: 'pending', priority: 'low', assignedTo: 'u2', assignedToName: 'Sarah Chen', dueDate: '2024-12-27', createdAt: '2024-12-18' },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', type: 'lead_assigned', title: 'New Lead Assigned', message: 'Kenji Tanaka from AutoMotive JP has been assigned to you', isRead: false, createdAt: '2024-12-20T09:30:00Z' },
  { id: 'n2', type: 'follow_up_due', title: 'Follow-up Due Today', message: 'Elena Vasquez — proposal follow-up is scheduled for today at 2PM', isRead: false, createdAt: '2024-12-20T08:00:00Z' },
  { id: 'n3', type: 'lead_converted', title: 'Deal Closed! 🎉', message: 'Amara Okafor converted — £32,000 annual deal closed by Sarah Chen', isRead: false, createdAt: '2024-12-19T15:00:00Z' },
  { id: 'n4', type: 'task_due', title: 'Task Due Tomorrow', message: '"Send final contract draft" for Elena Vasquez is due Dec 21', isRead: true, createdAt: '2024-12-19T10:00:00Z' },
  { id: 'n5', type: 'mention', title: 'You were mentioned', message: 'Alex Morgan mentioned you in a note on David Kim\'s lead', isRead: true, createdAt: '2024-12-18T16:30:00Z' },
  { id: 'n6', type: 'follow_up_due', title: 'Follow-up Overdue', message: 'Raj Patel follow-up was due Dec 19 — please reschedule', isRead: false, createdAt: '2024-12-20T07:00:00Z' },
  { id: 'n7', type: 'system', title: 'System Update', message: 'New feature: Bulk lead import now supports 5,000+ records with field mapping', isRead: true, createdAt: '2024-12-17T12:00:00Z' },
];

export const mockStats: DashboardStats = {
  totalLeads: 248,
  newLeads: 34,
  contacted: 67,
  qualified: 52,
  proposalSent: 38,
  converted: 41,
  lost: 16,
  totalRevenue: 2847500,
  conversionRate: 16.5,
  avgDealSize: 69451,
  leadsThisMonth: 47,
  revenueThisMonth: 384000,
};

export const monthlyData = [
  { month: 'Jan', leads: 32, revenue: 185000, converted: 5 },
  { month: 'Feb', leads: 28, revenue: 210000, converted: 6 },
  { month: 'Mar', leads: 41, revenue: 195000, converted: 7 },
  { month: 'Apr', leads: 35, revenue: 248000, converted: 8 },
  { month: 'May', leads: 52, revenue: 302000, converted: 9 },
  { month: 'Jun', leads: 47, revenue: 285000, converted: 8 },
  { month: 'Jul', leads: 38, revenue: 264000, converted: 7 },
  { month: 'Aug', leads: 55, revenue: 318000, converted: 10 },
  { month: 'Sep', leads: 49, revenue: 295000, converted: 9 },
  { month: 'Oct', leads: 61, revenue: 341000, converted: 11 },
  { month: 'Nov', leads: 58, revenue: 377000, converted: 12 },
  { month: 'Dec', leads: 47, revenue: 384000, converted: 9 },
];

export const sourceData = [
  { name: 'Website', value: 31, color: '#F59E0B' },
  { name: 'LinkedIn', value: 24, color: '#3B82F6' },
  { name: 'Referral', value: 19, color: '#22C55E' },
  { name: 'Cold Call', value: 12, color: '#8B5CF6' },
  { name: 'Partner', value: 8, color: '#EC4899' },
  { name: 'Other', value: 6, color: '#64748B' },
];

export const pipelineData = [
  { stage: 'New', count: 34, value: 1820000 },
  { stage: 'Contacted', count: 67, value: 3240000 },
  { stage: 'Qualified', count: 52, value: 4180000 },
  { stage: 'Proposal', count: 38, value: 5120000 },
  { stage: 'Negotiation', count: 17, value: 3890000 },
  { stage: 'Converted', count: 41, value: 2847500 },
];

export const weeklyPerformance = [
  { day: 'Mon', calls: 8, emails: 14, meetings: 2 },
  { day: 'Tue', calls: 12, emails: 19, meetings: 3 },
  { day: 'Wed', calls: 6, emails: 11, meetings: 4 },
  { day: 'Thu', calls: 15, emails: 22, meetings: 2 },
  { day: 'Fri', calls: 10, emails: 16, meetings: 3 },
  { day: 'Sat', calls: 2, emails: 4, meetings: 0 },
  { day: 'Sun', calls: 0, emails: 1, meetings: 0 },
];
