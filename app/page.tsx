'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Crosshair, Search, Globe, Activity, Users, Target, Cpu } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import IntroSequence from '@/components/IntroSequence';
import AgentCard from '@/components/AgentCard';
import TerminalLog from '@/components/TerminalLog';
import StatCard from '@/components/StatCard';
import { AGENTS } from '@/lib/data';
import Link from 'next/link';

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      {/* Intro Animation */}
      {!introComplete && <IntroSequence onComplete={() => setIntroComplete(true)} />}

      <Header />

      <main className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="relative mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: introComplete ? 1 : 0, x: introComplete ? 0 : -50 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="border-l-2 border-gold pl-6 md:pl-12"
          >
            <div className="flex items-center gap-3 text-gold font-mono text-sm tracking-[0.4em] uppercase mb-4">
              <Shield size={16} />
              <span>Top Secret // For Your Eyes Only</span>
            </div>

            <h1 className="font-display text-5xl md:text-8xl font-bold uppercase leading-[0.9] tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500">
              Project <br />
              Skyfall
            </h1>

            <p className="max-w-xl text-neutral-400 text-lg font-light leading-relaxed">
              Deploy autonomous neural agents for global intelligence gathering, algorithmic warfare, and secure data extraction.
            </p>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/deploy">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gold text-black font-display font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-white transition-colors flex items-center gap-2"
                >
                  <Crosshair size={18} />
                  Deploy New Agent
                </motion.button>
              </Link>

              <Link href="/agents">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border border-white/20 text-white font-display font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-white/5 transition-colors flex items-center gap-2"
                >
                  <Search size={18} />
                  Search Archives
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Decoration */}
          <div className="absolute top-0 right-0 -z-10 opacity-20 hidden lg:block">
            <div className="relative w-[600px] h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-l from-[#050505] to-transparent z-10" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.1)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
              <Globe
                size={400}
                strokeWidth={0.5}
                className="text-gold opacity-20 absolute right-10 top-10 animate-rotate-slow"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: introComplete ? 1 : 0, y: introComplete ? 0 : 20 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Active Agents" value="6" change="+2 this week" icon={Users} index={0} status="positive" />
            <StatCard label="Missions Today" value="347" change="+89" icon={Target} index={1} status="positive" />
            <StatCard label="Success Rate" value="98.4%" change="+0.3%" icon={Activity} index={2} status="positive" />
            <StatCard label="Neural Cores" value="12" change="Online" icon={Cpu} index={3} status="neutral" />
          </div>
        </motion.section>

        {/* Agents Grid Section */}
        <section>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: introComplete ? 1 : 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex items-end justify-between mb-12 border-b border-white/10 pb-4"
          >
            <h2 className="text-2xl font-display font-medium uppercase tracking-[0.2em]">
              Active Operatives
            </h2>
            <div className="flex items-center gap-2 text-gold font-mono text-xs">
              <Activity size={14} />
              <span className="animate-pulse">LIVE FEED</span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AGENTS.slice(0, 6).map((agent, index) => (
              <AgentCard key={agent.id} agent={agent} index={index} delay={introComplete ? 0.7 : 0} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: introComplete ? 1 : 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-12 text-center"
          >
            <Link href="/agents">
              <button className="border border-gold/30 text-gold font-mono text-xs tracking-widest uppercase px-8 py-4 hover:bg-gold hover:text-black transition-all">
                View All Agents →
              </button>
            </Link>
          </motion.div>
        </section>

        {/* Floating Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: introComplete ? 1 : 0, y: introComplete ? 0 : 100 }}
          transition={{ delay: 1, duration: 1 }}
          className="fixed bottom-6 right-6 z-30 hidden lg:block"
        >
          <TerminalLog />
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
