import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Trophy, Target, Info } from 'lucide-react';
import { PredictionResult } from '../types';
import { cn } from '../lib/utils';

interface BreakoutPredictionProps {
  prediction: PredictionResult;
  index: number;
}

export function BreakoutPrediction({ prediction, index }: BreakoutPredictionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card p-6 rounded-2xl relative overflow-hidden group border-l-4 border-l-gold-500"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-display font-bold text-white group-hover:text-gold-300 transition-colors">
              {prediction.sportName}
            </h3>
            {prediction.isParalympic && (
              <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[8px] font-bold uppercase tracking-tighter border border-blue-500/20">
                Paralympic
              </span>
            )}
            {prediction.isBreakout && (
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold-400/10 text-gold-400 text-[10px] font-bold uppercase tracking-tighter animate-pulse">
                <Sparkles size={10} /> Breakout
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500 font-medium uppercase tracking-widest">
            <span className="flex items-center gap-1">
              <Target size={12} className="text-slate-600" /> Confidence: {Math.round(prediction.confidence * 100)}%
            </span>
          </div>
        </div>
        <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50 flex flex-col items-center justify-center min-w-[80px]">
          <Trophy size={16} className="text-gold-400 mb-1" />
          <span className="text-lg font-display font-bold text-white">
            {prediction.expectedMedals.total}
          </span>
          <span className="text-[10px] text-slate-500 uppercase tracking-tighter">Est. Medals</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="flex-1 h-1 bg-gold-500/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gold-400" 
              style={{ width: `${(prediction.expectedMedals.gold / prediction.expectedMedals.total) * 100}%` }}
            />
          </div>
          <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-slate-300" 
              style={{ width: `${(prediction.expectedMedals.silver / prediction.expectedMedals.total) * 100}%` }}
            />
          </div>
          <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-amber-700" 
              style={{ width: `${(prediction.expectedMedals.bronze / prediction.expectedMedals.total) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-gold-950/20 border border-gold-900/10 rounded-xl p-4 flex gap-3">
          <Info size={16} className="text-gold-500 shrink-0 mt-0.5" />
          <p className="text-sm text-slate-300 italic leading-relaxed">
            {prediction.reasoning}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
