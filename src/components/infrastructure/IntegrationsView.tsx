import React, { useState } from 'react';
import {
  Cpu,
  Globe,
  Mail,
  Database,
  Server,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Play,
  RotateCcw,
  ExternalLink,
  Shield,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const IntegrationsView: React.FC = () => {
  const { addNotification } = useApp();

  const [testingService, setTestingService] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<Record<string, string>>({});
  const [selectedModal, setSelectedModal] = useState<string | null>(null);

  const handleTestConnection = async (serviceKey: string) => {
    setTestingService(serviceKey);
    await new Promise(r => setTimeout(r, 700));
    setTestingService(null);
    setTestResult(prev => ({
      ...prev,
      [serviceKey]: 'Connection Verified (Latency: 14ms)'
    }));
    addNotification('Integration Test Passed', `Connection to ${serviceKey} verified successfully.`, 'success');
  };

  const integrations = [
    {
      id: 'wordpress',
      name: 'WordPress Website',
      status: 'Connected (Simulated)',
      badge: 'Existing Webhook',
      icon: Globe,
      description: 'Career form submission hook connected to existing company WordPress install without plugin overhead.',
      details: {
        endpoint: 'https://company.internal/api/v1/integrations/wordpress/submit',
        method: 'POST (HMAC-SHA256 Signed)',
        eventTypes: ['form_submission', 'candidate_inquiry'],
        retryPolicy: '3 attempts with exponential backoff',
        lastPayload: '24 minutes ago',
        errorCount: '0 in last 30 days'
      }
    },
    {
      id: 'email',
      name: 'Company Email Gateway (IMAP/SMTP)',
      status: 'Connected (Simulated)',
      badge: 'TLS Authenticated',
      icon: Mail,
      description: 'Monitors inbound inquiries to jobs@company.com and delivers authorized automated candidate notifications.',
      details: {
        imapHost: 'imap.company.internal:993 (SSL/TLS)',
        smtpHost: 'smtp.company.internal:587 (STARTTLS)',
        mailbox: 'jobs@company.com',
        syncInterval: 'Real-time (IMAP IDLE)',
        lastSync: 'Just now (12s ago)',
        errorCount: '0 delivery failures'
      }
    },
    {
      id: 'ollama',
      name: 'Ollama Inference Engine',
      status: 'Connected (Simulated)',
      badge: 'Local Port 11434',
      icon: Cpu,
      description: 'Self-hosted inference service running local open-weights Qwen3 8B model with zero external network egress.',
      details: {
        endpoint: 'http://127.0.0.1:11434/api/generate',
        model: 'qwen3:8b-instruct-q4_K_M',
        quantization: '4-bit (GGUF format)',
        averageSpeed: '42 tokens/second',
        memoryFootprint: '5.8 GB VRAM / RAM'
      }
    },
    {
      id: 'postgres',
      name: 'PostgreSQL 16 Database',
      status: 'Connected (Simulated)',
      badge: 'Isolated Container',
      icon: Database,
      description: 'Dedicated relational database housing applicant records, conversations, audit trails, and vector embeddings.',
      details: {
        host: 'postgres-recruitment:5432',
        database: 'recruitment_intelligence',
        schemaVersion: 'v2.4.1 (14 migrations applied)',
        recordCount: '1,284 applicants • 4,890 messages',
        storageUsed: '4.2 GB / 50 GB allocated'
      }
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
          Platform Integrations
        </h1>
        <p className="text-xs sm:text-sm text-[#77817A]">
          Connected services overview, WordPress webhooks, local Ollama engine, and infrastructure isolation
        </p>
      </div>

      {/* Mandatory Client Infrastructure Preservation Notice */}
      <div className="p-4 rounded-2xl bg-[#E9F1EB] border border-[#D2E2D6] text-xs text-[#202923] flex items-center gap-3">
        <Shield className="w-5 h-5 text-[#527563] shrink-0" />
        <p>
          <strong>Technical Deployment Standard:</strong> Production deployment requires an approved technical audit and deployment plan. Existing services, databases, containers, networks, and volumes must be preserved.
        </p>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((item) => {
          const Icon = item.icon;
          const isTestingThis = testingService === item.id;
          const result = testResult[item.id];

          return (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#E9F1EB] text-[#527563] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#202923] font-heading text-sm">{item.name}</h3>
                      <span className="text-[10px] text-[#59846A] font-semibold">{item.status}</span>
                    </div>
                  </div>

                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F0F3F0] text-[#77817A] font-medium border border-[#E8ECE8]">
                    {item.badge}
                  </span>
                </div>

                <p className="text-xs text-[#77817A] leading-relaxed">
                  {item.description}
                </p>

                {result && (
                  <div className="p-2 bg-[#E9F1EB] rounded-lg text-[11px] text-[#527563] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{result}</span>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E8ECE8] flex items-center justify-between">
                <button
                  onClick={() => setSelectedModal(item.id)}
                  className="text-xs font-semibold text-[#527563] hover:underline"
                >
                  View Details & Endpoints
                </button>

                <button
                  onClick={() => handleTestConnection(item.id)}
                  disabled={isTestingThis}
                  className="px-3 py-1.5 bg-[#F0F3F0] hover:bg-[#E8ECE8] text-[#202923] text-xs font-semibold rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isTestingThis ? 'Testing...' : 'Test Connection'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Existing Infrastructure Comparison Panel */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <h3 className="font-bold text-sm text-[#202923] font-heading">
          Coexistence with Existing Infrastructure
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8] space-y-2">
            <span className="font-bold text-[#59846A] uppercase text-[10px] tracking-wider block">
              Existing Services (Unmodified & Preserved)
            </span>
            <ul className="space-y-1.5 text-[#4A554E]">
              <li>• WordPress Production Website (PHP 8.2 / Nginx)</li>
              <li>• Primary MariaDB / MySQL Database (Port 3306)</li>
              <li>• Cloudflare Tunnel & Domain SSL Ingress</li>
              <li>• Existing Customer Portals & CMS Workloads</li>
            </ul>
          </div>

          <div className="p-4 bg-[#E9F1EB]/50 rounded-xl border border-[#D2E2D6] space-y-2">
            <span className="font-bold text-[#527563] uppercase text-[10px] tracking-wider block">
              New Recruitment Services (Containerized)
            </span>
            <ul className="space-y-1.5 text-[#4A554E]">
              <li>• FastAPI Asynchronous Application Service (Port 8000)</li>
              <li>• Isolated PostgreSQL 16 Storage (Port 5432)</li>
              <li>• Local Ollama Daemon (Port 11434 with Qwen3 8B)</li>
              <li>• Open WebUI Administrative Workspace (Port 8080)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {selectedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <h3 className="text-base font-bold text-[#202923] font-heading">
                Integration Specifications
              </h3>
              <button
                onClick={() => setSelectedModal(null)}
                className="p-1 rounded text-[#77817A] hover:bg-[#F0F3F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {Object.entries(
                integrations.find(i => i.id === selectedModal)?.details || {}
              ).map(([k, v]) => (
                <div key={k} className="p-2.5 bg-[#F7F8F6] rounded-xl flex items-center justify-between">
                  <span className="font-semibold text-[#77817A] capitalize">{k.replace(/([A-Z])/g, ' $1')}:</span>
                  <span className="font-mono text-[#202923] font-medium">{String(v)}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedModal(null)}
                className="px-4 py-2 bg-[#527563] text-white rounded-xl font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
