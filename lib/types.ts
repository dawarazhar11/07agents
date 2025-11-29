export interface Agent {
  id: string;
  codename: string;
  role: string;
  status: 'ACTIVE' | 'STANDBY' | 'ENGAGED' | 'OFFLINE';
  clearance: string;
  description: string;
  fullDescription?: string;
  stats: {
    int: number;
    ops: number;
    stealth: number;
  };
  capabilities?: string[];
  lastMission?: string;
  deployedAt?: string;
  uptime?: number;
}

export interface Mission {
  id: string;
  name: string;
  agent: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  startTime: string;
  endTime?: string;
  description: string;
  progress: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
  message: string;
  source: string;
}
