'use client';

import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { Agent } from '@/lib/types';

interface AgentCardProps {
  agent: Agent;
  index: number;
  delay?: number;
}

export default function AgentCard({ agent, index, delay = 0 }: AgentCardProps) {
  const statusColors = {
    ACTIVE: 'border-green-500 text-green-500',
    STANDBY: 'border-amber-500 text-amber-500',
    ENGAGED: 'border-orange-500 text-orange-500',
    OFFLINE: 'border-red-500 text-red-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay + index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      className="group relative bg-neutral-900/50 border border-white/10 overflow-hidden hover:border-gold transition-all duration-300 cursor-pointer h-full flex flex-col"
    >
      {/* Scanning Bar Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/10 to-transparent translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-1000 ease-in-out pointer-events-none z-10" />

      {/* Top Bar / Status */}
      <div className="flex justify-between items-start p-6 border-b border-white/5 bg-black/20">
        <div>
          <div className="text-[10px] font-mono text-neutral-500 mb-1 tracking-widest">
            AGENT-{agent.id}
          </div>
          <h3 className="text-2xl font-display font-bold text-white tracking-wide">
            {agent.codename}
          </h3>
        </div>
        <div className="text-right">
          <div
            className={`text-[10px] font-mono tracking-widest px-2 py-0.5 border ${statusColors[agent.status]}`}
          >
            {agent.status}
          </div>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div className="space-y-4">
          <div>
            <div className="text-[10px] font-mono text-gold mb-1 uppercase">
              {agent.role}
            </div>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              {agent.description}
            </p>
          </div>

          {/* Stats Graph */}
          <div className="space-y-3 mt-4">
            <div>
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase mb-1">
                <span>Intel</span>
                <span>{agent.stats.int}%</span>
              </div>
              <div className="h-0.5 w-full bg-neutral-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${agent.stats.int}%` }}
                  transition={{ delay: 0.5, duration: 1 }}
                  className="h-full bg-gold"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase mb-1">
                <span>Stealth</span>
                <span>{agent.stats.stealth}%</span>
              </div>
              <div className="h-0.5 w-full bg-neutral-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${agent.stats.stealth}%` }}
                  transition={{ delay: 0.7, duration: 1 }}
                  className="h-full bg-neutral-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase mb-1">
                <span>Operations</span>
                <span>{agent.stats.ops}%</span>
              </div>
              <div className="h-0.5 w-full bg-neutral-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${agent.stats.ops}%` }}
                  transition={{ delay: 0.9, duration: 1 }}
                  className="h-full bg-green-500/70"
                />
              </div>
            </div>
          </div>
        </div>

        <Link
          href={`/agents/${agent.id}`}
          className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between group-hover:text-gold transition-colors"
        >
          <span className="font-mono text-xs uppercase tracking-widest">View Dossier</span>
          <ChevronRight size={16} />
        </Link>
      </div>

      {/* Decorative Corners */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-gold/0 group-hover:border-gold transition-all duration-300" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-gold/0 group-hover:border-gold transition-all duration-300" />
    </motion.div>
  );
}
