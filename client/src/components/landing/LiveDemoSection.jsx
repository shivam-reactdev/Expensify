import React, { useState } from 'react';
import { 
  Play, 
  Plus, 
  Sparkles, 
  ShoppingBag, 
  Utensils, 
  Zap, 
  Car,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';

const INITIAL_EXPENSES = [
  { id: 1, name: 'Swiggy Gourmet', category: 'Food & Dining', amount: 450, icon: Utensils, color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { id: 2, name: 'Electricity Bill', category: 'Bills & Utilities', amount: 1850, icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  { id: 3, name: 'Zudio Retail', category: 'Shopping', amount: 1200, icon: ShoppingBag, color: 'text-pink-400', bg: 'bg-pink-500/10' },
];

export default function LiveDemoSection() {
  const [transactions, setTransactions] = useState(INITIAL_EXPENSES);
  const [balance, setBalance] = useState(32450);
  const [addedCount, setAddedCount] = useState(0);

  const sampleExpenses = [
    { name: 'Uber Premier', category: 'Transport', amount: 380, icon: Car, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { name: 'Starbucks Roast', category: 'Food & Dining', amount: 320, icon: Utensils, color: 'text-orange-400', bg: 'bg-orange-500/10' },
    { name: 'Amazon Prime Sub', category: 'Entertainment', amount: 299, icon: Sparkles, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { name: 'Grocery Supermart', category: 'Shopping', amount: 890, icon: ShoppingBag, color: 'text-pink-400', bg: 'bg-pink-500/10' },
  ];

  const handleAddSampleExpense = () => {
    const nextExpense = sampleExpenses[addedCount % sampleExpenses.length];
    const newTx = { ...nextExpense, id: Date.now() };

    setTransactions((prev) => [newTx, ...prev]);
    setBalance((prev) => prev - nextExpense.amount);
    setAddedCount((prev) => prev + 1);
  };

  const handleResetDemo = () => {
    setTransactions(INITIAL_EXPENSES);
    setBalance(32450);
    setAddedCount(0);
  };

  const totalSpent = transactions.reduce((sum, tx) => sum + tx.amount, 0);
  const budgetCap = 20000;
  const budgetPercent = Math.min((totalSpent / budgetCap) * 100, 100);

  return (
    <section id="demo-section" className="py-28 bg-slate-950/80 border-t border-slate-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <Play className="w-3.5 h-3.5 fill-emerald-400" /> Interactive Demo Sandbox
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Try Expensify in real-time.
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            No registration needed. Click below to simulate transactions and watch the live balance and monthly budget meters recalculate automatically.
          </p>
        </div>

        {/* Sandbox Container */}
        <div className="max-w-4xl mx-auto bg-slate-900/60 border border-slate-800/90 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-2xl">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pb-8 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Simulated Account Balance</span>
              <div className="text-3xl sm:text-4xl font-black text-white mt-1">
                ₹{balance.toLocaleString('en-IN')}.00
              </div>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={handleAddSampleExpense}
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-5 py-3 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 text-sm cursor-pointer shadow-lg shadow-emerald-500/20"
              >
                <Plus className="w-4 h-4" /> Simulate Expense
              </button>

              {addedCount > 0 && (
                <button
                  onClick={handleResetDemo}
                  title="Reset Demo Values"
                  className="p-3 rounded-xl border border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Budget Progress */}
          <div className="py-7 space-y-3">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-400">Monthly Budget Cap: ₹{budgetCap.toLocaleString('en-IN')}</span>
              <span className={budgetPercent > 80 ? 'text-amber-400' : 'text-emerald-400'}>
                ₹{totalSpent.toLocaleString('en-IN')} Spent ({budgetPercent.toFixed(1)}%)
              </span>
            </div>
            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  budgetPercent > 80 
                    ? 'bg-gradient-to-r from-amber-500 to-rose-500' 
                    : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                }`}
                style={{ width: `${budgetPercent}%` }}
              />
            </div>
          </div>

          {/* Dynamic Feed */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>Live Transaction Stream</span>
              <span>{transactions.length} Transactions</span>
            </div>
            
            <div className="space-y-2.5">
              {transactions.slice(0, 5).map((tx) => {
                const Icon = tx.icon;
                return (
                  <div 
                    key={tx.id} 
                    className="flex items-center justify-between p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 transition-all duration-300 hover:border-slate-700 hover:bg-slate-950"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-10 h-10 rounded-xl ${tx.bg} ${tx.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">{tx.name}</p>
                        <p className="text-xs text-slate-500">{tx.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-rose-400">-₹{tx.amount.toLocaleString('en-IN')}</span>
                      <span className="flex items-center justify-end gap-1 text-[11px] text-emerald-400 mt-0.5">
                        <CheckCircle2 className="w-3 h-3" /> Auto-Synced
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}