import React, { useState, useEffect } from 'react';
import { Wallet, Menu, X, ArrowRight, LogOut, UserCheck } from 'lucide-react';

export default function Navbar({ onOpenAuth, user, onLogout }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAuthClick = (mode) => {
    setMobileMenuOpen(false);
    if (onOpenAuth) onOpenAuth(mode);
  };

  const handleLogoutClick = () => {
    setMobileMenuOpen(false);
    if (onLogout) onLogout();
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 shadow-2xl shadow-black/50 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:scale-105 transition-transform duration-200">
            <Wallet className="w-5 h-5 text-slate-950 font-bold" />
          </div>
          <span className="text-xl font-black tracking-tight text-white">
            Expensify<span className="text-emerald-400">.</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
          <a href="#demo-section" className="hover:text-emerald-400 transition-colors">Live Demo</a>
          <a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How it Works</a>
          <a href="#security" className="hover:text-emerald-400 transition-colors">Security</a>
        </nav>

        {/* Desktop Auth State Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3.5 bg-slate-900/80 border border-slate-800/80 pl-3 pr-2 py-1.5 rounded-2xl">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <UserCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-white max-w-[120px] truncate">
                  {user.name}
                </span>
              </div>
              <button
                onClick={handleLogoutClick}
                title="Sign Out"
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-rose-400 hover:bg-slate-800/80 px-2.5 py-1.5 rounded-xl transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <>
              <button
                onClick={() => handleAuthClick('login')}
                className="text-sm font-semibold text-slate-300 hover:text-white px-4 py-2 transition-colors cursor-pointer"
              >
                Sign In
              </button>
              <button
                onClick={() => handleAuthClick('register')}
                className="flex items-center gap-2 text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2.5 rounded-lg border border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950/95 backdrop-blur-2xl px-6 py-6 space-y-4">
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium py-1">Features</a>
          <a href="#demo-section" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium py-1">Live Demo</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium py-1">How it Works</a>
          <a href="#security" onClick={() => setMobileMenuOpen(false)} className="block text-slate-300 font-medium py-1">Security</a>
          
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            {user ? (
              <div className="space-y-3">
                <div className="text-xs text-slate-400 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>Signed in as <strong className="text-white">{user.name}</strong></span>
                </div>
                <button
                  onClick={handleLogoutClick}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-400 font-semibold cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => handleAuthClick('login')}
                  className="w-full text-center py-3 rounded-xl border border-slate-800 text-slate-200 font-medium cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleAuthClick('register')}
                  className="w-full text-center py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold cursor-pointer"
                >
                  Get Started Free
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}