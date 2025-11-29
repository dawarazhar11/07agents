'use client';

import { motion } from 'framer-motion';
import { Clock, AlertTriangle, CheckCircle2, Loader2, XCircle } from 'lucide-react';
import type { Mission } from '@/lib/types';

interface MissionCardProps {
  mission: Mission;
  index: number;
}

export default function MissionCard({ mission, index }: MissionCardProps) {
  const statusConfig = {
    PENDING: { icon: Clock, color: 'text-neutral-400', bg: 'bg-neutral-400' },
    IN_PROGRESS: { icon: Loader2, color: 'text-blue-400', bg: 'bg-blue-400', animate: true },
    COMPLETED: { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500' },
    FAILED: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-500' },
  };

  const priorityConfig = {
    LOW: 'border-neutral-500 text-neutral-500',
    MEDIUM: 'border-amber-500 text-amber-500',
    HIGH: 'border-orange-500 text-orange-500',
    CRITICAL: 'border-red-500 text-red-500 animate-pulse',
  };

  const StatusIcon = statusConfig[mission.status].icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="group bg-neutral-900/30 border border-white/10 hover:border-gold/50 transition-all duration-300"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <StatusIcon
              size={20}
              className={`${statusConfig[mission.status].color} ${
                statusConfig[mission.status].animate ? 'animate-spin' : ''
              }`}
            />
            <div>
              <h3 className="font-display text-lg font-bold text-white">{mission.name}</h3>
              <div className="text-xs font-mono text-gold tracking-widest">{mission.agent}</div>
            </div>
          </div>

          <div className={`text-[10px] font-mono tracking-widest px-2 py-1 border ${priorityConfig[mission.priority]}`}>
            {mission.priority}
          </div>
        </div>

        <p className="text-sm text-neutral-400 mb-4">{mission.description}</p>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-mono text-neutral-500 uppercase">
            <span>Progress</span>
            <span>{mission.progress}%</span>
          </div>
          <div className="h-1 w-full bg-neutral-800 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${mission.progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full ${statusConfig[mission.status].bg}`}
            />
          </div>
        </div>

        {/* Timestamps */}
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-white/5 text-[10px] font-mono text-neutral-500">
          <div className="flex items-center gap-1">
            <Clock size={10} />
            <span>Started: {new Date(mission.startTime).toLocaleString()}</span>
          </div>
          {mission.endTime && (
            <div className="flex items-center gap-1">
              <CheckCircle2 size={10} className="text-green-500" />
              <span>Ended: {new Date(mission.endTime).toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
