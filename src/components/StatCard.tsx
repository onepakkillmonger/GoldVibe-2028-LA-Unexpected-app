import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: {
    value: number;
    isUp: boolean;
  };
  className?: string;
}

export function StatCard({ title, value, icon: Icon, description, trend, className }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("glass-card p-6 rounded-2xl relative overflow-hidden group", className)}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Icon size={80} className="text-gold-400" />
      </div>
      
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-gold-400/10 text-gold-400">
          <Icon size={20} />
        </div>
        <span className="text-xs font-display font-medium uppercase tracking-widest text-slate-400">
          {title}
        </span>
      </div>
      
      <div className="flex items-baseline gap-2">
        <h3 className="text-3xl font-display font-bold text-white mb-1">
          {value}
        </h3>
        {trend && (
          <span className={cn(
            "text-xs font-medium",
            trend.isUp ? "text-emerald-400" : "text-rose-400"
          )}>
            {trend.isUp ? "+" : "-"}{trend.value}%
          </span>
        )}
      </div>
      
      {description && (
        <p className="text-sm text-slate-500 mt-2 line-clamp-2">
          {description}
        </p>
      )}
    </motion.div>
  );
}
