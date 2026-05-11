/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Target, 
  TrendingUp, 
  Dna, 
  Zap, 
  ChevronRight,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { Header } from './components/Header';
import { StatCard } from './components/StatCard';
import { HistoricalChart } from './components/HistoricalChart';
import { BreakoutPrediction } from './components/BreakoutPrediction';
import { USA_HISTORICAL_DATA } from './data/historicalData';
import { getLAPredictions } from './services/geminiService';
import { PredictionResult } from './types';

export default function App() {
  const [predictions, setPredictions] = useState<PredictionResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const results = await getLAPredictions();
        setPredictions(results);
      } catch (err) {
        setError("Failed to generate predictions. Using baseline data instead.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="h-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden">
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Nav */}
        <aside className="hidden lg:flex w-64 border-r border-slate-800 bg-slate-900/30 p-6 flex-col gap-6 overflow-y-auto">
          <nav className="flex flex-col gap-2">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 font-bold">Data Modules</p>
            <button className="flex items-center gap-3 px-4 py-3 bg-gold-500/10 text-gold-400 rounded-xl border border-gold-600/20 text-sm font-semibold text-left">
              <span>📊</span> Historical Data
            </button>
            <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800/50 rounded-xl text-sm font-medium text-left transition-colors">
              <span>🎯</span> Qualifications
            </button>
            <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800/50 rounded-xl text-sm font-medium text-left transition-colors">
              <span>🔮</span> Breakouts
            </button>
            <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800/50 rounded-xl text-sm font-medium text-left transition-colors">
              <span>♿</span> Paralympics
            </button>
          </nav>

          <div className="mt-auto bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <p className="text-[10px] text-slate-500 uppercase font-bold mb-2">LA28 Projection</p>
            <div className="text-3xl font-display font-bold text-white tracking-tighter">42 - 48</div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '88%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-gold-500 h-full rounded-full" 
              />
            </div>
            <p className="text-[9px] text-slate-600 mt-2 uppercase font-bold tracking-widest">Confidence: 94%</p>
          </div>
        </aside>

        {/* Central Analysis Area */}
        <main className="flex-1 p-8 overflow-y-auto flex flex-col gap-8 custom-scrollbar">
          {/* Top Stats Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 shrink-0">
            <StatCard 
              title="Historical Avg" 
              value="104.2" 
              icon={Trophy} 
              description="Avg. medals per summer games."
            />
            <StatCard 
              title="Qualifying Delta" 
              value="+12.4%" 
              icon={Target} 
              description="Growth in entry slots."
              trend={{ value: 12.4, isUp: true }}
            />
            <StatCard 
              title="Home Advantage" 
              value="1.38x" 
              icon={TrendingUp} 
              description="Performance lift multiplier."
            />
            <StatCard 
              title="Predicted Rank" 
              value="#1 Overall" 
              icon={Zap} 
              description="94% Confidence Interval."
            />
          </section>

          {/* Predictions & Charts Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 pb-12">
            <div className="xl:col-span-2 space-y-8">
              <HistoricalChart data={USA_HISTORICAL_DATA} />

              <div className="glass-card p-8 rounded-2xl relative">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white mb-1 uppercase tracking-tighter">
                      Breakout Predictions
                    </h3>
                    <p className="text-sm text-slate-500 font-medium">AI-generated analysis for LA 2028</p>
                  </div>
                  {loading && <Loader2 className="animate-spin text-gold-400" size={24} />}
                </div>

                <AnimatePresence mode="wait">
                  {loading ? (
                    <div className="h-64 flex flex-col items-center justify-center gap-4 text-slate-600">
                      <Loader2 size={40} className="animate-spin" />
                      <p className="animate-pulse font-display text-xs uppercase tracking-widest">Generating AI Predictions...</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {predictions.map((prediction, idx) => (
                        <BreakoutPrediction 
                          key={prediction.sportName} 
                          prediction={prediction} 
                          index={idx} 
                        />
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Side Sidebar (Requirement context) */}
            <div className="space-y-8">
              <div className="glass-card p-6 rounded-2xl">
                <h4 className="text-xs font-display font-bold text-slate-500 uppercase tracking-widest mb-6">
                  Qualification Context
                </h4>
                <div className="space-y-4">
                  {USA_HISTORICAL_DATA.map((sport) => (
                    <div key={sport.name} className="flex items-center justify-between py-2 border-b border-slate-800/50 last:border-0">
                      <span className="text-xs font-medium text-slate-300">{sport.name}</span>
                      {sport.requiresQualification ? (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-gold-500 border border-gold-500/30 uppercase tracking-tighter">
                          Req. Qual
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-500 border border-slate-700/30 uppercase tracking-tighter">
                          Direct
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent z-10" />
                <img 
                  src="https://images.unsplash.com/photo-1541250848049-b4f71413cc30?auto=format&fit=crop&q=80&w=800" 
                  alt="LA 2028" 
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-0 left-0 p-6 z-20">
                  <span className="px-2 py-0.5 bg-gold-500 text-black text-[9px] font-bold rounded mb-2 inline-block">LA28 VENUE</span>
                  <h4 className="text-2xl font-display font-bold text-white leading-none">THE GAMES <br />RETURN HOME</h4>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

