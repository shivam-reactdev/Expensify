import React, { useState } from 'react';
import { Wallet, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Wallet className="w-5 h-5 text-slate-950 font-bold" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Expensify<span className="text-emerald-400">.</span>
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How it Works</a>
          <a href="#analytics" className="hover:text-emerald-400 transition-colors">Analytics</a>
          <a href="#security" className="hover:text-emerald-400 transition-colors">Security</a>
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-slate-300 hover:text-white px-4 py-2 transition-colors">
            Sign In
          </button>
          <button className="flex items-center gap-2 text-sm font-medium bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg shadow-emerald-500/20 hover:scale-[1.02] cursor-pointer">
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950 px-6 py-6 space-y-4">
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300">Features</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300">How it Works</a>
          <a href="#analytics" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300">Analytics</a>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <button className="w-full text-center py-2.5 rounded-lg border border-slate-700 text-slate-200">
              Sign In
            </button>
            <button className="w-full text-center py-2.5 rounded-lg bg-emerald-500 text-slate-950 font-medium">
              Get Started Free
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}