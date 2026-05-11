import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Star, Search } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center text-black shadow-[0_0_20px_rgba(251,191,36,0.3)]">
            <Trophy size={24} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold tracking-tighter text-white">
              GOLD<span className="text-gold-500">VIBE</span> <span className="font-light text-slate-500">2028</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
              LA Olympic Prediction Suite
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-xs font-display font-medium uppercase tracking-widest text-gold-400 border-b border-gold-400 pb-1">Predictions</a>
          <a href="#" className="text-xs font-display font-medium uppercase tracking-widest text-slate-500 hover:text-white transition-colors">History</a>
          <a href="#" className="text-xs font-display font-medium uppercase tracking-widest text-slate-500 hover:text-white transition-colors">Qualifiers</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-700 text-slate-400 hover:text-white hover:border-slate-500 transition-all">
            <Search size={14} />
            <span className="text-xs font-medium">Search Sports</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-500/50 flex items-center justify-center text-gold-500">
            <Star size={16} fill="currentColor" />
          </div>
        </div>
      </div>
    </header>
  );
}
