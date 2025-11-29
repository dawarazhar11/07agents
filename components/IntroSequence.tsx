'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint } from 'lucide-react';

interface IntroSequenceProps {
  onComplete: () => void;
}

const TypewriterText = ({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    const startTimeout = setTimeout(() => {
      const timer = setInterval(() => {
        if (i < text.length) {
          setDisplayedText((prev) => prev + text.charAt(i));
          i++;
        } else {
          clearInterval(timer);
        }
      }, 30);
      return () => clearInterval(timer);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [text, delay]);

  return <span className={className}>{displayedText}</span>;
};

export default function IntroSequence({ onComplete }: IntroSequenceProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      onComplete();
    }, 4500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!show) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-gold font-mono"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 1, delay: 4, ease: 'easeInOut' }}
    >
      {/* Pulsing rings */}
      <div className="relative flex items-center justify-center mb-8">
        <motion.div
          className="absolute border border-gold rounded-full"
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{ width: 200, height: 200, opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: 1 }}
        />
        <motion.div
          className="absolute border border-gold/50 rounded-full"
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{ width: 250, height: 250, opacity: [0, 1, 0] }}
          transition={{ duration: 2, delay: 0.2, repeat: 1 }}
        />
        <motion.div
          className="absolute border border-gold/30 rounded-full"
          initial={{ width: 0, height: 0, opacity: 0 }}
          animate={{ width: 300, height: 300, opacity: [0, 0.5, 0] }}
          transition={{ duration: 2, delay: 0.4, repeat: 1 }}
        />
        <Fingerprint size={64} className="animate-pulse text-gold" />
      </div>

      {/* Text sequence */}
      <div className="space-y-2 text-center text-xs tracking-[0.3em]">
        <div>
          <TypewriterText text="INITIALIZING BIOMETRIC SCAN..." delay={500} />
        </div>
        <div>
          <TypewriterText text="IDENTITY CONFIRMED: 00-AGENT" delay={2000} className="text-green-500" />
        </div>
        <div>
          <TypewriterText text="ACCESS GRANTED. WELCOME BACK." delay={3000} />
        </div>
      </div>

      {/* Scanning line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent"
        initial={{ top: 0 }}
        animate={{ top: '100%' }}
        transition={{ duration: 2, repeat: 2, ease: 'linear' }}
      />
    </motion.div>
  );
}
