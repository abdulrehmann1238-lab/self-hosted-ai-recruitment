import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  Server,
  Cpu,
  Lock,
  Workflow,
  Sparkles,
  Inbox,
  CheckCircle2,
  Database,
  ExternalLink,
  ChevronRight,
  Activity,
  Layers,
  Users,
  Eye,
  Sliders,
  Send,
  HelpCircle,
  HardDrive,
  Globe,
  Terminal,
  FileText
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  // Interactive selected states
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [selectedArchNode, setSelectedArchNode] = useState<string>('fastapi');
  
  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Minimal loading sequence
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + 25;
      });
    }, 120);

    return () => clearInterval(timer);
  }, []);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setFormError('Please complete all required fields.');
      return;
    }
    if (!contactEmail.includes('@') || !contactEmail.includes('.')) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  const stages = [
    {
      num: '01',
      title: 'Applicant Submits Application',
      subtitle: 'Career Form Intake',
      description: 'Candidate submits their resume, contact info, and cover note via your existing WordPress careers page or inbound email.',
      detail: 'No need to migrate your website. Applications flow via lightweight webhooks directly to your private recruitment service.'
    },
    {
      num: '02',
      title: 'WordPress Dispatches Payload',
      subtitle: 'HMAC Webhook Transmission',
      description: 'Your web server signs and transmits the application payload over encrypted local or tunnel network to the FastAPI backend.',
      detail: 'Existing WordPress forms continue to operate without alteration. Data is received securely with cryptographic signature validation.'
    },
    {
      num: '03',
      title: 'Local AI Processes & Classifies',
      subtitle: 'Ollama Qwen3 8B Inference',
      description: 'The locally hosted LLM extracts candidate skills, checks experience against job criteria, and scores alignment without cloud egress.',
      detail: 'Runs entirely on your Ubuntu server hardware. Zero applicant resumes or personally identifiable data ever leave your infrastructure.'
    },
    {
      num: '04',
      title: 'Communications Coordinated',
      subtitle: 'Automated Acknowledgment & Sync',
      description: 'System verifies duplicate history, enforces communication opt-out rules, and queues customized receipt confirmation emails.',
      detail: 'Immediate opt-out enforcement ensures compliance. If an applicant requests suppression, all automated emails are blocked instantly.'
    },
    {
      num: '05',
      title: 'Administrator Reviews & Controls',
      subtitle: 'Human-in-the-Loop Oversight',
      description: 'Hiring managers review classifications, take over high-priority conversations, edit knowledge context, or pause automations.',
      detail: 'AI assists but human recruiters hold final authority. One click takes over any conversation or pauses automation globally.'
    }
  ];

  const archNodes: Record<string, { title: string; category: string; description: string; spec: string; preserved: boolean }> = {
    wordpress: {
      title: 'WordPress Website',
      category: 'Existing Infrastructure',
      description: 'Your existing company website running career forms. Stays 100% active and untouched.',
      spec: 'PHP 8.2 / Nginx / Apache',
      preserved: true
    },
    mariadb: {
      title: 'Existing MariaDB / MySQL',
      category: 'Existing Infrastructure',
      description: 'Houses your current website content, customer tables, and WordPress posts. Completely preserved and isolated.',
      spec: 'MariaDB 10.11 / Port 3306',
      preserved: true
    },
    ubuntu: {
      title: 'Ubuntu Server Host',
      category: 'Existing Infrastructure',
      description: 'Your company-owned bare metal or VPS running the host OS and Docker daemon.',
      spec: 'Ubuntu 24.04 LTS / 64-bit Linux',
      preserved: true
    },
    tunnel: {
      title: 'Cloudflare Tunnel / Ingress',
      category: 'Existing Infrastructure',
      description: 'Zero-trust secure inbound network tunnel allowing outside applications without exposing public ports.',
      spec: 'Cloudflared daemon / TLS 1.3',
      preserved: true
    },
    fastapi: {
      title: 'FastAPI Backend Engine',
      category: 'New Recruitment Service',
      description: 'High-performance asynchronous Python service handling applicant ingestion, duplicate detection, and workflow rules.',
      spec: 'Python 3.12 / Uvicorn ASGI / Port 8000',
      preserved: false
    },
    postgres: {
      title: 'PostgreSQL 16 Database',
      category: 'New Recruitment Service',
      description: 'Dedicated relational storage for applicant profiles, conversations, audit trails, and vector embeddings.',
      spec: 'PostgreSQL 16 / Port 5432 / Isolated Volume',
      preserved: false
    },
    ollama: {
      title: 'Ollama Inference Engine',
      category: 'New Recruitment Service',
      description: 'Locally deployed open-source inference server running Qwen3 8B with zero cloud telemetry or subscription fees.',
      spec: 'Ollama Daemon / 127.0.0.1:11434 / Qwen3 8B',
      preserved: false
    },
    openwebui: {
      title: 'Open WebUI AI Workspace',
      category: 'New Recruitment Service',
      description: 'Integrated interactive local AI workspace allowing recruiters to test prompts, query candidate context, and run ad-hoc tasks.',
      spec: 'Open WebUI / Port 8080 / Local Auth',
      preserved: false
    },
    email: {
      title: 'IMAP & SMTP Email Gateway',
      category: 'New Recruitment Service',
      description: 'Monitors inbound inquiries to jobs@ and delivers automated candidate confirmations via company mail servers.',
      spec: 'TLS Authenticated / Anti-Spam Compliant',
      preserved: false
    },
    dashboard: {
      title: 'Administrative Platform',
      category: 'New Recruitment Service',
      description: 'The centralized web control plane for candidate triage, communication oversight, workflows, and health monitoring.',
      spec: 'React / Vite / Tailwind UI',
      preserved: false
    }
  };

  const capabilities = [
    {
      icon: Users,
      title: 'Intelligent Applicant Processing',
      description: 'Automatically ingest and validate candidate submissions from web forms and email, parsing resumes and checking past records in seconds.'
    },
    {
      icon: Cpu,
      title: 'Private Local AI Inference',
      description: 'Run Qwen3 8B locally on Ollama without external API keys or recurring per-token fees. Resumes and applicant data never leave your server.'
    },
    {
      icon: Inbox,
      title: 'Centralized Communications',
      description: 'Consolidate all candidate email threads into a single interface with instant context, message history, and AI-assisted drafting.'
    },
    {
      icon: Workflow,
      title: 'Human-Controlled Automation',
      description: 'Configure automated acknowledgments, status follow-ups, and reminders. Take over any thread or pause all automation globally at any time.'
    },
    {
      icon: FileText,
      title: 'Editable Knowledge Base',
      description: 'Feed company policies, job descriptions, FAQs, and tone guidelines directly into the local model to ensure accurate, context-aware responses.'
    },
    {
      icon: Sparkles,
      title: 'Integrated Open WebUI Workspace',
      description: 'Directly access an interactive AI chat interface inside the dashboard to summarize applicants, compare candidates, or experiment with prompts.'
    },
    {
      icon: Activity,
      title: 'Full Infrastructure Observability',
      description: 'Monitor container resource usage, Ollama health, queue backlogs, and email delivery status with automatic failure queueing.'
    },
    {
      icon: Shield,
      title: 'Enterprise Security & Audit',
      description: 'Complete immutable audit trails for every automated action, status update, opt-out request, and administrative login.'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F8F6] flex flex-col items-center justify-center p-4 select-none">
        <div className="flex flex-col items-center space-y-6 max-w-xs w-full text-center">
          {/* Animated geometric mark */}
          <div className="relative w-12 h-12 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-[#527563]/20 rounded-xl" />
            <div className="w-8 h-8 rounded-lg bg-[#527563] text-white flex items-center justify-center font-heading font-bold text-lg shadow-sm animate-pulse">
              R
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-sm font-bold text-[#202923] font-heading tracking-tight">
              Recruitment Intelligence Platform
            </h1>
            <p className="text-xs text-[#77817A]">
              Preparing your workspace
            </p>
          </div>

          {/* Minimal progress line */}
          <div className="w-full h-1 bg-[#E8ECE8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#527563] transition-all duration-200 ease-out"
              style={{ width: `${loadProgress}%` }}
            />
          </div>

          <div className="flex items-center gap-2 text-[11px] text-[#9BA39D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#59846A] animate-ping" />
            <span>Initializing simulated local environment</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8F6] text-[#202923] flex flex-col font-sans selection:bg-[#E9F1EB] selection:text-[#527563]">
      {/* Top Navigation Bar */}
      <nav className="h-20 border-b border-[#E8ECE8] bg-white/80 backdrop-blur-md sticky top-0 z-40 px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#527563] text-white flex items-center justify-center font-heading font-bold text-base shadow-sm">
            R
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-sm text-[#202923] tracking-tight">
              Recruitment Intelligence Platform
            </span>
            <span className="text-[10px] text-[#77817A] tracking-wider uppercase font-medium">
              Self-Hosted AI Recruitment SaaS
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-medium text-[#4A554E]">
          <a href="#how-it-works" className="hover:text-[#202923] transition-colors">How It Works</a>
          <a href="#architecture" className="hover:text-[#202923] transition-colors">Infrastructure</a>
          <a href="#capabilities" className="hover:text-[#202923] transition-colors">Capabilities</a>
          <a href="#privacy" className="hover:text-[#202923] transition-colors">Privacy & Control</a>
          <a href="#contact" className="hover:text-[#202923] transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
          >
            <span>Enter Interactive Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-32 px-6 lg:px-12 max-w-7xl mx-auto w-full overflow-hidden">
        {/* Subtle animated background vector nodes */}
        <div className="absolute inset-0 pointer-events-none opacity-40 -z-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <circle cx="24" cy="24" r="1" fill="#799887" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Animated network lines */}
            <path
              d="M 100,100 Q 400,300 700,150 T 1200,400"
              fill="none"
              stroke="#527563"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.35"
            />
            <path
              d="M 200,450 Q 600,200 950,500"
              fill="none"
              stroke="#799887"
              strokeWidth="1"
              strokeDasharray="6 6"
              opacity="0.25"
            />
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E9F1EB] border border-[#D2E2D6] text-xs font-medium text-[#527563]">
              <span className="w-2 h-2 rounded-full bg-[#59846A] animate-pulse" />
              <span>Self-Hosted Local AI • Zero Cloud Egress • Qwen3 8B</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#202923] font-heading tracking-tight leading-[1.15]">
              Recruitment operations, <br className="hidden sm:inline" />
              <span className="text-[#527563]">intelligently connected.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#77817A] max-w-xl leading-relaxed">
              One secure workspace to manage applications, understand applicant inquiries, coordinate communications, and automate routine recruitment workflows — powered by AI running on your own infrastructure.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Explore the Platform</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#architecture"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#F0F3F0] border border-[#E8ECE8] text-[#202923] text-sm font-semibold transition-all"
              >
                <span>See How It Works</span>
              </a>
            </div>

            {/* Micro proof points */}
            <div className="pt-6 border-t border-[#E8ECE8] grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="text-lg font-bold text-[#202923] font-heading tabular-nums">1,284</p>
                <p className="text-xs text-[#77817A]">Applicants Managed</p>
              </div>
              <div>
                <p className="text-lg font-bold text-[#527563] font-heading">0% Egress</p>
                <p className="text-xs text-[#77817A]">Private Local Inference</p>
              </div>
              <div>
                <p className="text-lg font-bold text-[#202923] font-heading">100%</p>
                <p className="text-xs text-[#77817A]">Human-in-the-Loop</p>
              </div>
            </div>
          </div>

          {/* Hero Right: Live Miniature Dashboard Preview */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-[#E8ECE8] shadow-2xl p-5 space-y-4 relative overflow-hidden transition-all hover:border-[#D0DFE7]">
              {/* Header inside preview */}
              <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#B85F5B]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#B88748]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#59846A]" />
                  <span className="text-[11px] font-semibold text-[#77817A] ml-2">
                    recruitment.internal:8000
                  </span>
                </div>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#E9F1EB] text-[#527563] text-[10px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#59846A] animate-pulse" />
                  <span>Ollama: Qwen3 8B</span>
                </div>
              </div>

              {/* Stats in preview */}
              <div className="grid grid-cols-3 gap-2">
                <div className="p-2.5 rounded-xl bg-[#F7F8F6] border border-[#E8ECE8]">
                  <p className="text-[10px] text-[#77817A]">Total</p>
                  <p className="text-sm font-bold text-[#202923] tabular-nums">1,284</p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#E9F1EB]/50 border border-[#D2E2D6]">
                  <p className="text-[10px] text-[#527563]">AI Processed</p>
                  <p className="text-sm font-bold text-[#527563] tabular-nums">47 today</p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FFF9F2] border border-[#F2D7B3]">
                  <p className="text-[10px] text-[#B88748]">Review</p>
                  <p className="text-sm font-bold text-[#B88748] tabular-nums">8 pending</p>
                </div>
              </div>

              {/* Live recent applicant card in preview */}
              <div className="p-3 rounded-xl bg-[#F0F3F0] border border-[#E8ECE8] space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#527563] text-white flex items-center justify-center text-[10px] font-bold">
                      SM
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#202923]">Sarah Mitchell</p>
                      <p className="text-[10px] text-[#77817A]">Marketing Coordinator</p>
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E9F1EB] text-[#527563] font-semibold">
                    Strong Match (94%)
                  </span>
                </div>

                <div className="p-2 bg-white rounded-lg text-[11px] text-[#4A554E] border border-[#E8ECE8] flex items-center justify-between">
                  <span className="truncate">"Thank you for reaching out. Your application is..."</span>
                  <span className="text-[9px] text-[#59846A] font-semibold shrink-0 ml-2">Sent (Ollama)</span>
                </div>
              </div>

              {/* Processing Pipeline Preview Strip */}
              <div className="p-2.5 rounded-xl bg-[#F7F8F6] border border-[#E8ECE8] flex items-center justify-between text-[11px] text-[#77817A]">
                <div className="flex items-center gap-2">
                  <Workflow className="w-3.5 h-3.5 text-[#527563]" />
                  <span>WordPress Intake Pipeline</span>
                </div>
                <span className="text-[10px] text-[#59846A] font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Operational
                </span>
              </div>

              {/* Click through hint */}
              <div 
                onClick={() => navigate('/dashboard')}
                className="text-center pt-1 text-xs font-semibold text-[#527563] hover:underline cursor-pointer flex items-center justify-center gap-1"
              >
                <span>Click to launch full interactive dashboard</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section className="border-y border-[#E8ECE8] bg-white py-8 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-around gap-6 text-center">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#202923]">
            <Server className="w-4 h-4 text-[#527563]" />
            <span>Self-Hosted AI (Ollama)</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#202923]">
            <Lock className="w-4 h-4 text-[#527563]" />
            <span>Private Company Infrastructure</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#202923]">
            <Sliders className="w-4 h-4 text-[#527563]" />
            <span>Human-Controlled Automation</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#202923]">
            <Database className="w-4 h-4 text-[#527563]" />
            <span>Centralized PostgreSQL Records</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs font-medium text-[#202923]">
            <Layers className="w-4 h-4 text-[#527563]" />
            <span>Open Architecture & Extensibility</span>
          </div>
        </div>
      </section>

      {/* Section 5.6: How it Works */}
      <section id="how-it-works" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-[#527563] uppercase tracking-wider">
            Operational Lifecycle
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202923] font-heading">
            How Applications Flow Through the Platform
          </h2>
          <p className="text-sm text-[#77817A]">
            From the moment a candidate applies on your existing website to automated acknowledgment, local AI analysis, and recruiter review.
          </p>
        </div>

        {/* 5-stage interactive cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stages.map((stage, idx) => {
            const isSelected = selectedStage === idx;
            return (
              <div
                key={idx}
                onClick={() => setSelectedStage(idx)}
                className={`p-5 rounded-2xl border text-left cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-white border-[#527563] shadow-md ring-1 ring-[#527563]'
                    : 'bg-white/60 border-[#E8ECE8] hover:bg-white hover:border-[#D0DFE7]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-[#527563]">{stage.num}</span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-[#527563]" />
                  )}
                </div>
                <h3 className="text-sm font-bold text-[#202923] font-heading mb-1">{stage.title}</h3>
                <span className="text-[11px] font-semibold text-[#799887] block mb-2">{stage.subtitle}</span>
                <p className="text-xs text-[#77817A] leading-relaxed">{stage.description}</p>
              </div>
            );
          })}
        </div>

        {/* Selected Stage Detail Flyout */}
        <div className="mt-8 p-6 bg-[#E9F1EB]/50 border border-[#D2E2D6] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#527563] uppercase tracking-wider block mb-1">
              Stage {stages[selectedStage].num} Technical Implementation
            </span>
            <p className="text-sm font-semibold text-[#202923]">
              {stages[selectedStage].detail}
            </p>
          </div>
          <button
            onClick={() => navigate('/pipeline')}
            className="px-4 py-2 bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold rounded-xl shadow-xs shrink-0 transition-all cursor-pointer"
          >
            Inspect Live Pipeline
          </button>
        </div>
      </section>

      {/* Section 5.7: Infrastructure Architecture (High Priority) */}
      <section id="architecture" className="py-20 px-6 lg:px-12 bg-white border-y border-[#E8ECE8]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-[#527563] uppercase tracking-wider">
              Deployment Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202923] font-heading">
              Preserving Existing Infrastructure While Adding AI Intelligence
            </h2>
            <p className="text-sm text-[#77817A]">
              Designed to integrate seamlessly into your current Ubuntu server and Docker environment without disrupting your WordPress website or MariaDB database.
            </p>
          </div>

          {/* Architecture Visual Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Existing Infrastructure Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-3 rounded-xl bg-[#F0F3F0] border border-[#E8ECE8] flex items-center justify-between">
                <span className="text-xs font-bold text-[#202923] uppercase tracking-wider">
                  Existing Infrastructure (Preserved)
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#59846A]/10 text-[#59846A]">
                  Zero Downtime
                </span>
              </div>

              {['wordpress', 'mariadb', 'ubuntu', 'tunnel'].map((nodeKey) => {
                const node = archNodes[nodeKey];
                const isSelected = selectedArchNode === nodeKey;
                return (
                  <div
                    key={nodeKey}
                    onClick={() => setSelectedArchNode(nodeKey)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-white border-[#527563] shadow-sm ring-1 ring-[#527563]'
                        : 'bg-[#F7F8F6] border-[#E8ECE8] hover:bg-white hover:border-[#D9DFD9]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#202923]">{node.title}</span>
                      <span className="text-[10px] text-[#59846A] font-semibold bg-[#E9F1EB] px-2 py-0.5 rounded-full">
                        Preserved
                      </span>
                    </div>
                    <p className="text-xs text-[#77817A] mt-1">{node.description}</p>
                    <span className="text-[10px] font-mono text-[#9BA39D] block mt-2">{node.spec}</span>
                  </div>
                );
              })}
            </div>

            {/* Connecting Bridge Illustration */}
            <div className="lg:col-span-2 hidden lg:flex flex-col items-center justify-center py-20 space-y-6">
              <div className="w-10 h-10 rounded-full bg-[#E9F1EB] text-[#527563] flex items-center justify-center shadow-xs">
                <ArrowRight className="w-5 h-5" />
              </div>
              <div className="text-center px-2">
                <span className="text-[10px] font-bold text-[#77817A] uppercase tracking-wider block">
                  Isolated Network
                </span>
                <span className="text-[11px] text-[#9BA39D] block mt-0.5">
                  Internal Docker Bridge
                </span>
              </div>
            </div>

            {/* New Recruitment Platform Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-3 rounded-xl bg-[#E9F1EB] border border-[#D2E2D6] flex items-center justify-between">
                <span className="text-xs font-bold text-[#527563] uppercase tracking-wider">
                  New Recruitment Platform (Deployed)
                </span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#527563] text-white">
                  Local Stack
                </span>
              </div>

              {['fastapi', 'postgres', 'ollama', 'openwebui', 'email', 'dashboard'].map((nodeKey) => {
                const node = archNodes[nodeKey];
                const isSelected = selectedArchNode === nodeKey;
                return (
                  <div
                    key={nodeKey}
                    onClick={() => setSelectedArchNode(nodeKey)}
                    className={`p-4 rounded-xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-white border-[#527563] shadow-sm ring-1 ring-[#527563]'
                        : 'bg-[#F7F8F6] border-[#E8ECE8] hover:bg-white hover:border-[#D9DFD9]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#202923]">{node.title}</span>
                      <span className="text-[10px] text-[#527563] font-semibold bg-[#E9F1EB] px-2 py-0.5 rounded-full">
                        New Service
                      </span>
                    </div>
                    <p className="text-xs text-[#77817A] mt-1">{node.description}</p>
                    <span className="text-[10px] font-mono text-[#9BA39D] block mt-2">{node.spec}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Architecture Preservation Callout */}
          <div className="p-5 bg-[#F7F8F6] rounded-2xl border border-[#E8ECE8] flex items-center gap-4 text-xs text-[#77817A]">
            <Shield className="w-5 h-5 text-[#527563] shrink-0" />
            <p>
              <strong className="text-[#202923]">Client Architecture Principle:</strong> Production deployment requires an approved technical audit and deployment plan. Existing services, databases, containers, networks, and volumes must be preserved.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5.8: Platform Capabilities */}
      <section id="capabilities" className="py-20 px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-bold text-[#527563] uppercase tracking-wider">
            Enterprise Capabilities
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202923] font-heading">
            Purpose-Built for Self-Hosted Recruitment Operations
          </h2>
          <p className="text-sm text-[#77817A]">
            Every module was engineered around the client's explicit requirements for local inference, human oversight, and data sovereignty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {capabilities.map((cap, cIdx) => {
            const Icon = cap.icon;
            return (
              <div
                key={cIdx}
                className="p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs hover:shadow-md hover:border-[#D0DFE7] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#E9F1EB] text-[#527563] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#202923] font-heading mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-[#77817A] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 5.9: Privacy and Control */}
      <section id="privacy" className="py-20 px-6 lg:px-12 bg-white border-y border-[#E8ECE8]">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <span className="text-xs font-bold text-[#527563] uppercase tracking-wider">
            Data Sovereignty & Compliance
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202923] font-heading">
            Your infrastructure. Your data. Your control.
          </h2>
          <p className="text-sm sm:text-base text-[#77817A] max-w-2xl mx-auto leading-relaxed">
            By running Ollama and Qwen3 8B locally on your own hardware, candidate resumes, sensitive personal information, and internal recruiting policies never leave your network boundaries.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left pt-6">
            <div className="p-6 rounded-2xl bg-[#F7F8F6] border border-[#E8ECE8] space-y-2">
              <Lock className="w-5 h-5 text-[#527563]" />
              <h3 className="text-sm font-bold text-[#202923] font-heading">Zero Cloud AI Dependency</h3>
              <p className="text-xs text-[#77817A] leading-relaxed">
                Operates without external API subscriptions, usage limits, or cloud model latency spikes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F7F8F6] border border-[#E8ECE8] space-y-2">
              <Shield className="w-5 h-5 text-[#527563]" />
              <h3 className="text-sm font-bold text-[#202923] font-heading">Immediate Opt-Out Enforcement</h3>
              <p className="text-xs text-[#77817A] leading-relaxed">
                If an applicant requests no further automated communications, all workflows are suppressed instantly.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#F7F8F6] border border-[#E8ECE8] space-y-2">
              <Sliders className="w-5 h-5 text-[#527563]" />
              <h3 className="text-sm font-bold text-[#202923] font-heading">Full Human Takeover</h3>
              <p className="text-xs text-[#77817A] leading-relaxed">
                AI provides drafts and classification. Human recruiters retain the final approval and sending power.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5.10: Final CTA */}
      <section className="py-20 px-6 lg:px-12 max-w-4xl mx-auto text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202923] font-heading">
          See the entire recruitment workflow in action.
        </h2>
        <p className="text-sm sm:text-base text-[#77817A] max-w-xl mx-auto leading-relaxed">
          Explore how applications, AI processing, applicant communications, and administrator controls come together in one connected workspace.
        </p>
        <div className="pt-2">
          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-sm font-bold shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            <span>Enter Interactive Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Section 5.11: Footer with Functional Contact Form */}
      <footer id="contact" className="bg-[#FFFFFF] border-t border-[#E8ECE8] py-16 px-6 lg:px-12 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Brand & info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#527563] text-white flex items-center justify-center font-heading font-bold text-sm">
                R
              </div>
              <span className="font-heading font-bold text-base text-[#202923]">
                Recruitment Intelligence Platform
              </span>
            </div>
            <p className="text-xs text-[#77817A] max-w-sm leading-relaxed">
              Proprietary Self-Hosted AI Recruitment & Communications SaaS. Built with local Ollama inference, FastAPI, PostgreSQL, and seamless WordPress integration.
            </p>
            <div className="text-[11px] text-[#9BA39D] pt-4 border-t border-[#E8ECE8]">
              © 2026 Recruitment Intelligence Platform. All rights reserved. Self-Hosted Enterprise Edition.
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-2 text-xs">
            <h4 className="font-bold text-[#202923] uppercase tracking-wider text-[11px] mb-3">
              Platform Modules
            </h4>
            <div className="flex flex-col space-y-2 text-[#77817A]">
              <span onClick={() => navigate('/dashboard')} className="hover:text-[#202923] cursor-pointer">Admin Dashboard</span>
              <span onClick={() => navigate('/applicants')} className="hover:text-[#202923] cursor-pointer">Applicants Directory</span>
              <span onClick={() => navigate('/pipeline')} className="hover:text-[#202923] cursor-pointer">Application Pipeline</span>
              <span onClick={() => navigate('/conversations')} className="hover:text-[#202923] cursor-pointer">Centralized Inbox</span>
              <span onClick={() => navigate('/ai-workspace')} className="hover:text-[#202923] cursor-pointer">Open WebUI Workspace</span>
              <span onClick={() => navigate('/health')} className="hover:text-[#202923] cursor-pointer">System Observability</span>
            </div>
          </div>

          {/* Functional Demo Contact Form */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-bold text-[#202923] uppercase tracking-wider text-[11px]">
              Request Product Evaluation
            </h4>
            {formSubmitted ? (
              <div className="p-4 bg-[#E9F1EB] rounded-xl border border-[#D2E2D6] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#527563]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Evaluation Request Received</span>
                </div>
                <p className="text-xs text-[#4A554E]">
                  Thank you, {contactName}. Your inquiry has been recorded in the platform demo log.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-2.5 text-xs">
                {formError && (
                  <p className="text-xs text-[#B85F5B] bg-[#FFF3F3] p-2 rounded-lg border border-[#F2C7C7]">
                    {formError}
                  </p>
                )}
                <div>
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Full name *"
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-lg text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563]"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Work email *"
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-lg text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563]"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={contactCompany}
                    onChange={(e) => setContactCompany(e.target.value)}
                    placeholder="Company name"
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-lg text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563]"
                  />
                </div>
                <div>
                  <textarea
                    rows={2}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Deployment requirements or questions *"
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-lg text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-[#527563] hover:bg-[#436152] text-white font-semibold transition-all shadow-xs cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
