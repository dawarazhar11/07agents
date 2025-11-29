import { Agent, Mission } from './types';

export const AGENTS: Agent[] = [
  {
    id: "001",
    codename: "SPECTRE",
    role: "Deep Research & Recon",
    status: "ACTIVE",
    clearance: "LEVEL 5",
    description: "Autonomous data extraction and pattern recognition across encrypted networks.",
    fullDescription: "SPECTRE is our premier reconnaissance agent, designed for deep-dive intelligence operations. Equipped with advanced natural language understanding and multi-source data fusion capabilities, this agent excels at extracting actionable insights from vast amounts of unstructured data across the global information landscape.",
    stats: { int: 98, ops: 45, stealth: 90 },
    capabilities: ["Web Scraping", "Data Fusion", "Pattern Recognition", "Sentiment Analysis", "Multi-lingual Processing"],
    lastMission: "Operation Dark Mirror - Completed 2h ago",
    deployedAt: "2024-01-15",
    uptime: 99.97
  },
  {
    id: "002",
    codename: "GOLDFINGER",
    role: "Financial Operations",
    status: "STANDBY",
    clearance: "LEVEL 4",
    description: "High-frequency algorithmic trading and asset allocation strategies.",
    fullDescription: "GOLDFINGER specializes in financial intelligence and market operations. With real-time market analysis capabilities and predictive modeling, this agent monitors global financial systems, identifies opportunities, and executes complex trading strategies with precision timing.",
    stats: { int: 92, ops: 60, stealth: 75 },
    capabilities: ["Algorithmic Trading", "Risk Assessment", "Market Analysis", "Portfolio Optimization", "Fraud Detection"],
    lastMission: "Operation Golden Hour - Completed 6h ago",
    deployedAt: "2024-02-20",
    uptime: 98.45
  },
  {
    id: "003",
    codename: "SKYFALL",
    role: "Cybersecurity & Defense",
    status: "ENGAGED",
    clearance: "LEVEL 5",
    description: "Real-time threat detection and counter-measure deployment.",
    fullDescription: "SKYFALL is our frontline defense agent, constantly monitoring network perimeters and system integrity. Equipped with advanced anomaly detection and automated response capabilities, this agent neutralizes threats before they can compromise critical assets.",
    stats: { int: 88, ops: 95, stealth: 100 },
    capabilities: ["Threat Detection", "Intrusion Prevention", "Vulnerability Scanning", "Incident Response", "Forensic Analysis"],
    lastMission: "Operation Firewall - In Progress",
    deployedAt: "2024-01-08",
    uptime: 99.99
  },
  {
    id: "004",
    codename: "VESPER",
    role: "Social Engineering",
    status: "OFFLINE",
    clearance: "LEVEL 3",
    description: "Natural language negotiation and psychological profiling.",
    fullDescription: "VESPER excels in human-centric operations, leveraging advanced psychological models and conversational AI to analyze, predict, and influence human behavior. This agent is instrumental in negotiations, interviews, and social reconnaissance operations.",
    stats: { int: 94, ops: 30, stealth: 98 },
    capabilities: ["Psychological Profiling", "Negotiation", "Sentiment Analysis", "Behavioral Prediction", "Interview Simulation"],
    lastMission: "Operation Charm Offensive - Scheduled maintenance",
    deployedAt: "2024-03-01",
    uptime: 95.20
  },
  {
    id: "005",
    codename: "THUNDERBALL",
    role: "Heavy Operations",
    status: "ACTIVE",
    clearance: "LEVEL 5",
    description: "Large-scale data processing and computational warfare.",
    fullDescription: "THUNDERBALL handles the most demanding computational tasks in our arsenal. From breaking encryption to processing petabytes of surveillance data, this agent brings overwhelming computational force to bear on the most challenging problems.",
    stats: { int: 85, ops: 100, stealth: 60 },
    capabilities: ["Cryptanalysis", "Big Data Processing", "Distributed Computing", "Signal Processing", "Code Breaking"],
    lastMission: "Operation Iron Cloud - Completed 12h ago",
    deployedAt: "2024-01-20",
    uptime: 99.85
  },
  {
    id: "006",
    codename: "MOONRAKER",
    role: "Satellite Operations",
    status: "ACTIVE",
    clearance: "LEVEL 5",
    description: "Global surveillance and communications interception.",
    fullDescription: "MOONRAKER operates in the realm of signals intelligence, monitoring global communications networks and satellite systems. This agent provides real-time geospatial intelligence and communication intercepts critical to ongoing operations worldwide.",
    stats: { int: 90, ops: 80, stealth: 95 },
    capabilities: ["SIGINT Collection", "Geospatial Analysis", "Communication Intercept", "Satellite Control", "RF Analysis"],
    lastMission: "Operation Eye in Sky - Active",
    deployedAt: "2024-02-10",
    uptime: 99.92
  }
];

export const MISSIONS: Mission[] = [
  {
    id: "M001",
    name: "Operation Dark Mirror",
    agent: "SPECTRE",
    status: "COMPLETED",
    priority: "HIGH",
    startTime: "2025-01-15T08:00:00Z",
    endTime: "2025-01-15T14:30:00Z",
    description: "Deep reconnaissance of target network infrastructure",
    progress: 100
  },
  {
    id: "M002",
    name: "Operation Firewall",
    agent: "SKYFALL",
    status: "IN_PROGRESS",
    priority: "CRITICAL",
    startTime: "2025-01-15T10:00:00Z",
    description: "Active threat neutralization in Sector 7",
    progress: 78
  },
  {
    id: "M003",
    name: "Operation Golden Hour",
    agent: "GOLDFINGER",
    status: "COMPLETED",
    priority: "MEDIUM",
    startTime: "2025-01-14T09:00:00Z",
    endTime: "2025-01-14T18:00:00Z",
    description: "Market analysis and strategic positioning",
    progress: 100
  },
  {
    id: "M004",
    name: "Operation Eye in Sky",
    agent: "MOONRAKER",
    status: "IN_PROGRESS",
    priority: "HIGH",
    startTime: "2025-01-15T00:00:00Z",
    description: "Continuous satellite surveillance operation",
    progress: 45
  },
  {
    id: "M005",
    name: "Operation Iron Cloud",
    agent: "THUNDERBALL",
    status: "COMPLETED",
    priority: "HIGH",
    startTime: "2025-01-14T20:00:00Z",
    endTime: "2025-01-15T04:00:00Z",
    description: "Large-scale data processing and analysis",
    progress: 100
  }
];

export const TERMINAL_LOGS = [
  "Scanning global networks...",
  "Decrypting payload 0x4F...",
  "Intercepting signal...",
  "Optimizing neural weights...",
  "Threat detected in Sector 7...",
  "Protocol 007 engaged...",
  "Uploading intel to HQ...",
  "Firewall integrity check...",
  "Satellite uplink established...",
  "Biometric scan complete...",
  "Encryption layer 3 bypassed...",
  "Agent handshake verified...",
];
