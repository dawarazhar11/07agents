'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crosshair,
  Cpu,
  Shield,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ChevronRight,
  Lock,
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const AGENT_TEMPLATES = [
  {
    id: 'research',
    name: 'Research Agent',
    codename: 'SPECTRE-CLASS',
    description: 'Deep web intelligence gathering and pattern analysis',
    icon: Cpu,
    capabilities: ['Data Extraction', 'Pattern Recognition', 'Multi-source Fusion'],
    clearance: 'LEVEL 4',
  },
  {
    id: 'security',
    name: 'Security Agent',
    codename: 'SKYFALL-CLASS',
    description: 'Real-time threat detection and counter-measures',
    icon: Shield,
    capabilities: ['Threat Detection', 'Intrusion Prevention', 'Forensic Analysis'],
    clearance: 'LEVEL 5',
  },
  {
    id: 'operations',
    name: 'Operations Agent',
    codename: 'THUNDERBALL-CLASS',
    description: 'Heavy computational tasks and data processing',
    icon: Zap,
    capabilities: ['Big Data Processing', 'Cryptanalysis', 'Distributed Computing'],
    clearance: 'LEVEL 5',
  },
];

export default function DeployPage() {
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [agentName, setAgentName] = useState('');
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployComplete, setDeployComplete] = useState(false);

  const handleDeploy = async () => {
    setIsDeploying(true);
    // Simulate deployment
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setIsDeploying(false);
    setDeployComplete(true);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedTemplate(null);
    setAgentName('');
    setDeployComplete(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Header />

      <main className="pt-32 pb-20 px-6 max-w-4xl mx-auto">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 text-gold font-mono text-sm tracking-[0.4em] uppercase mb-4">
            <Crosshair size={16} />
            <span>Agent Deployment</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            Deploy New Agent
          </h1>
          <p className="text-neutral-400 max-w-xl mx-auto">
            Initialize a new neural operative for your mission requirements. Select a template,
            configure parameters, and deploy.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-4">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm
                  ${
                    step >= s
                      ? 'bg-gold text-black'
                      : 'border border-white/20 text-neutral-500'
                  }
                `}
              >
                {step > s ? <CheckCircle2 size={16} /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`w-16 h-px ${step > s ? 'bg-gold' : 'bg-white/20'}`}
                />
              )}
            </div>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {/* Step 1: Select Template */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6 text-center">
                Step 1: Select Agent Template
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {AGENT_TEMPLATES.map((template) => (
                  <motion.div
                    key={template.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`
                      relative bg-neutral-900/30 border p-6 cursor-pointer transition-all
                      ${
                        selectedTemplate === template.id
                          ? 'border-gold'
                          : 'border-white/10 hover:border-white/30'
                      }
                    `}
                  >
                    {selectedTemplate === template.id && (
                      <div className="absolute top-3 right-3">
                        <CheckCircle2 size={18} className="text-gold" />
                      </div>
                    )}

                    <template.icon size={32} className="text-gold mb-4" />
                    <h3 className="font-display text-lg font-bold mb-1">{template.name}</h3>
                    <div className="text-[10px] font-mono text-gold tracking-widest mb-3">
                      {template.codename}
                    </div>
                    <p className="text-sm text-neutral-400 mb-4">{template.description}</p>

                    <div className="flex flex-wrap gap-1">
                      {template.capabilities.slice(0, 2).map((cap) => (
                        <span
                          key={cap}
                          className="text-[10px] font-mono text-neutral-500 border border-white/10 px-2 py-0.5"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] font-mono text-neutral-500">
                      <Lock size={10} />
                      <span>{template.clearance}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => selectedTemplate && setStep(2)}
                  disabled={!selectedTemplate}
                  className={`
                    flex items-center gap-2 px-8 py-4 font-display font-bold uppercase tracking-widest text-sm transition-all
                    ${
                      selectedTemplate
                        ? 'bg-gold text-black hover:bg-white'
                        : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    }
                  `}
                >
                  Continue
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Configure */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6 text-center">
                Step 2: Configure Agent
              </h2>

              <div className="max-w-md mx-auto space-y-6">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-500 tracking-widest uppercase mb-2">
                    Agent Codename
                  </label>
                  <input
                    type="text"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value.toUpperCase())}
                    placeholder="e.g. PHOENIX"
                    className="w-full bg-neutral-900/50 border border-white/10 px-4 py-4 font-mono text-lg text-gold placeholder:text-neutral-600 focus:border-gold focus:outline-none transition-colors uppercase"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-neutral-500 tracking-widest uppercase mb-2">
                    Initial Clearance
                  </label>
                  <select className="w-full bg-neutral-900/50 border border-white/10 px-4 py-4 font-mono text-white focus:border-gold focus:outline-none cursor-pointer">
                    <option>LEVEL 3</option>
                    <option>LEVEL 4</option>
                    <option>LEVEL 5</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-neutral-500 tracking-widest uppercase mb-2">
                    Priority
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['LOW', 'MEDIUM', 'HIGH'].map((p) => (
                      <button
                        key={p}
                        className="border border-white/10 py-3 font-mono text-xs tracking-widest hover:border-gold hover:text-gold transition-colors"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="border border-white/20 text-white px-8 py-4 font-display uppercase tracking-widest text-sm hover:border-gold transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => agentName && setStep(3)}
                  disabled={!agentName}
                  className={`
                    flex items-center gap-2 px-8 py-4 font-display font-bold uppercase tracking-widest text-sm transition-all
                    ${
                      agentName
                        ? 'bg-gold text-black hover:bg-white'
                        : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    }
                  `}
                >
                  Continue
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Deploy */}
          {step === 3 && !deployComplete && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <h2 className="font-mono text-xs text-gold tracking-widest uppercase mb-6">
                Step 3: Confirm & Deploy
              </h2>

              <div className="max-w-md mx-auto bg-neutral-900/30 border border-white/10 p-8 mb-8">
                <div className="text-6xl font-display font-bold text-gold mb-4">{agentName}</div>
                <div className="text-sm text-neutral-400 mb-6">
                  {AGENT_TEMPLATES.find((t) => t.id === selectedTemplate)?.codename}
                </div>

                <div className="space-y-2 text-left">
                  <div className="flex justify-between py-2 border-b border-white/5 text-sm">
                    <span className="text-neutral-500">Template</span>
                    <span className="text-white">
                      {AGENT_TEMPLATES.find((t) => t.id === selectedTemplate)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/5 text-sm">
                    <span className="text-neutral-500">Clearance</span>
                    <span className="text-gold">LEVEL 5</span>
                  </div>
                  <div className="flex justify-between py-2 text-sm">
                    <span className="text-neutral-500">Status</span>
                    <span className="text-green-500">Ready for Deployment</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mb-8 text-amber-500 text-sm">
                <AlertTriangle size={16} />
                <span>This action requires LEVEL 5 clearance</span>
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setStep(2)}
                  disabled={isDeploying}
                  className="border border-white/20 text-white px-8 py-4 font-display uppercase tracking-widest text-sm hover:border-gold transition-colors disabled:opacity-50"
                >
                  Back
                </button>
                <button
                  onClick={handleDeploy}
                  disabled={isDeploying}
                  className="flex items-center gap-2 bg-gold text-black px-8 py-4 font-display font-bold uppercase tracking-widest text-sm hover:bg-white transition-all disabled:opacity-75"
                >
                  {isDeploying ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Deploying...
                    </>
                  ) : (
                    <>
                      <Zap size={16} />
                      Deploy Agent
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* Deploy Complete */}
          {deployComplete && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-green-500/20 flex items-center justify-center"
              >
                <CheckCircle2 size={48} className="text-green-500" />
              </motion.div>

              <h2 className="font-display text-4xl font-bold text-gold mb-4">{agentName}</h2>
              <p className="text-neutral-400 mb-2">Successfully Deployed</p>
              <div className="text-xs font-mono text-green-500 tracking-widest uppercase mb-8">
                Agent Online • All Systems Operational
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={resetForm}
                  className="border border-white/20 text-white px-8 py-4 font-display uppercase tracking-widest text-sm hover:border-gold transition-colors"
                >
                  Deploy Another
                </button>
                <button className="bg-gold text-black px-8 py-4 font-display font-bold uppercase tracking-widest text-sm hover:bg-white transition-all">
                  View Agent
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
