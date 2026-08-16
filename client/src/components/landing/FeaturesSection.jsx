import React from 'react';
import { Smartphone, PieChart, Target, Repeat, Shield, Bell, ArrowUpRight } from 'lucide-react';

const features = [
  {
    icon: Smartphone,
    title: 'Smart SMS Auto-Detection',
    description: 'Android background parser extracts debits, credits, UPI & merchant transactions on-device without exposing unnecessary SMS contents.',
    tag: 'Flagship',
  },
  {
    icon: PieChart,
    title: 'Dynamic Aggregation Charts',
    description: 'Explore high-speed MongoDB aggregate breakdowns by category, month, daily velocity, and income vs. expense ratios.',
    tag: 'Analytics',
  },
  {
    icon: Target,
    title: 'Adaptive Category Budgets',
    description: 'Set custom monthly caps for dining, rent, and shopping. Receive proactive warnings at 80% and 100% threshold marks.',
    tag: 'Budgets',
  },
  {
    icon: Repeat,
    title: 'Recurring Subscriptions',
    description: 'Keep tabs on recurring EMIs, Netflix subscriptions, or utility bills with automatic forecast schedules and reminders.',
    tag: 'Automation',
  },
  {
    icon: Shield,
    title: 'Zero-Leakage Privacy',
    description: 'Your financial data is strictly yours. Strict user-scoped authentication ensures multi-tenant isolation and token rotation.',
    tag: 'Security',
  },
  {
    icon: Bell,
    title: 'Instant Actionable Alerts',
    description: 'Get notified for large transactions, threshold breaches, and month-end net savings summaries.',
    tag: 'Alerts',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-28 bg-slate-950 border-t border-slate-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-500/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <h2 className="text-xs uppercase font-extrabold tracking-widest text-emerald-400">Everything Included</h2>
          <p className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Engineered for absolute financial clarity.
          </p>
          <p className="text-slate-400 text-base sm:text-lg">
            Expensify connects manual tracking, SMS intelligence, and automatic budget checks into one responsive platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-3xl border border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/90 p-8 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-2xl hover:shadow-emerald-500/5 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-slate-700/80 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/10 flex items-center justify-center text-emerald-400 transition-all duration-300 group-hover:scale-110">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700/60">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/60 flex items-center justify-between text-xs font-semibold text-slate-500 group-hover:text-emerald-400 transition-colors">
                  <span>Learn more</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}