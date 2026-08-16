import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight,
  Smartphone,
  CheckCircle2,
  Bell
} from 'lucide-react';

export default function HeroSection() {
  const [demoConfirmed, setDemoConfirmed] = useState(false);
  const [balance, setBalance] = useState(32450);
  const [spent, setSpent] = useState(17550);

  const handleConfirmSMS = () => {
    if (!demoConfirmed) {
      setBalance((prev) => prev - 540);
      setSpent((prev) => prev + 540);
      setDemoConfirmed(true);
    }
  };

  return (
    <section className="relative min-h-screen w-full pt-32 pb-24 md:pt-40 md:pb-36 flex flex-col justify-center items-center overflow-hidden bg-slate-950 bg-grid-pattern">
      {/* Dynamic Animated Ambient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[350px] sm:h-[450px] bg-emerald-500/20 blur-[130px] rounded-full pointer-events-none animate-glow-pulse" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-teal-500/15 blur-[100px] rounded-full pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-cyan-500/10 blur-[110px] rounded-full pointer-events-none animate-float-delayed" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Animated Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide shadow-sm hover:border-emerald-400/50 transition-all duration-300 backdrop-blur-md">
            <Sparkles className="w-4 h-4 animate-spin text-emerald-300" style={{ animationDuration: '6s' }} />
            <span>Next-Gen Financial Intelligence</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.1]">
            Master your money <br className="hidden sm:inline" />
            with <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">zero effort.</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Real-time expense tracking, automated SMS transaction detection, custom category budgets, and deep analytics — all inside a clean single dashboard.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer">
              Launch Web App
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#demo-section" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-medium px-8 py-4 rounded-xl transition-all duration-200 hover:border-slate-500 backdrop-blur-md cursor-pointer"
            >
              Try Interactive Demo
            </a>
          </div>

          {/* Trust points */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-400 font-medium">
            <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Bank-grade Hashing</span>
            <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-emerald-400" /> Sub-millisecond Aggregations</span>
            <span className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-emerald-400" /> Automated Visual Trends</span>
          </div>
        </div>

        {/* Interactive App Mockup Frame */}
        <div id="demo-section" className="mt-16 md:mt-20 relative mx-auto max-w-5xl rounded-3xl border border-slate-800/90 bg-slate-900/70 p-4 sm:p-7 shadow-2xl backdrop-blur-2xl transition-all hover:border-slate-700">
          
          {/* Top Mock Window Bar */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-rose-500/80 block" />
              <span className="w-3.5 h-3.5 rounded-full bg-amber-500/80 block" />
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/80 block" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950/80 px-4 py-1.5 rounded-full border border-slate-800 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              app.expensify.finance/dashboard
            </div>
            <div className="text-xs text-slate-500 hidden sm:block">Live Preview</div>
          </div>

          {/* Real-Time Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Total Balance Card */}
            <div className="group bg-slate-950/90 border border-slate-800/90 hover:border-emerald-500/40 rounded-2xl p-6 transition-all duration-300 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <span>Total Balance</span>
                <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[11px]">Active</span>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight transition-all duration-300">
                ₹{balance.toLocaleString('en-IN')}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                <ArrowUpRight className="w-4 h-4" />
                <span>+14.2% saved this month</span>
              </div>
            </div>

            {/* Income Card */}
            <div className="group bg-slate-950/90 border border-slate-800/90 hover:border-teal-500/40 rounded-2xl p-6 transition-all duration-300 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <span>Monthly Income</span>
                <span className="text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded text-[11px]">Verified</span>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-400 tracking-tight">
                ₹50,000
              </div>
              <div className="text-xs text-slate-500">2 salary & freelance sources</div>
            </div>

            {/* Expenses Card */}
            <div className="group bg-slate-950/90 border border-slate-800/90 hover:border-rose-500/40 rounded-2xl p-6 transition-all duration-300 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                <span>Monthly Expenses</span>
                <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded text-[11px]">71% Budget</span>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-rose-400 tracking-tight transition-all duration-300">
                ₹{spent.toLocaleString('en-IN')}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-rose-300 font-medium">
                <ArrowDownRight className="w-4 h-4" />
                <span>₹{(25000 - spent).toLocaleString('en-IN')} remaining</span>
              </div>
            </div>
          </div>

          {/* Interactive SMS Auto-Detection Simulation Banner */}
          <div className="mt-5 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                {demoConfirmed ? <CheckCircle2 className="w-6 h-6 text-emerald-400" /> : <Smartphone className="w-6 h-6 animate-pulse" />}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                    {demoConfirmed ? 'Recorded in MongoDB' : 'New SMS Detected'}
                  </span>
                  <span className="text-xs text-slate-500">SBI Bank • ₹540.00</span>
                </div>
                <p className="text-sm font-medium text-white mt-1">
                  {demoConfirmed ? 'Expense confirmed & categorized under "Shopping"' : '₹540 debited at Amazon India'}
                </p>
              </div>
            </div>

            {/* Interactive Button */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {!demoConfirmed ? (
                <button
                  onClick={handleConfirmSMS}
                  className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold px-5 py-2.5 rounded-xl transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20"
                >
                  <Bell className="w-3.5 h-3.5" />
                  Click to Confirm Demo SMS
                </button>
              ) : (
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/30">
                  <CheckCircle2 className="w-4 h-4" /> Added to Balance & Chart
                </span>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}