# 🔫 MI6 CORTEX - Neural Agent Command Center

A full-fledged James Bond / MI6-inspired Next.js web application for deploying and managing AI agents. Features cinematic spy aesthetics with gold accents, animated intro sequences, real-time terminal logs, and comprehensive agent management.

![Clearance](https://img.shields.io/badge/Clearance-Level%205-gold)
![Status](https://img.shields.io/badge/Status-Operational-brightgreen)
![Framework](https://img.shields.io/badge/Framework-Next.js%2015-black)

## ✨ Features

### Pages
- **Command Center** (`/`) - Main dashboard with hero section, stats, and agent overview
- **Agents Registry** (`/agents`) - Browse and search all operatives with filtering
- **Agent Dossier** (`/agents/[id]`) - Detailed view of individual agents with full stats
- **Missions Control** (`/missions`) - Track all operations with status filtering
- **Deploy Agent** (`/deploy`) - Multi-step wizard to deploy new AI agents

### Design Elements
- 🎬 **Cinematic Intro Sequence** - Biometric scan animation with typewriter text
- 🖥️ **Live Terminal Log** - Floating console with random system messages
- ✨ **Gold & Black Theme** - Luxury spy aesthetic with gold (#D4AF37) accents
- 📊 **Animated Stats** - Progress bars and metrics with smooth animations
- 🎯 **Scanning Effects** - Card hover states with vertical scan animations
- 🔠 **Custom Typography** - Jost (display) + JetBrains Mono (code)
- 🌫️ **Film Grain Overlay** - Subtle texture for cinematic feel

### Components
- `Header` - Responsive navigation with status indicators
- `Footer` - System status and encryption badges
- `IntroSequence` - Animated biometric scan intro
- `AgentCard` - Agent preview with stats visualization
- `MissionCard` - Mission tracking with progress bars
- `StatCard` - Animated metric displays
- `TerminalLog` - Real-time system log simulation

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to access the Command Center.

## 📁 Project Structure

```
mi6-cortex/
├── app/
│   ├── page.tsx              # Command Center (home)
│   ├── layout.tsx            # Root layout with fonts
│   ├── globals.css           # Global styles & animations
│   ├── agents/
│   │   ├── page.tsx          # Agents listing
│   │   └── [id]/page.tsx     # Agent detail view
│   ├── missions/
│   │   └── page.tsx          # Missions control
│   └── deploy/
│       └── page.tsx          # Deploy new agent wizard
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── IntroSequence.tsx
│   ├── AgentCard.tsx
│   ├── MissionCard.tsx
│   ├── StatCard.tsx
│   └── TerminalLog.tsx
├── lib/
│   ├── types.ts              # TypeScript interfaces
│   └── data.ts               # Mock data for agents/missions
├── package.json
├── next.config.ts
├── tsconfig.json
└── postcss.config.mjs
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Jost, JetBrains Mono

## 🎨 Customization

### Theme Colors
Update CSS variables in `app/globals.css`:

```css
:root {
  --gold: #D4AF37;
  --gold-light: #E8C868;
  --gold-dark: #A68B2B;
  --black: #050505;
  --green-terminal: #22C55E;
}
```

### Adding New Agents
Edit `lib/data.ts`:

```typescript
export const AGENTS: Agent[] = [
  {
    id: "007",
    codename: "YOUR_AGENT",
    role: "Special Operations",
    status: "ACTIVE",
    clearance: "LEVEL 5",
    description: "Your agent description",
    stats: { int: 95, ops: 90, stealth: 85 },
    // ...
  },
];
```

## 🚢 Deployment

### Vercel (Recommended)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Manual
```bash
npm run build
vercel --prod
```

## 📋 Routes

| Route | Description |
|-------|-------------|
| `/` | Command Center - Main dashboard |
| `/agents` | Agent Registry - Browse all operatives |
| `/agents/[id]` | Agent Dossier - Detailed agent view |
| `/missions` | Mission Control - Operations tracking |
| `/deploy` | Deploy Agent - Create new operative |

## 🔐 Security Notice

This is a demonstration project. For production use:
- Implement proper authentication
- Add role-based access control
- Secure API endpoints
- Enable HTTPS

---

*"The name's Agent. AI Agent."*

© 2025 MI6 CORTEX DIVISION. UNAUTHORIZED ACCESS IS TREASON.
