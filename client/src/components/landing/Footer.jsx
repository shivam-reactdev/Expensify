import React from 'react';
import { Wallet, Heart, Globe, MessageSquare, Code } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="security" className="border-t border-slate-800/80 bg-slate-950 py-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <Wallet className="w-4 h-4 text-slate-950 font-bold" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">Expensify</span>
        </div>

        {/* Copyright */}
        <div className="text-xs text-slate-500 flex items-center gap-1">
          Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for complete personal finance freedom. © 2026 Expensify.
        </div>

        {/* External Links */}
        <div className="flex items-center gap-4 text-slate-400">
          <a href="#" aria-label="Website" className="p-2 rounded-lg hover:bg-slate-900 hover:text-emerald-400 transition-colors">
            <Globe className="w-4 h-4" />
          </a>
          <a href="#" aria-label="Community" className="p-2 rounded-lg hover:bg-slate-900 hover:text-emerald-400 transition-colors">
            <MessageSquare className="w-4 h-4" />
          </a>
          <a href="#" aria-label="Developer Docs" className="p-2 rounded-lg hover:bg-slate-900 hover:text-emerald-400 transition-colors">
            <Code className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}