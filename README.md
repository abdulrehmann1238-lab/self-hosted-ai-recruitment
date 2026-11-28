# Recruitment Intelligence Platform
### Self-Hosted AI Recruitment & Communications SaaS

A high-fidelity enterprise demonstration of a proprietary Self-Hosted AI Recruitment & Communications Platform.

The platform demonstrates how an enterprise can manage its entire applicant communication lifecycle through one centralized workspace powered by locally hosted AI, with **zero external cloud API egress**, **complete data privacy**, and **human-in-the-loop governance**.

---

## Key Features

- **Local AI Inference Engine**: Simulated integration with local Ollama running `Qwen3 8B` (4-bit quantized GGUF format).
- **FastAPI Backend Architecture**: Asynchronous webhook ingestion, duplicate detection, and event orchestration.
- **PostgreSQL Database Storage**: Dedicated relational storage for applicant profiles, conversations, audit trails, and vector embeddings.
- **Existing Infrastructure Preservation**: Seamless coexistence with existing WordPress career forms, MariaDB/MySQL, Ubuntu 24.04 server, and Cloudflare tunnels.
- **Application Intake Pipeline**: 7-stage connected processing pipeline (Received -> Validation -> Duplicate Check -> Record Created -> AI Classified -> Acknowledged -> Completed).
- **Centralized Communications Inbox**: 3-column email management with AI draft suggestions, human takeover mode, and immediate opt-out enforcement.
- **Configurable Workflows**: Multi-step triggers, delays, and a global pause engine.
- **Open WebUI AI Workspace**: Embedded workspace for candidate summarization and prompt experimentation.
- **System Observability & Outage Simulator**: Real-time service metrics, automated disaster recovery checks, and an interactive AI outage/recovery toggle.
- **6 Interactive Client Scenarios**: Pre-configured walkthroughs accessible directly from the top navigation bar.

---

## Tech Stack

- **Framework**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data Visualization**: Recharts
- **Routing**: React Router DOM (v7)
- **Deployment**: Netlify (pre-configured with `netlify.toml` and SPA redirect rules)

---

## Deploy to Netlify

This repository is ready to import into Netlify:

1. Connect your GitHub repository to Netlify.
2. Netlify will automatically detect settings from `netlify.toml`:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
   - **Node Version**: `20`
3. Single-Page Application (SPA) redirect rules (`/* -> /index.html 200`) are pre-configured to ensure clean routing on all pages.

---

## Local Development

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
