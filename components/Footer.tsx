'use client';

import { Lock, Shield, Activity } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black mt-20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gold text-black flex items-center justify-center font-bold font-display rounded-sm">
                07
              </div>
              <span className="font-display text-lg tracking-[0.15em] font-bold text-white uppercase">
                07 <span className="text-gold font-light">/ Agents</span>
              </span>
            </div>
            <p className="text-neutral-500 text-sm max-w-md leading-relaxed">
              Neural Agent Command Center for global intelligence operations. 
              Deploying autonomous AI operatives with precision and discretion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs tracking-widest text-gold uppercase mb-4">Operations</h4>
            <ul className="space-y-2">
              {['Command Center', 'Agent Roster', 'Active Missions', 'Deploy Agent'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-neutral-400 text-sm hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* System Status */}
          <div>
            <h4 className="font-mono text-xs tracking-widest text-gold uppercase mb-4">System Status</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-neutral-400">Neural Core: Online</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-neutral-400">Uplink: Secure</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-2 h-2 bg-gold rounded-full" />
                <span className="text-neutral-400">Agents: 6 Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <div className="flex items-center gap-2 text-neutral-500 text-xs font-mono tracking-widest">
            <Lock size={12} />
            <span>ENCRYPTED CONNECTION (AES-256)</span>
          </div>

          <div className="text-neutral-600 text-xs text-center font-light">
            &copy; 2025 07AGENTS DIVISION. UNAUTHORIZED ACCESS IS TREASON.
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-neutral-500 text-xs font-mono">
              <Shield size={12} />
              <span>LEVEL 5 CLEARANCE</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
