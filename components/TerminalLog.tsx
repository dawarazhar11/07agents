'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { TERMINAL_LOGS } from '@/lib/data';

export default function TerminalLog() {
  const [logs, setLogs] = useState([
    '> SYSTEM INITIALIZED...',
    '> CONNECTING TO NEURAL NET...',
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLog = `> ${TERMINAL_LOGS[Math.floor(Math.random() * TERMINAL_LOGS.length)]}`;
      setLogs((prev) => [...prev.slice(-4), newLog]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black/90 backdrop-blur border border-white/10 p-4 rounded-sm shadow-2xl w-80">
      <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
        <div className="flex items-center gap-2 text-white/60 text-xs uppercase font-bold tracking-widest">
          <Terminal size={12} />
          Sys.Log
        </div>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
        </div>
      </div>
      
      <div className="font-mono text-[10px] md:text-xs text-green-500/80 leading-relaxed">
        {logs.map((log, i) => (
          <motion.div
            key={`${log}-${i}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            {log}
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="h-3 w-1.5 bg-green-500 inline-block ml-1"
        />
      </div>
    </div>
  );
}
