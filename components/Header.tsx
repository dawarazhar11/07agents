'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Wifi, Menu, X, Shield } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Command' },
  { href: '/agents', label: 'Agents' },
  { href: '/missions', label: 'Missions' },
  { href: '/deploy', label: 'Deploy' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-0 w-full z-40 bg-black/80 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gold text-black flex items-center justify-center font-bold font-display text-xl rounded-sm group-hover:bg-white transition-colors">
            07
          </div>
          <span className="font-display text-xl tracking-[0.15em] font-bold text-white uppercase hidden sm:block">
            07 <span className="text-gold font-light">/ Agents</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`
                font-mono text-xs tracking-[0.2em] uppercase transition-colors relative py-2
                ${pathname === link.href ? 'text-gold' : 'text-neutral-400 hover:text-white'}
              `}
            >
              {link.label}
              {pathname === link.href && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Status indicators & Actions */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-6 text-xs font-mono tracking-widest text-neutral-400">
            <div className="flex items-center gap-2">
              <Globe size={14} className="text-gold" />
              <span className="hidden xl:inline">GLOBAL: SECURE</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi size={14} className="text-green-500 animate-pulse" />
              <span className="hidden xl:inline">UPLINK: ACTIVE</span>
            </div>
          </div>
          
          <div className="h-6 w-px bg-white/10" />
          
          <button className="px-4 py-2 border border-gold text-gold text-xs font-mono tracking-widest uppercase hover:bg-gold hover:text-black transition-all">
            Logout
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black/95 border-b border-white/10"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`
                    font-mono text-sm tracking-[0.2em] uppercase py-3 border-b border-white/5
                    ${pathname === link.href ? 'text-gold' : 'text-neutral-400'}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <Shield size={14} className={pathname === link.href ? 'text-gold' : 'text-neutral-600'} />
                    {link.label}
                  </div>
                </Link>
              ))}
              
              <div className="flex items-center gap-4 pt-4 text-xs font-mono text-neutral-500">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>SYSTEM ONLINE</span>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
