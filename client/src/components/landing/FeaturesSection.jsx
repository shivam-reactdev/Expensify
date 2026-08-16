import React from 'react';
import { Smartphone, PieChart, Target, Repeat, Shield, Bell } from 'lucide-react';

const features = [
  {
    icon: Smartphone,
    title: 'Smart SMS Auto-Detection',
    description: 'Android background parser extracts debits, credits, UPI & merchant transactions on-device without compromising your privacy.',
    badge: 'Flagship',
  },
  {
    icon: PieChart,
    title: 'Interactive Visual Analytics',
    description: 'Explore dynamic breakdowns by category, timeline, monthly trends, and expense vs. income ratios in high clarity.',
    badge: 'Insights',
  },
  {
    icon: Target,
    title: 'Adaptive Category Budgets',
    description: 'Set custom monthly caps for dining, rent, and shopping. Receive proactive warnings at 80% and 100% threshold marks.',
    badge: 'Control',
  },
  {
    icon: Repeat,
    title: 'Recurring Subscriptions',
    description: 'Never miss an EMI, Netflix subscription, or electricity bill with automated schedules and upcoming reminders.',
    badge: 'Automation',
  },
  {
    icon: Shield,
    title: 'Zero-Leakage Privacy',
    description: 'Your financial data is yours. Strict user-scoped authentication ensures multi-tenant isolation and end-to-end token encryption.',
    badge: 'Security',
  },
  {
    icon: Bell,
    title: 'Instant Actionable Alerts',
    description: 'Get notified for large transactions, potential anomalies, and month-end budget balance summaries.',
    badge: 'Real-time',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-slate-950/40 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs uppercase font-bold tracking-widest text-emerald-400">Everything You Need</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engineered for complete financial command.
          </p>
          <p className="text-slate-400 text-sm sm:text-base">
            From daily chai to long-term savings goals, Expensify turns messy finances into actionable intelligence.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative rounded-2xl border border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/80 p-8 transition-all duration-300 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/60 group-hover:border-emerald-500/40 group-hover:bg-emerald-500/10 flex items-center justify-center text-emerald-400 transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700/50">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}