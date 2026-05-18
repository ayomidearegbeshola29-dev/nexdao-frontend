# NexDAO Frontend

> Next.js governance dashboard for NexDAO — live proposal feed, vote breakdown, quorum tracker, and treasury view.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Radix UI](https://img.shields.io/badge/Radix_UI-latest-FF4D4D)](https://www.radix-ui.com/)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?logo=reactquery)](https://tanstack.com/query)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Pages & Routes](#pages--routes)
- [Components](#components)
- [API Integration](#api-integration)
- [Design System](#design-system)
- [State Management](#state-management)
- [Wallet Integration](#wallet-integration)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

The NexDAO frontend is a feature-rich governance dashboard that allows DAO members to:

- **Browse proposals** — View all DAO proposals with live status indicators
- **Vote on proposals** — Cast votes using quadratic voting via Freighter wallet
- **Track quorum** — Monitor real-time quorum progress on active proposals
- **View treasury** — See DAO treasury balances and asset allocations
- **Manage members** — View member directory and voting power distribution
- **Create proposals** — Submit new governance proposals (coming soon)

### Project Status

| Component | Status | Issue |
|-----------|--------|-------|
| Dashboard | ✅ Complete | — |
| Proposals List | ✅ Complete | — |
| Proposal Detail | ✅ Complete | — |
| Voting UI | 🚧 In Progress | #3 |
| Treasury View | ✅ Complete | — |
| Member Directory | 🚧 In Progress | #3 |
| Create Proposal | 🚧 In Progress | #3 |
| Wallet Connect | 🚧 In Progress | #3 |
| Real-time Updates | 📋 Planned | #4 |
| Tests | 📋 Planned | — |

---

## Architecture

The frontend architecture follows a component-driven design with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js 14 (App Router)                │
│  ┌─────────────────────────────────────────────────────┐ │
│  │                   Layout (Root)                      │ │
│  │  ┌───────────────┐  ┌─────────────────────────────┐ │ │
│  │  │    Navbar      │  │       Main Content           │ │ │
│  │  │  - Logo        │  │  ┌───────────────────────┐  │ │ │
│  │  │  - Navigation  │  │  │  Page Content          │  │ │ │
│  │  │  - Wallet Btn  │  │  │  (Server/Client)       │  │ │ │
│  │  └───────────────┘  │  └───────────────────────┘  │ │ │
│  │                     │  ┌───────────────────────┐  │ │ │
│  │                     │  │  TanStack Query        │  │ │ │
│  │                     │  │  (Data Fetching)       │  │ │ │
│  │                     │  └───────────────────────┘  │ │ │
│  └─────────────────────┴─────────────────────────────┘ │ │
│  ┌─────────────────────────────────────────────────────┐ │
│  │         UI Component Library (Radix + shadcn)        │ │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────────┐  │ │
│  │  │Card  │ │Button│ │Badge │ │Tabs  │ │ Progress  │  │ │
│  │  └──────┘ └──────┘ └──────┘ └──────┘ └──────────┘  │ │
│  └─────────────────────────────────────────────────────┘ │
│  ┌─────────────────────────────────────────────────────┐ │
│  │              Backend API (REST)                       │ │
│  │  GET /api/proposals  POST /api/proposals/:id/vote    │ │
│  │  GET /api/treasury/balances  GET /api/members        │ │
│  └─────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Data Flow

```
Frontend ──REST──► Backend API ──► Soroban RPC ──► Stellar Network
    ▲                                                     │
    │                                                     │
    └────────────── SSE Events (Real-time) ◄──────────────┘
```

---

## Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| [Next.js](https://nextjs.org/) | React framework with App Router | 14.x |
| [TypeScript](https://www.typescriptlang.org/) | Type safety | 5.3+ |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling | 3.4 |
| [Radix UI](https://www.radix-ui.com/) | Accessible UI primitives | latest |
| [TanStack Query](https://tanstack.com/query) | Server state management | 5.x |
| [Lucide React](https://lucide.dev/) | Icon library | latest |
| [@stellar/stellar-sdk](https://github.com/stellar/stellar-sdk) | Stellar blockchain SDK | 12.x |
| [class-variance-authority](https://cva.style/) | Component variants | 0.7 |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Class merging utility | 2.x |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm 9+ or yarn or pnpm
- A Stellar testnet wallet (Freighter browser extension recommended)
- Backend API running (see [nexdao-backend](https://github.com/ayomidearegbeshola29-dev/nexdao-backend))

### Installation

```bash
# Clone the repository
git clone https://github.com/ayomidearegbeshola29-dev/nexdao-frontend.git
cd nexdao-frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_GOVERNANCE_CONTRACT_ID=
NEXT_PUBLIC_TREASURY_CONTRACT_ID=
```

---

## Project Structure

```
nexdao-frontend/
├── public/                      # Static assets
├── src/
│   ├── app/                     # Next.js App Router pages
│   │   ├── globals.css          # Global styles & Tailwind
│   │   ├── layout.tsx           # Root layout with providers
│   │   ├── page.tsx             # Dashboard home page
│   │   ├── proposals/
│   │   │   ├── page.tsx         # Proposals listing
│   │   │   └── [id]/
│   │   │       └── page.tsx     # Proposal detail page
│   │   ├── treasury/
│   │   │   └── page.tsx         # Treasury view
│   │   └── members/
│   │       └── page.tsx         # Members directory
│   ├── components/
│   │   ├── ui/                  # Reusable UI components
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── progress.tsx
│   │   │   └── tabs.tsx
│   │   └── layout/
│   │       └── Navbar.tsx       # Top navigation bar
│   ├── hooks/                   # Custom React hooks
│   ├── lib/
│   │   ├── api.ts               # API client & types
│   │   └── utils.ts             # Utility functions
│   ├── providers/
│   │   └── providers.tsx        # App providers (QueryClient, etc.)
│   └── types/
│       └── index.ts             # Shared TypeScript types
├── .env.example                 # Environment template
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies & scripts
```

---

## Pages & Routes

| Route | Component | Description | Status |
|-------|-----------|-------------|--------|
| `/` | DashboardPage | DAO overview with stats and active proposals | ✅ |
| `/proposals` | ProposalsPage | Filterable proposals list | ✅ |
| `/proposals/[id]` | ProposalDetailPage | Full proposal detail with voting | ✅ |
| `/treasury` | TreasuryPage | Treasury balances and assets | ✅ |
| `/members` | MembersPage | Member directory | 🚧 |

### Dashboard (`/`)

The dashboard provides a high-level overview of the DAO:
- **Stat cards** — Active proposals, total proposals, treasury value, members
- **Active proposals feed** — Quick-glance cards for each active proposal
- **Quorum progress** — Visual progress bars showing quorum attainment

### Proposals (`/proposals`)

Full proposal listing with filtering:
- **Tab-based filtering** — All, Active, Passed, Rejected
- **Proposal cards** — Title, description preview, status badge, vote breakdown
- **Quorum bar** — Visual representation of for/against votes

### Proposal Detail (`/proposals/[id]`)

Individual proposal view:
- Full description
- Vote breakdown with for/against percentages
- Quorum progress
- Vote action buttons (requires Freighter wallet)
- Metadata (proposer, created date, deadline)

### Treasury (`/treasury`)

DAO treasury management:
- Total portfolio value
- Individual asset cards with balance and USD value
- Spend proposal creation (coming soon)

---

## Components

### UI Components

The project uses a shadcn/ui-inspired component system built on Radix UI primitives:

| Component | Radix Primitive | Purpose |
|-----------|----------------|---------|
| `Button` | `@radix-ui/react-slot` | Action buttons with variants |
| `Card` | — | Content containers |
| `Badge` | — | Status indicators |
| `Progress` | `@radix-ui/react-progress` | Progress/quorum bars |
| `Tabs` | `@radix-ui/react-tabs` | Tab-based navigation |

### Layout Components

| Component | Purpose |
|-----------|---------|
| `Navbar` | Top navigation with links and wallet connect |

---

## API Integration

The frontend communicates with the backend REST API via a typed client in `src/lib/api.ts`:

```typescript
// Available API functions
getProposals()              // GET /api/proposals
getProposal(id)             // GET /api/proposals/:id
castVote(id, support, xdr) // POST /api/proposals/:id/vote
getTreasuryBalances()       // GET /api/treasury/balances
getMembers()                // GET /api/members
```

All data fetching is managed by TanStack Query:
- Automatic caching and background refetching
- 10-second polling interval for proposals
- 30-second polling interval for treasury
- Optimistic updates for vote mutations (coming soon)

---

## Design System

### Theme

The dashboard uses a dark-first design with CSS custom properties for theming:

```css
:root {
  --background: 222.2 84% 4.9%;      /* Near-black */
  --foreground: 210 40% 98%;          /* Near-white */
  --primary: 217.2 91.2% 59.8%;      /* Blue accent */
  --card: 222.2 84% 4.9%;            /* Same as background */
  --border: 217.2 32.6% 17.5%;       /* Subtle borders */
}
```

### Typography

- **Font**: Inter (system font stack fallback)
- **Scale**: 12px–30px across headings, body, and labels
- **Code**: Monospace font for addresses and values

### Status Colors

| Status | Badge Color |
|--------|-------------|
| Active | 🔵 Blue |
| Passed | 🟢 Green |
| Rejected | 🔴 Red |
| Executed | 🟣 Purple |

---

## State Management

| Concern | Solution |
|---------|----------|
| Server state | TanStack Query (React Query) |
| Wallet state | Freighter SDK (planned) |
| Form state | React controlled components |
| UI state | React local state / context |
| Route state | Next.js App Router |

---

## Wallet Integration

Wallet connection is powered by [Freighter](https://freighter.app/), the Stellar wallet browser extension:

- **Connect** — Request public key from Freighter
- **Sign** — Build and sign Soroban transactions in-browser
- **Submit** — Send signed XDR to backend for submission
- **Disconnect** — Clear wallet state

> **Note:** Full wallet integration is tracked in [Issue #3](https://github.com/ayomidearegbeshola29-dev/nexdao-frontend/issues/3).

---

## Testing

```bash
# Run unit tests (coming soon)
npm run test

# Run linting
npm run lint
```

---

## Deployment

### Build

```bash
npm run build
```

The build output is in `.next/` and can be deployed to any Node.js hosting:

- **Vercel** (recommended) — Zero-config deployment
- **Docker** — Multi-stage build with `standalone` output
- **Self-hosted** — Node.js server with `.next/` and `public/`

---

## Contributing

We welcome contributions! Please see our [Contributing Guidelines](https://github.com/ayomidearegbeshola29-dev/.github/blob/main/CONTRIBUTING.md) and [Code of Conduct](https://github.com/ayomidearegbeshola29-dev/.github/blob/main/CODE_OF_CONDUCT.md).

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Good First Issues

Check out our [issue tracker](https://github.com/ayomidearegbeshola29-dev/nexdao-frontend/issues) for `good-first-issue` labeled tasks.

---

## License

This project is [MIT](LICENSE) licensed — the governance layer every Stellar project deserves.

---

<p align="center">
  Built with ❤️ for the Stellar ecosystem
</p>
