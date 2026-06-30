import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import User from './models/User.js';
import Lead from './models/Lead.js';
import Task from './models/Task.js';
import Activity from './models/Activity.js';
import Notification from './models/Notification.js';

dotenv.config();

async function seed() {
  await connectDB();
  console.log('🌱 Seeding database...');

  await Promise.all([
    User.deleteMany({}),
    Lead.deleteMany({}),
    Task.deleteMany({}),
    Activity.deleteMany({}),
    Notification.deleteMany({}),
  ]);

  const users = await User.create([
    { name: 'Alex Morgan', email: 'alex@pulsecrm.io', password: 'password123', role: 'admin', department: 'Sales', phone: '+1 555-0101' },
    { name: 'Sarah Chen', email: 'sarah@pulsecrm.io', password: 'password123', role: 'manager', department: 'Sales', phone: '+1 555-0102' },
    { name: 'Jordan Lee', email: 'jordan@pulsecrm.io', password: 'password123', role: 'executive', department: 'Sales', phone: '+1 555-0103' },
    { name: 'Priya Sharma', email: 'priya@pulsecrm.io', password: 'password123', role: 'executive', department: 'Sales', phone: '+1 555-0104' },
    { name: 'Marcus Webb', email: 'marcus@pulsecrm.io', password: 'password123', role: 'executive', department: 'Sales', isActive: false, phone: '+1 555-0105' },
  ]);
  console.log(`✅ Created ${users.length} users`);

  const [alex, sarah, jordan, priya] = users;

  const leadData = [
    { name: 'James Whitfield', company: 'Nexus Technologies', email: 'james@nexustech.com', phone: '+1 555-1001', industry: 'Technology', source: 'website', status: 'qualified', priority: 'high', assignedTo: jordan._id, value: 85000, country: 'USA', score: 82, tags: ['enterprise', 'saas'] },
    { name: 'Elena Vasquez', company: 'Global Retail Co', email: 'elena@globalretail.com', phone: '+1 555-1002', industry: 'Retail', source: 'linkedin', status: 'proposal', priority: 'urgent', assignedTo: sarah._id, value: 120000, country: 'USA', score: 91, tags: ['high-value'] },
    { name: 'Raj Patel', company: 'InnovateSoft', email: 'raj@innovatesoft.in', phone: '+91 98765-43210', industry: 'Technology', source: 'referral', status: 'contacted', priority: 'medium', assignedTo: priya._id, value: 45000, country: 'India', score: 67, tags: ['startup'] },
    { name: 'David Kim', company: 'FinTech Partners', email: 'david@fintechpartners.com', phone: '+82 10-1234-5678', industry: 'Finance', source: 'partner', status: 'negotiation', priority: 'urgent', assignedTo: alex._id, value: 250000, country: 'South Korea', score: 94, tags: ['enterprise', 'priority'] },
    { name: 'Amara Okafor', company: 'EduLearn Ltd', email: 'amara@edulearn.co.uk', phone: '+44 20-7946-0001', industry: 'Education', source: 'email', status: 'converted', priority: 'low', assignedTo: sarah._id, value: 32000, country: 'United Kingdom', score: 100, tags: ['education'] },
    { name: 'Fatima Al-Hassan', company: 'GreenEnergy MENA', email: 'fatima@greenenergy.ae', phone: '+971 50-123-4567', industry: 'Energy', source: 'inbound', status: 'qualified', priority: 'high', assignedTo: alex._id, value: 180000, country: 'UAE', score: 78, tags: ['energy'] },
  ];

  const leads = await Lead.create(leadData);
  console.log(`✅ Created ${leads.length} leads`);

  await Activity.create(
    leads.map((l) => ({
      lead: l._id,
      type: 'note',
      title: 'Lead Created',
      description: `${l.name} from ${l.company} added to the pipeline`,
      createdBy: alex._id,
    }))
  );
  console.log('✅ Created initial activities');

  await Task.create([
    { lead: leads[1]._id, title: 'Send final contract draft', status: 'pending', priority: 'urgent', assignedTo: sarah._id, dueDate: new Date(Date.now() + 2 * 86400000) },
    { lead: leads[3]._id, title: 'Legal review follow-up', status: 'in-progress', priority: 'high', assignedTo: alex._id, dueDate: new Date(Date.now() + 3 * 86400000) },
    { title: 'Q4 Pipeline Review', status: 'pending', priority: 'medium', assignedTo: alex._id, dueDate: new Date(Date.now() + 2 * 86400000) },
  ]);
  console.log('✅ Created tasks');

  await Notification.create([
    { user: alex._id, type: 'lead_assigned', title: 'New Lead Assigned', message: 'A new lead has been assigned to you' },
    { user: alex._id, type: 'follow_up_due', title: 'Follow-up Due Today', message: 'Elena Vasquez follow-up is scheduled for today' },
  ]);
  console.log('✅ Created notifications');

  console.log('\n🎉 Seed complete! Login with: alex@pulsecrm.io / password123\n');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
