'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Filter, Activity, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MissionCard from '@/components/MissionCard';
import { MISSIONS } from '@/lib/data';

export default function MissionsPage() {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredMissions = MISSIONS.filter((mission) => {
    return statusFilter === 'ALL' || mission.status === statusFilter;
  });

  const stats = {
    total: MISSIONS.length,
    inProgress: MISSIONS.filter((m) => m.status === 'IN_PROGRESS').length,
    completed: MISSIONS.filter((m) => m.status === 'COMPLETED').length,
    critical: MISSIONS.filter((m) => m.priority === 'CRITICAL').length,
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 text-gold font-mono text-sm tracking-[0.4em] uppercase mb-4">
            <Target size={16} />
            <span>Mission Control</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            Operations
          </h1>
          <p className="text-neutral-400 max-w-2xl">
            Monitor and manage all active and historical operations. Track mission progress,
            agent assignments, and operational outcomes in real-time.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-neutral-900/30 border border-white/5 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target size={18} className="text-gold/50" />
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Total Missions
              </span>
            </div>
            <div className="font-display text-3xl text-white">{stats.total}</div>
          </div>

          <div className="bg-neutral-900/30 border border-white/5 p-6">
            <div className="flex items-center gap-3 mb-2">
              <Activity size={18} className="text-blue-400/50" />
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                In Progress
              </span>
            </div>
            <div className="font-display text-3xl text-blue-400">{stats.inProgress}</div>
          </div>

          <div className="bg-neutral-900/30 border border-white/5 p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 size={18} className="text-green-500/50" />
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Completed
              </span>
            </div>
            <div className="font-display text-3xl text-green-500">{stats.completed}</div>
          </div>

          <div className="bg-neutral-900/30 border border-white/5 p-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertTriangle size={18} className="text-red-500/50" />
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                Critical
              </span>
            </div>
            <div className="font-display text-3xl text-red-500">{stats.critical}</div>
          </div>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <Filter size={18} className="text-neutral-500" />
          <div className="flex gap-2">
            {['ALL', 'IN_PROGRESS', 'COMPLETED', 'PENDING', 'FAILED'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`
                  px-4 py-2 font-mono text-xs tracking-widest uppercase transition-all
                  ${
                    statusFilter === status
                      ? 'bg-gold text-black'
                      : 'border border-white/10 text-neutral-400 hover:border-gold hover:text-gold'
                  }
                `}
              >
                {status.replace('_', ' ')}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Live Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs font-mono text-green-500 tracking-widest">LIVE UPDATES</span>
        </motion.div>

        {/* Missions List */}
        <div className="space-y-4">
          {filteredMissions.map((mission, index) => (
            <MissionCard key={mission.id} mission={mission} index={index} />
          ))}
        </div>

        {filteredMissions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-neutral-500 font-mono text-sm">
              No missions found with status: {statusFilter}
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
