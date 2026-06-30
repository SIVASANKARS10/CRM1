import { useNavigate } from 'react-router-dom';
import {
  Zap, TrendingUp, Users2, BarChart3, Shield, Layers, ChevronRight,
  CheckCircle2, Star, ArrowRight, Play, Globe, Target, Sparkles,
  Phone, Mail, Building2, Lock, Activity, Cpu, Database, Bell
} from 'lucide-react';
import { cn } from '../lib/utils';

const features = [
  { icon: Target, title: 'Intelligent Lead Scoring', desc: 'AI-powered scoring automatically ranks leads by conversion probability, so your team always focuses on the highest-value opportunities.', color: 'text-brand-primary', bg: 'bg-brand-primary/10', border: 'border-brand-primary/10' },
  { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Comprehensive dashboards with revenue forecasting, pipeline health metrics, and team performance insights updated in real time.', color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/10' },
  { icon: Users2, title: 'Team Collaboration', desc: 'Shared activity feeds, @mentions, internal notes, and lead assignment workflows keep your entire sales team aligned.', color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/10' },
  { icon: Shield, title: 'Enterprise Security', desc: 'SOC 2 Type II certified, GDPR compliant, SSO/SAML support, role-based access control, and complete audit trails.', color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/10' },
  { icon: Globe, title: 'Global Operations', desc: 'Multi-currency, multi-timezone support with localized workflows for teams operating across 150+ countries.', color: 'text-sky-400', bg: 'bg-sky-400/10', border: 'border-sky-400/10' },
  { icon: Layers, title: '200+ Integrations', desc: 'Native connectors for Slack, Gmail, HubSpot, Salesforce, Zapier, and your entire existing toolstack.', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/10' },
  { icon: Activity, title: 'Activity Timeline', desc: 'Every call, email, meeting, and note is automatically logged in a chronological timeline for full pipeline visibility.', color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/10' },
  { icon: Bell, title: 'Smart Notifications', desc: 'Context-aware alerts for follow-ups, deal changes, and team mentions — delivered via web, mobile, Slack, or email.', color: 'text-teal-400', bg: 'bg-teal-400/10', border: 'border-teal-400/10' },
  { icon: Database, title: 'Data Portability', desc: 'Import from any CRM in under 24 hours. Export everything anytime. Your data is always yours — no lock-in.', color: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400/10' },
];

const testimonials = [
  { name: 'Sarah Mitchell', role: 'VP of Sales', company: 'TechCorp Global', text: 'Pulse CRM transformed how our team sells. We\'ve seen a 40% increase in conversion rates within the first quarter. The AI scoring feature alone pays for the subscription.', rating: 5, avatar: 'SM' },
  { name: 'David Chen', role: 'CEO', company: 'GrowthMetrics Inc', text: 'The analytics capabilities are unmatched. We finally have real-time visibility into our entire $18M pipeline across 12 countries. The forecasting is eerily accurate.', rating: 5, avatar: 'DC' },
  { name: 'Priya Nair', role: 'Sales Director', company: 'Innovate Ltd', text: 'Switching from Salesforce to Pulse CRM was the best decision we made this year. Faster, cleaner, and half the price. Our team actually loves using it.', rating: 5, avatar: 'PN' },
  { name: 'Marcus Webb', role: 'Head of Revenue', company: 'ScaleUp SaaS', text: 'We evaluated 8 CRM platforms. Pulse CRM won on every dimension — UI, integrations, analytics, and support. Setup took less than a day.', rating: 5, avatar: 'MW' },
];

const pricingPlans = [
  {
    name: 'Starter', price: 29, desc: 'Perfect for small teams just getting started', popular: false, badge: null,
    features: ['Up to 5 users', '1,000 leads', 'Basic pipeline management', 'Email & CSV import', 'Standard analytics', 'Email support', 'Mobile app access'],
  },
  {
    name: 'Growth', price: 79, desc: 'For scaling sales teams that need more power', popular: true, badge: 'Most Popular',
    features: ['Up to 25 users', '10,000 leads', 'Advanced pipeline stages', 'AI lead scoring', 'Full analytics suite', 'Priority support', 'API access', 'Custom fields', 'Team collaboration'],
  },
  {
    name: 'Enterprise', price: 199, desc: 'For large organizations with complex needs', popular: false, badge: 'Best Value',
    features: ['Unlimited users', 'Unlimited leads', 'Custom pipeline workflows', 'Advanced AI features', 'Revenue forecasting', 'Dedicated CSM', 'SSO & SAML', 'Custom integrations', 'SLA guarantee', 'Audit logs & compliance'],
  },
];

const stats = [
  { value: '15,000+', label: 'Active Users', icon: Users2 },
  { value: '$2.1B', label: 'Revenue Tracked', icon: TrendingUp },
  { value: '98.9%', label: 'Uptime SLA', icon: Shield },
  { value: '4.9/5', label: 'Customer Rating', icon: Star },
];

const faqs = [
  { q: 'How long does onboarding take?', a: 'Most teams are fully onboarded within 2–4 hours. Our white-glove migration team can import your existing data from any CRM platform in under 24 hours, with full field mapping and history preserved.' },
  { q: 'Can I migrate from Salesforce or HubSpot?', a: 'Yes — we support direct one-click migration from Salesforce, HubSpot, Pipedrive, Zoho, and most major platforms. All contacts, activities, notes, and deal history come with you, fully intact.' },
  { q: 'Is there a free trial available?', a: 'Every plan includes a 14-day free trial with full feature access — no credit card required. You\'ll have a dedicated onboarding call within 24 hours of signing up.' },
  { q: 'What security certifications does Pulse CRM hold?', a: 'Pulse CRM is SOC 2 Type II certified, ISO 27001 certified, and fully GDPR compliant. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We undergo annual third-party penetration testing.' },
  { q: 'Do you offer volume discounts?', a: 'Yes. Teams of 50+ receive 20% off all plans. Enterprise contracts over 200 seats include custom pricing, dedicated infrastructure, and a guaranteed SLA. Contact our sales team for a custom quote.' },
  { q: 'Can I customize the pipeline stages?', a: 'Absolutely. You can create unlimited custom pipeline stages, custom fields, custom lead sources, and custom status workflows. The Growth and Enterprise plans also support multiple parallel pipelines.' },
];

const logos = ['Nexus Tech', 'FinTech Partners', 'Global Retail', 'MedTech Italia', 'GreenEnergy', 'TeleCom Egypt', 'EduLearn Ltd', 'AutoMotive JP'];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-brand-bg text-slate-200 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-xl border-b border-brand-border/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-brand-primary rounded-[8px] flex items-center justify-center shadow-glow">
              <Zap size={16} className="text-brand-bg" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-lg text-white">Pulse<span className="text-brand-primary">CRM</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Pricing', 'Security', 'Blog'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-400 hover:text-slate-200 transition-colors">{item}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/login')} className="btn-ghost text-sm">Sign in</button>
            <button onClick={() => navigate('/dashboard')} className="btn-primary text-sm flex items-center gap-1.5">
              Start Free Trial <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-primary/4 rounded-full blur-3xl" />
          <div className="absolute top-40 left-1/3 w-72 h-72 bg-blue-500/4 rounded-full blur-3xl" />
          <div className="absolute top-40 right-1/3 w-72 h-72 bg-purple-500/4 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#F59E0B 1px, transparent 1px), linear-gradient(90deg, #F59E0B 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-brand-primary/10 border border-brand-primary/20 rounded-full px-4 py-2 text-sm text-brand-primary mb-8 animate-fade-in">
            <Sparkles size={13} />
            <span>AI-powered lead scoring now available</span>
            <ChevronRight size={13} />
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] mb-6 animate-slide-up">
            The CRM that actually
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-amber-300 to-brand-primary">
              closes deals
            </span>
          </h1>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Pulse CRM is the enterprise lead management platform used by 15,000+ sales professionals worldwide to track leads, forecast revenue, and close deals faster.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button onClick={() => navigate('/dashboard')} className="btn-primary flex items-center gap-2 px-8 py-3.5 text-base rounded-[12px] shadow-glow w-full sm:w-auto justify-center">
              Start Free 14-Day Trial
              <ArrowRight size={16} />
            </button>
            <button onClick={() => navigate('/login')} className="btn-secondary flex items-center gap-2 px-8 py-3.5 text-base rounded-[12px] w-full sm:w-auto justify-center">
              <Play size={14} className="text-brand-primary" />
              View Live Demo
            </button>
          </div>

          <p className="text-xs text-slate-600">No credit card required · Setup in 5 minutes · Free migration from any CRM</p>
        </div>

        {/* Hero App Preview */}
        <div className="max-w-5xl mx-auto mt-16 relative">
          <div className="relative rounded-[20px] overflow-hidden border border-brand-border shadow-[0_32px_64px_rgba(0,0,0,0.5)] bg-brand-surface">
            {/* Window chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3 bg-brand-card border-b border-brand-border">
              <span className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="w-3 h-3 rounded-full bg-amber-500/50" />
              <span className="w-3 h-3 rounded-full bg-green-500/50" />
              <div className="flex-1 bg-brand-bg rounded-full h-5 mx-4 flex items-center justify-center">
                <span className="text-[10px] text-slate-600">app.pulsecrm.io/dashboard</span>
              </div>
            </div>
            {/* App content mockup */}
            <div className="p-5 bg-brand-bg">
              {/* KPI row */}
              <div className="grid grid-cols-6 gap-3 mb-4">
                {[
                  { l: 'Total Leads', v: '248', c: 'text-blue-400' },
                  { l: 'Converted', v: '41', c: 'text-green-400' },
                  { l: 'Revenue', v: '$2.85M', c: 'text-brand-primary' },
                  { l: 'Avg Deal', v: '$69.5K', c: 'text-sky-400' },
                  { l: 'Proposals', v: '38', c: 'text-purple-400' },
                  { l: 'Win Rate', v: '16.5%', c: 'text-amber-400' },
                ].map(k => (
                  <div key={k.l} className="bg-brand-card rounded-[10px] p-3 border border-brand-border">
                    <p className="text-[9px] text-slate-600 mb-1">{k.l}</p>
                    <p className={cn('text-base font-bold font-display', k.c)}>{k.v}</p>
                  </div>
                ))}
              </div>
              {/* Charts row */}
              <div className="grid grid-cols-3 gap-3">
                {/* Bar chart simulation */}
                <div className="col-span-2 bg-brand-card rounded-[10px] border border-brand-border p-4">
                  <p className="text-[10px] text-slate-500 mb-3 font-medium">Revenue Trend</p>
                  <div className="flex items-end gap-1.5 h-16">
                    {[35,55,45,70,60,85,75,95,82,100,90,95].map((h, i) => (
                      <div key={i} className="flex-1 rounded-t-sm transition-all" style={{ height: `${h}%`, backgroundColor: i >= 10 ? '#F59E0B' : `#F59E0B${Math.round(h * 0.6).toString(16).padStart(2,'0')}` }} />
                    ))}
                  </div>
                  <div className="flex justify-between mt-2">
                    {['J','F','M','A','M','J','J','A','S','O','N','D'].map(m => (
                      <span key={m} className="text-[8px] text-slate-700 flex-1 text-center">{m}</span>
                    ))}
                  </div>
                </div>
                {/* Donut chart simulation */}
                <div className="bg-brand-card rounded-[10px] border border-brand-border p-4 flex flex-col items-center justify-center">
                  <p className="text-[10px] text-slate-500 mb-3 font-medium self-start">Lead Sources</p>
                  <div className="relative w-16 h-16">
                    <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
                      <circle cx="32" cy="32" r="24" fill="none" stroke="#1E293B" strokeWidth="8" />
                      <circle cx="32" cy="32" r="24" fill="none" stroke="#F59E0B" strokeWidth="8" strokeDasharray={`${2*Math.PI*24*0.31} ${2*Math.PI*24}`} />
                      <circle cx="32" cy="32" r="24" fill="none" stroke="#3B82F6" strokeWidth="8" strokeDasharray={`${2*Math.PI*24*0.24} ${2*Math.PI*24}`} strokeDashoffset={`-${2*Math.PI*24*0.31}`} />
                      <circle cx="32" cy="32" r="24" fill="none" stroke="#22C55E" strokeWidth="8" strokeDasharray={`${2*Math.PI*24*0.19} ${2*Math.PI*24}`} strokeDashoffset={`-${2*Math.PI*24*0.55}`} />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center"><span className="text-[10px] font-bold text-slate-300">248</span></div>
                  </div>
                  <div className="space-y-1 mt-2 w-full">
                    {[{ c: '#F59E0B', l: 'Website', v: '31%' }, { c: '#3B82F6', l: 'LinkedIn', v: '24%' }, { c: '#22C55E', l: 'Referral', v: '19%' }].map(s => (
                      <div key={s.l} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: s.c }} />
                        <span className="text-[9px] text-slate-500 flex-1">{s.l}</span>
                        <span className="text-[9px] font-bold text-slate-300">{s.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-b from-transparent to-brand-bg pointer-events-none" style={{ top: '60%' }} />
        </div>
      </section>

      {/* Logo cloud */}
      <section className="py-12 border-y border-brand-border bg-brand-surface/40">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-center text-xs text-slate-600 uppercase tracking-widest font-semibold mb-6">Trusted by leading companies worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {logos.map(logo => (
              <span key={logo} className="text-slate-600 text-sm font-semibold hover:text-slate-400 transition-colors cursor-default">{logo}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="text-center">
                <div className="w-12 h-12 bg-brand-primary/10 rounded-[14px] flex items-center justify-center mx-auto mb-3 border border-brand-primary/20">
                  <Icon size={20} className="text-brand-primary" />
                </div>
                <p className="text-3xl font-display font-bold text-white">{s.value}</p>
                <p className="text-sm text-slate-500 mt-1">{s.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-brand-surface/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm text-brand-primary font-semibold uppercase tracking-widest mb-3">Features</p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Everything your sales team needs</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Built for modern, high-performance sales teams who need speed, clarity, and enterprise-grade reliability.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(f => {
              const Icon = f.icon;
              return (
                <div key={f.title} className={cn('card p-6 hover:-translate-y-1 transition-all hover:shadow-elevated group border', f.border)}>
                  <div className={cn('w-10 h-10 rounded-[10px] flex items-center justify-center mb-4', f.bg)}>
                    <Icon size={20} className={f.color} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-100 mb-2 group-hover:text-white">{f.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm text-brand-primary font-semibold uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="text-3xl font-display font-bold text-white">Loved by sales leaders</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {testimonials.map(t => (
              <div key={t.name} className="card p-6 hover:border-slate-600 transition-all">
                <div className="flex items-center gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} className="text-brand-primary" fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-brand-primary/15 rounded-full flex items-center justify-center text-xs font-bold text-brand-primary border border-brand-primary/20">{t.avatar}</div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">{t.name}</p>
                    <p className="text-[11px] text-slate-500">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-brand-surface/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-sm text-brand-primary font-semibold uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-3xl font-display font-bold text-white mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-400">14-day free trial on all plans. No credit card required.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map(plan => (
              <div key={plan.name} className={cn('card p-7 relative flex flex-col transition-all', plan.popular ? 'border-brand-primary/50 shadow-glow scale-[1.02]' : 'hover:border-slate-600')}>
                {plan.badge && (
                  <div className={cn('absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap', plan.popular ? 'bg-brand-primary text-brand-bg' : 'bg-blue-500 text-white')}>
                    {plan.badge}
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-base font-bold text-slate-200">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
                </div>
                <div className="mb-7">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-bold text-white">${plan.price}</span>
                    <span className="text-sm text-slate-500">/user/month</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1">Billed annually · Save 20%</p>
                </div>
                <div className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-center gap-2.5">
                      <CheckCircle2 size={14} className={plan.popular ? 'text-brand-primary' : 'text-green-400'} />
                      <span className="text-xs text-slate-400">{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => navigate('/dashboard')}
                  className={cn('w-full py-3 rounded-[10px] text-sm font-bold transition-all', plan.popular ? 'bg-brand-primary text-brand-bg hover:bg-amber-400' : 'border border-brand-border text-slate-300 hover:border-slate-500 hover:bg-white/3')}
                >
                  Get Started Free
                </button>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-slate-600 mt-8">All plans include 14-day free trial · No setup fees · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm text-brand-primary font-semibold uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-3xl font-display font-bold text-white">Frequently asked questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map(faq => (
              <div key={faq.q} className="card p-6 hover:border-slate-600 transition-colors">
                <h3 className="text-sm font-bold text-slate-200 mb-2.5">{faq.q}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6 bg-brand-surface/30">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-14 h-14 bg-brand-primary/15 rounded-[16px] flex items-center justify-center mx-auto mb-6 border border-brand-primary/20 shadow-glow">
            <Zap size={28} className="text-brand-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Ready to transform your sales?
          </h2>
          <p className="text-slate-400 mb-8 text-lg leading-relaxed">
            Join 15,000+ sales professionals who use Pulse CRM to close more deals, faster.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => navigate('/dashboard')} className="btn-primary flex items-center gap-2 px-8 py-3.5 text-base rounded-[12px] shadow-glow w-full sm:w-auto justify-center">
              Start Free Trial <ArrowRight size={16} />
            </button>
            <button className="btn-secondary flex items-center gap-2 px-8 py-3.5 text-base rounded-[12px] w-full sm:w-auto justify-center">
              <Phone size={14} />Schedule a Demo
            </button>
          </div>
          <p className="text-xs text-slate-600 mt-5">No credit card · 14-day trial · Free migration · Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-border py-16 px-6 bg-brand-surface/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-brand-primary rounded-[8px] flex items-center justify-center shadow-glow">
                  <Zap size={15} className="text-brand-bg" fill="currentColor" />
                </div>
                <span className="font-display font-bold text-lg text-white">Pulse<span className="text-brand-primary">CRM</span></span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-4 max-w-xs">Enterprise Lead Management Platform. Trusted by 15,000+ sales professionals in 80+ countries.</p>
              <div className="flex items-center gap-3">
                {['Twitter', 'LinkedIn', 'GitHub'].map(s => (
                  <a key={s} href="#" className="text-xs text-slate-600 hover:text-slate-300 transition-colors font-medium">{s}</a>
                ))}
              </div>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap', 'API Docs'] },
              { title: 'Company', links: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Partners'] },
              { title: 'Support', links: ['Help Center', 'Documentation', 'Contact Sales', 'Status Page', 'Community'] },
            ].map(col => (
              <div key={col.title}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map(link => (
                    <li key={link}><a href="#" className="text-xs text-slate-600 hover:text-slate-300 transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-brand-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-600">© 2024 Pulse CRM Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'].map(link => (
                <a key={link} href="#" className="text-xs text-slate-600 hover:text-slate-300 transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
