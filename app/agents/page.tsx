'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Users, Activity, Shield } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AgentCard from '@/components/AgentCard';
import { AGENTS } from '@/lib/data';

export default function AgentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredAgents = AGENTS.filter((agent) => {
    const matchesSearch =
      agent.codename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || agent.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
            <Users size={16} />
            <span>Agent Registry</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            Operatives
          </h1>
          <p className="text-neutral-400 max-w-2xl">
            Access classified dossiers on all active neural agents. Each operative is
            optimized for specific mission profiles and clearance levels.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-col md:flex-row gap-4 mb-12"
        >
          {/* Search Input */}
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Search agents by codename or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900/50 border border-white/10 pl-12 pr-4 py-4 font-mono text-sm text-white placeholder:text-neutral-500 focus:border-gold focus:outline-none transition-colors"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-neutral-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-neutral-900/50 border border-white/10 px-4 py-4 font-mono text-sm text-white focus:border-gold focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="STANDBY">Standby</option>
              <option value="ENGAGED">Engaged</option>
              <option value="OFFLINE">Offline</option>
            </select>
          </div>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { label: 'Total Agents', value: AGENTS.length, icon: Users },
            { label: 'Active', value: AGENTS.filter((a) => a.status === 'ACTIVE').length, icon: Activity },
            { label: 'Engaged', value: AGENTS.filter((a) => a.status === 'ENGAGED').length, icon: Shield },
            { label: 'Avg. Success', value: '97.8%', icon: Activity },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="bg-neutral-900/30 border border-white/5 p-4 flex items-center gap-4"
            >
              <stat.icon size={20} className="text-gold/50" />
              <div>
                <div className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                  {stat.label}
                </div>
                <div className="font-display text-xl text-white">{stat.value}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAgents.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} delay={0.4} />
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-neutral-500 font-mono text-sm">
              No agents found matching your criteria
            </div>
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
}
