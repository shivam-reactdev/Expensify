import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';

export default function HeroSection({ onOpenAuth, user }) {
  const handleLaunchApp = () => {
    if (user) {
      // If user is already logged in, navigate to dashboard
      window.location.href = '#dashboard';
    } else if (onOpenAuth) {
      // Otherwise open the Registration modal
      onOpenAuth('register');
    }
  };

  return (
    <section className="relative min-h-screen w-full pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col justify-center items-center overflow-hidden bg-slate-950 bg-radial-grid">
      {/* Background Radial Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[350px] sm:h-[500px] bg-emerald-500/15 blur-[150px] rounded-full pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 -left-20 w-80 h-80 bg-teal-500/10 blur-[120px] rounded-full pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none animate-float-delayed" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title & Copy */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide shadow-sm backdrop-blur-md">
            <Sparkles className="w-4 h-4 animate-spin text-emerald-300" style={{ animationDuration: '6s' }} />
            <span>Next-Gen Financial Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.1]">
            Master your money <br className="hidden sm:inline" />
            with <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">zero effort.</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Real-time expense tracking, automated SMS transaction detection, custom category budgets, and deep analytics — all inside a clean single dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <button 
              onClick={handleLaunchApp}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl shadow-emerald-500/25 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
              {user ? 'Go to Dashboard' : 'Launch Web App'}
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#demo-section" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:border-slate-700 backdrop-blur-md cursor-pointer"
            >
              View Live Demo
            </a>
          </div>

          {/* Micro Trust Badges */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-400 font-medium">
            <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Bank-grade Hashing</span>
            <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-emerald-400" /> Sub-millisecond Queries</span>
            <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-400" /> Automated Visual Trends</span>
          </div>
        </div>

        {/* Dashboard Visual Mockup */}
        <div className="mt-16 md:mt-20 relative mx-auto max-w-5xl rounded-3xl border border-slate-800/90 bg-slate-900/70 p-4 sm:p-7 shadow-2xl backdrop-blur-2xl transition-all hover:border-slate-700">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 block" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950/80 px-4 py-1.5 rounded-full border border-slate-800 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              app.expensify.finance/dashboard
            </div>
            <span className="text-xs text-slate-500 font-medium hidden sm:block">Production Ready</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-950/90 border border-slate-800/90 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span>Total Balance</span>
                <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[11px]">Active</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">₹32,450.00</div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                <ArrowUpRight className="w-4 h-4" />
                <span>+14.2% saved this month</span>
              </div>
            </div>

            <div className="bg-slate-950/90 border border-slate-800/90 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span>Monthly Income</span>
                <span className="text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded text-[11px]">Verified</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-teal-400 tracking-tight">₹50,000.00</div>
              <div className="text-xs text-slate-500">2 salary & freelance sources</div>
            </div>

            <div className="bg-slate-950/90 border border-slate-800/90 rounded-2xl p-6 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span>Monthly Expenses</span>
                <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded text-[11px]">70% Budget</span>
              </div>
              <div className="text-3xl sm:text-4xl font-black text-rose-400 tracking-tight">₹17,550.00</div>
              <div className="flex items-center gap-1.5 text-xs text-rose-300 font-semibold">
                <ArrowDownRight className="w-4 h-4" />
                <span>₹7,450.00 remaining</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}