'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  index: number;
  status?: 'positive' | 'negative' | 'neutral';
}

export default function StatCard({ label, value, change, icon: Icon, index, status = 'neutral' }: StatCardProps) {
  const changeColors = {
    positive: 'text-green-500',
    negative: 'text-red-500',
    neutral: 'text-gold',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
      className="group bg-neutral-900/50 backdrop-blur border border-white/10 p-6 relative overflow-hidden hover:border-gold/30 transition-colors"
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="flex items-start justify-between">
        <div>
          <div className="text-neutral-500 text-xs tracking-widest uppercase mb-2">{label}</div>
          <div className="font-display text-3xl text-white tracking-wide">{value}</div>
          {change && (
            <div className={`text-sm mt-1 ${changeColors[status]}`}>
              {status === 'positive' ? '▲' : status === 'negative' ? '▼' : '●'} {change}
            </div>
          )}
        </div>
        <Icon size={24} className="text-gold/30 group-hover:text-gold/50 transition-colors" />
      </div>
    </motion.div>
  );
}
