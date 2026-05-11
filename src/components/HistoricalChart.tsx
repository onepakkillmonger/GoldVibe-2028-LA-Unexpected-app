import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from 'recharts';
import { SportHistory } from '../types';

interface HistoricalChartProps {
  data: SportHistory[];
}

export function HistoricalChart({ data }: HistoricalChartProps) {
  // Aggregate data for a specific view, e.g., Total Medals over years for top 5 sports
  const processedData = data.slice(0, 5).map(sport => {
    const latestPerformance = sport.performanceHistory[sport.performanceHistory.length - 1];
    return {
      name: sport.name,
      gold: latestPerformance.medals.gold,
      silver: latestPerformance.medals.silver,
      bronze: latestPerformance.medals.bronze,
      total: latestPerformance.medals.total,
    };
  });

  return (
    <div className="h-[400px] w-full glass-card p-6 rounded-2xl">
      <h3 className="text-xl font-display font-bold mb-6 gold-text-gradient">
        Current Top Performing Sports (Latest Games)
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={processedData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />
          <YAxis 
            stroke="#64748b" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#0f172a', 
              border: '1px solid #1e293b',
              borderRadius: '8px',
              color: '#fff'
            }}
            itemStyle={{ color: '#fff' }}
          />
          <Legend iconType="circle" />
          <Bar dataKey="gold" name="Gold" fill="#fbbf24" radius={[4, 4, 0, 0]} />
          <Bar dataKey="silver" name="Silver" fill="#94a3b8" radius={[4, 4, 0, 0]} />
          <Bar dataKey="bronze" name="Bronze" fill="#b45309" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
