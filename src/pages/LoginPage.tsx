import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Eye, EyeOff, Mail, Lock, ArrowRight, Loader2, Shield, CheckCircle2, Users2, TrendingUp } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { api, setToken } from '../lib/api';

export function LoginPage() {
  const navigate = useNavigate();
  const { addToast } = useApp();
  const [email, setEmail] = useState('alex@pulsecrm.io');
  const [password, setPassword] = useState('password123');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Enter a valid email address';
    if (!password) e.password = 'Password is required';
    else if (password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const data = await api.login(email, password);
      setToken(data.token);
      addToast({ type: 'success', title: `Welcome back, ${data.user.name.split(' ')[0]}!`, message: 'Signed in successfully' });
      navigate('/dashboard');
    } catch (err: any) {
      // Fallback to demo mode if no backend is connected
      if (err.message?.includes('fetch') || err.message?.includes('Failed to fetch')) {
        await new Promise(r => setTimeout(r, 800));
        addToast({ type: 'info', title: 'Demo Mode', message: 'No backend connected — showing demo data instead' });
        navigate('/dashboard');
      } else {
        addToast({ type: 'error', title: 'Login Failed', message: err.message || 'Invalid email or password' });
      }
    } finally {
      setLoading(false);
    }
  };

  const socialProof = [
    { icon: Users2, label: '15,000+', sub: 'Sales pros' },
    { icon: TrendingUp, label: '$2.1B', sub: 'Revenue tracked' },
    { icon: Shield, label: '99.9%', sub: 'Uptime SLA' },
  ];

  return (
    <div className="min-h-screen bg-brand-bg flex">
      {/* Left — Branding Panel */}
      <div className="hidden lg:flex w-[45%] bg-brand-surface border-r border-brand-border flex-col p-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/3 rounded-full blur-3xl" />
          <div className="absolute top-20 right-10 w-48 h-48 bg-blue-500/3 rounded-full blur-2xl" />
          <div className="absolute bottom-20 left-10 w-48 h-48 bg-purple-500/3 rounded-full blur-2xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#F59E0B 1px, transparent 1px), linear-gradient(90deg, #F59E0B 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 bg-brand-primary rounded-[10px] flex items-center justify-center shadow-glow">
              <Zap size={20} className="text-brand-bg" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-2xl text-white">Pulse<span className="text-brand-primary">CRM</span></span>
          </div>

          <h2 className="text-3xl font-display font-bold text-white leading-tight mb-4">
            Close more deals,<br />
            <span className="text-brand-primary">faster than ever.</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed mb-12">
            The enterprise lead management platform trusted by high-performing sales teams worldwide.
          </p>

          {/* Feature list */}
          <div className="space-y-4 mb-12">
            {[
              'AI-powered lead scoring and prioritization',
              'Real-time pipeline analytics and forecasting',
              'Full team collaboration and activity tracking',
              'Enterprise-grade security and compliance',
            ].map(f => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 bg-brand-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={12} className="text-brand-primary" />
                </div>
                <span className="text-sm text-slate-300">{f}</span>
              </div>
            ))}
          </div>

          {/* Social proof */}
          <div className="grid grid-cols-3 gap-4">
            {socialProof.map(s => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="bg-brand-card border border-brand-border rounded-[12px] p-3 text-center">
                  <Icon size={16} className="text-brand-primary mx-auto mb-1.5" />
                  <p className="text-base font-bold font-display text-white">{s.label}</p>
                  <p className="text-[10px] text-slate-500">{s.sub}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative mt-auto">
          <div className="bg-brand-card border border-brand-border rounded-[14px] p-4">
            <div className="flex items-center gap-0.5 mb-2">
              {Array.from({length:5}).map((_, i) => <span key={i} className="text-brand-primary text-sm">★</span>)}
            </div>
            <p className="text-sm text-slate-300 italic leading-relaxed mb-3">"Pulse CRM cut our sales cycle by 30%. The analytics alone are worth the price."</p>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-brand-primary/20 rounded-full flex items-center justify-center text-xs font-bold text-brand-primary">SM</div>
              <div>
                <p className="text-xs font-semibold text-slate-200">Sarah Mitchell</p>
                <p className="text-[10px] text-slate-500">VP of Sales, TechCorp Global</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right — Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="w-full max-w-md relative animate-fade-in">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 bg-brand-primary rounded-[10px] flex items-center justify-center shadow-glow">
              <Zap size={20} className="text-brand-bg" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-2xl text-white">Pulse<span className="text-brand-primary">CRM</span></span>
          </div>

          <div className="mb-8 text-center lg:text-left">
            <h1 className="text-2xl font-display font-bold text-slate-100">Sign in to your account</h1>
            <p className="text-sm text-slate-500 mt-2">Enter your credentials to access your workspace</p>
          </div>

          <div className="card p-8 shadow-elevated">
            {/* Demo hint */}
            <div className="bg-brand-primary/8 border border-brand-primary/20 rounded-[10px] p-3 mb-6">
              <p className="text-xs text-slate-400">
                <span className="text-brand-primary font-semibold">Demo credentials pre-filled.</span>{' '}
                Click "Sign In" to explore the full platform.
              </p>
            </div>

            <div className="space-y-5">
              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-slate-400 mb-1.5 block">Email Address</label>
                <div className="relative">
                  <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input
                    type="email"
                    className={`input pl-9 py-2.5 ${errors.email ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                    placeholder="you@company.com"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setErrors(p => ({...p, email: undefined})); }}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1"><span>⚠</span>{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold text-slate-400">Password</label>
                  <button className="text-xs text-brand-primary hover:underline transition-colors">Forgot password?</button>
                </div>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    className={`input pl-9 pr-10 py-2.5 ${errors.password ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20' : ''}`}
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setErrors(p => ({...p, password: undefined})); }}
                    onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1"><span>⚠</span>{errors.password}</p>}
              </div>

              {/* Remember me */}
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="accent-brand-primary w-4 h-4 rounded" />
                <span className="text-xs text-slate-400">Remember me for 30 days</span>
              </label>

              {/* Submit */}
              <button
                onClick={handleLogin}
                disabled={loading}
                className="btn-primary w-full py-3 text-sm rounded-[10px] flex items-center justify-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? <><Loader2 size={15} className="animate-spin" />Signing in…</> : <>Sign in to Pulse CRM<ArrowRight size={15} /></>}
              </button>
            </div>

            <div className="mt-6 text-center">
              <p className="text-xs text-slate-600">
                Don't have an account?{' '}
                <button onClick={() => navigate('/')} className="text-brand-primary hover:underline font-semibold">Start free trial</button>
              </p>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-6 mt-6 flex-wrap">
            {['SOC 2 Type II', 'GDPR Compliant', 'ISO 27001', '256-bit TLS'].map(b => (
              <div key={b} className="flex items-center gap-1.5 text-[10px] text-slate-700 font-medium">
                <Shield size={9} className="text-slate-700" />
                {b}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
