import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection({ onOpenAuth, user }) {
  const handleActionClick = () => {
    if (user) {
      window.location.href = '#dashboard';
    } else if (onOpenAuth) {
      onOpenAuth('register');
    }
  };

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative rounded-3xl border border-emerald-500/30 bg-gradient-to-b from-slate-900/90 to-slate-950 p-8 sm:p-14 text-center overflow-hidden shadow-2xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-emerald-500/20 blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Start Free in 30 Seconds
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Ready to take control of your financial future?
            </h2>
            
            <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">
              Join Expensify today and experience effortless budgeting, automated SMS tracking, and clear financial peace of mind.
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleActionClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                {user ? 'Go to Dashboard' : 'Create Free Account'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}