import React from 'react';
import { Smartphone, CheckCheck, LineChart } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Smartphone,
    title: 'Spend & Receive SMS',
    description: 'Make UPI, card, or ATM transactions as usual. Our background parser detects bank SMS alerts locally without cloud sniffing.',
  },
  {
    step: '02',
    icon: CheckCheck,
    title: 'One-Tap Confirmation',
    description: 'Verify extracted amounts, merchant names, and auto-assigned categories directly on your notification bar or web dashboard.',
  },
  {
    step: '03',
    icon: LineChart,
    title: 'Instant Visual Intelligence',
    description: 'Watch your real-time balance, category spending, and monthly savings rate update instantaneously without manual math.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <h2 className="text-xs uppercase font-extrabold tracking-widest text-emerald-400">Effortless Workflow</h2>
          <p className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            How Expensify automates your finances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="relative bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8 hover:border-slate-700 transition-all duration-300"
              >
                <div className="text-5xl font-black text-slate-800 mb-6 font-mono">
                  {item.step}
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}