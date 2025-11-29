'use client';

import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Shield,
  Activity,
  Clock,
  Target,
  Zap,
  Eye,
  Cpu,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AGENTS } from '@/lib/data';

export default function AgentDetailPage() {
  const params = useParams();
  const agent = AGENTS.find((a) => a.id === params.id);

  if (!agent) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">AGENT NOT FOUND</h1>
          <p className="text-neutral-500 mb-8">The requested operative does not exist in our records.</p>
          <Link href="/agents" className="text-gold hover:underline">
            ← Return to Agent Registry
          </Link>
        </div>
      </div>
    );
  }

  const statusColors = {
    ACTIVE: 'bg-green-500',
    STANDBY: 'bg-amber-500',
    ENGAGED: 'bg-orange-500',
    OFFLINE: 'bg-red-500',
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />

      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/agents"
            className="inline-flex items-center gap-2 text-neutral-400 hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            <span className="font-mono text-xs tracking-widest uppercase">Back to Registry</span>
          </Link>
        </motion.div>

        {/* Agent Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="text-[10px] font-mono text-neutral-500 tracking-widest">
                  AGENT-{agent.id}
                </div>
                <div className={`w-2 h-2 rounded-full ${statusColors[agent.status]} animate-pulse`} />
                <span className="text-[10px] font-mono text-neutral-400 tracking-widest">
                  {agent.status}
                </span>
              </div>
              <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-gold">
                {agent.codename}
              </h1>
              <div className="text-lg text-neutral-400 mt-2">{agent.role}</div>
            </div>

            <div className="flex gap-3">
              <button className="bg-gold text-black font-display font-bold px-6 py-3 uppercase tracking-widest text-sm hover:bg-white transition-colors flex items-center gap-2">
                <Zap size={16} />
                Deploy
              </button>
              <button className="border border-white/20 text-white font-display px-6 py-3 uppercase tracking-widest text-sm hover:border-gold transition-colors">
                Edit
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Description */}
            <div className="bg-neutral-900/30 border border-white/10 p-8">
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-4 flex items-center gap-2">
                <Shield size={14} />
                Mission Profile
              </h2>
              <p className="text-neutral-300 leading-relaxed">{agent.fullDescription}</p>
            </div>

            {/* Capabilities */}
            <div className="bg-neutral-900/30 border border-white/10 p-8">
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6 flex items-center gap-2">
                <Cpu size={14} />
                Capabilities
              </h2>
              <div className="flex flex-wrap gap-3">
                {agent.capabilities?.map((cap) => (
                  <span
                    key={cap}
                    className="text-xs font-mono text-neutral-300 border border-white/10 px-4 py-2 hover:border-gold transition-colors"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-neutral-900/30 border border-white/10 p-8">
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6 flex items-center gap-2">
                <Activity size={14} />
                Performance Metrics
              </h2>
              <div className="space-y-6">
                {[
                  { label: 'Intelligence', value: agent.stats.int, color: 'bg-gold' },
                  { label: 'Operations', value: agent.stats.ops, color: 'bg-green-500' },
                  { label: 'Stealth', value: agent.stats.stealth, color: 'bg-blue-500' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-neutral-400">{stat.label}</span>
                      <span className="font-mono text-white">{stat.value}%</span>
                    </div>
                    <div className="h-2 bg-neutral-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.value}%` }}
                        transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                        className={`h-full ${stat.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-6"
          >
            {/* Quick Stats */}
            <div className="bg-neutral-900/30 border border-white/10 p-6 space-y-4">
              <h3 className="font-mono text-xs text-gold tracking-widest uppercase">Quick Stats</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <div className="flex items-center gap-2 text-neutral-400 text-sm">
                    <Lock size={14} />
                    <span>Clearance</span>
                  </div>
                  <span className="font-mono text-sm text-gold">{agent.clearance}</span>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <div className="flex items-center gap-2 text-neutral-400 text-sm">
                    <Clock size={14} />
                    <span>Deployed</span>
                  </div>
                  <span className="font-mono text-sm text-white">{agent.deployedAt}</span>
                </div>
                
                <div className="flex items-center justify-between py-2 border-b border-white/5">
                  <div className="flex items-center gap-2 text-neutral-400 text-sm">
                    <Activity size={14} />
                    <span>Uptime</span>
                  </div>
                  <span className="font-mono text-sm text-green-500">{agent.uptime}%</span>
                </div>
              </div>
            </div>

            {/* Last Mission */}
            <div className="bg-neutral-900/30 border border-white/10 p-6">
              <h3 className="font-mono text-xs text-gold tracking-widest uppercase mb-4 flex items-center gap-2">
                <Target size={14} />
                Last Mission
              </h3>
              <p className="text-sm text-neutral-300">{agent.lastMission}</p>
              <div className="flex items-center gap-2 mt-3 text-green-500 text-xs font-mono">
                <CheckCircle2 size={12} />
                <span>Success</span>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-neutral-900/30 border border-white/10 p-6 space-y-3">
              <h3 className="font-mono text-xs text-gold tracking-widest uppercase mb-4">Actions</h3>
              <button className="w-full border border-white/10 text-white font-mono text-xs tracking-widest uppercase py-3 hover:border-gold hover:text-gold transition-colors">
                View Mission History
              </button>
              <button className="w-full border border-white/10 text-white font-mono text-xs tracking-widest uppercase py-3 hover:border-gold hover:text-gold transition-colors">
                Download Dossier
              </button>
              <button className="w-full border border-red-500/30 text-red-500 font-mono text-xs tracking-widest uppercase py-3 hover:border-red-500 transition-colors">
                Decommission Agent
              </button>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
