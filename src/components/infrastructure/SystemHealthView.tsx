import React, { useState } from 'react';
import {
  Activity,
  Server,
  Cpu,
  HardDrive,
  AlertTriangle,
  CheckCircle2,
  Play,
  RotateCcw,
  Clock,
  ShieldCheck,
  RefreshCw,
  Archive,
  Terminal
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useApp } from '../../context/AppContext';

export const SystemHealthView: React.FC = () => {
  const {
    servicesHealth,
    simulateAiOutage,
    restoreAiService,
    addNotification
  } = useApp();

  const [timeFilter, setTimeFilter] = useState<'1h' | '24h' | '7d'>('1h');
  const [backupRunning, setBackupRunning] = useState(false);
  const [recoveryCheckRunning, setRecoveryCheckRunning] = useState(false);

  const ollamaService = servicesHealth.find(s => s.id === 'srv-005');
  const isOllamaOnline = ollamaService?.status === 'Operational';

  // Resource telemetry mock data
  const metricsData1h = [
    { time: '05:00', cpu: 14, mem: 42, inference: 8 },
    { time: '05:15', cpu: 18, mem: 44, inference: 12 },
    { time: '05:30', cpu: 22, mem: 46, inference: 24 },
    { time: '05:45', cpu: 16, mem: 45, inference: 15 },
    { time: '06:00', cpu: 18, mem: 45, inference: 18 }
  ];

  const metricsData24h = [
    { time: '12am', cpu: 10, mem: 40, inference: 4 },
    { time: '4am', cpu: 12, mem: 41, inference: 6 },
    { time: '8am', cpu: 26, mem: 52, inference: 38 },
    { time: '12pm', cpu: 34, mem: 58, inference: 48 },
    { time: '4pm', cpu: 28, mem: 54, inference: 40 },
    { time: '8pm', cpu: 16, mem: 45, inference: 14 }
  ];

  const metricsData7d = [
    { time: 'Mon', cpu: 24, mem: 50, inference: 35 },
    { time: 'Tue', cpu: 28, mem: 54, inference: 42 },
    { time: 'Wed', cpu: 26, mem: 52, inference: 38 },
    { time: 'Thu', cpu: 32, mem: 58, inference: 46 },
    { time: 'Fri', cpu: 22, mem: 48, inference: 30 },
    { time: 'Sat', cpu: 14, mem: 42, inference: 12 },
    { time: 'Sun', cpu: 12, mem: 40, inference: 8 }
  ];

  const currentMetrics = timeFilter === '1h' ? metricsData1h : timeFilter === '24h' ? metricsData24h : metricsData7d;

  const handleRunBackup = async () => {
    setBackupRunning(true);
    await new Promise(r => setTimeout(r, 1200));
    setBackupRunning(false);
    addNotification('Backup Completed', 'Snapshot pg_dump_recruitment_20261128.sql.gz stored securely.', 'success');
  };

  const handleRecoveryCheck = async () => {
    setRecoveryCheckRunning(true);
    await new Promise(r => setTimeout(r, 900));
    setRecoveryCheckRunning(false);
    addNotification('Recovery Readiness Verified', 'All 8 container health checks and storage volumes verified.', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Outage Simulation Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
            System Observability & Monitoring
          </h1>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Real-time container metrics, Ollama health, error resilience, and automated failure recovery
          </p>
        </div>

        {/* The Mandatory Interactive Outage Simulation Toggle */}
        <button
          onClick={() => isOllamaOnline ? simulateAiOutage() : restoreAiService()}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-all cursor-pointer ${
            isOllamaOnline
              ? 'bg-[#FFF3F3] hover:bg-[#FFE6E6] border border-[#F2C7C7] text-[#B85F5B]'
              : 'bg-[#527563] hover:bg-[#436152] text-white'
          }`}
        >
          {isOllamaOnline ? (
            <>
              <AlertTriangle className="w-4 h-4" />
              <span>Simulate AI Service Outage</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>Restore AI Service & Process Queue</span>
            </>
          )}
        </button>
      </div>

      {/* Outage State Banner */}
      {!isOllamaOnline && (
        <div className="p-4 rounded-2xl bg-[#FFF3F3] border border-[#F2C7C7] text-xs text-[#B85F5B] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>
              OLLAMA SERVICE SIMULATED OUTAGE: Application intake and WordPress webhooks continue functioning. Pending AI classification jobs are held in PostgreSQL queue.
            </span>
          </div>
          <button
            onClick={restoreAiService}
            className="px-3 py-1.5 bg-[#527563] text-white rounded-lg text-xs font-bold hover:bg-[#436152] shrink-0"
          >
            Restore Service
          </button>
        </div>
      )}

      {/* 8 Connected Service Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {servicesHealth.map((srv) => {
          const isOperational = srv.status === 'Operational';

          return (
            <div
              key={srv.id}
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between space-y-2 ${
                isOperational
                  ? 'bg-white border-[#E8ECE8] shadow-xs'
                  : 'bg-[#FFF3F3] border-[#F2C7C7]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-mono text-[#77817A] uppercase">{srv.type}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    isOperational
                      ? 'bg-[#E9F1EB] text-[#527563]'
                      : 'bg-[#FFF3F3] text-[#B85F5B] animate-pulse'
                  }`}>
                    {srv.status}
                  </span>
                </div>
                <h3 className="font-bold text-xs text-[#202923] font-heading truncate">{srv.name}</h3>
                <p className="text-[11px] text-[#77817A] line-clamp-2 mt-1 leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="pt-2 border-t border-[#E8ECE8] flex items-center justify-between text-[10px] text-[#9BA39D]">
                <span>Uptime: {srv.uptime}</span>
                <span className="font-mono">{srv.lastHealthCheck}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Resource Telemetry Chart */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#202923] font-heading">
              Server Resource Utilization & AI Inference Activity
            </h3>
            <p className="text-xs text-[#77817A]">
              Ubuntu host and container load telemetry
            </p>
          </div>

          <div className="flex items-center gap-1 bg-[#F0F3F0] p-1 rounded-lg text-xs self-start sm:self-auto">
            {(['1h', '24h', '7d'] as const).map(tf => (
              <button
                key={tf}
                onClick={() => setTimeFilter(tf)}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                  timeFilter === tf
                    ? 'bg-white text-[#202923] shadow-xs'
                    : 'text-[#77817A] hover:text-[#202923]'
                }`}
              >
                {tf === '1h' ? '1 Hour' : tf === '24h' ? '24 Hours' : '7 Days'}
              </button>
            ))}
          </div>
        </div>

        <div className="h-60 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentMetrics} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#77817A' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#77817A' }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#E8ECE8',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Area type="monotone" dataKey="cpu" name="CPU Load (%)" stroke="#527563" strokeWidth={2} fillOpacity={0.15} fill="#527563" />
              <Area type="monotone" dataKey="mem" name="Memory (%)" stroke="#799887" strokeWidth={2} fillOpacity={0.1} fill="#799887" />
              <Area type="monotone" dataKey="inference" name="Inference Ops/m" stroke="#B88748" strokeWidth={2} fillOpacity={0.1} fill="#B88748" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 pt-2 border-t border-[#E8ECE8] text-xs text-[#77817A]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#527563]" />
            <span>Host CPU (Avg: 18%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#799887]" />
            <span>Memory (Avg: 45%)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B88748]" />
            <span>AI Inference Token Load</span>
          </div>
        </div>
      </div>

      {/* Backup and Recovery Panel */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
          <div className="flex items-center gap-2.5">
            <Archive className="w-5 h-5 text-[#527563]" />
            <div>
              <h3 className="font-bold text-sm text-[#202923] font-heading">
                Backup & Disaster Recovery Management
              </h3>
              <p className="text-xs text-[#77817A]">
                Local PostgreSQL snapshot rotation and recovery verification
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRecoveryCheck}
              disabled={recoveryCheckRunning}
              className="px-3 py-1.5 bg-[#F0F3F0] hover:bg-[#E8ECE8] text-[#202923] text-xs font-semibold rounded-lg transition-colors"
            >
              {recoveryCheckRunning ? 'Verifying...' : 'Simulate Recovery Check'}
            </button>

            <button
              onClick={handleRunBackup}
              disabled={backupRunning}
              className="px-4 py-1.5 bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold rounded-lg shadow-xs transition-colors"
            >
              {backupRunning ? 'Running Backup...' : 'Run Backup Now'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
            <span className="text-[10px] text-[#77817A] uppercase font-bold block">Last Snapshot</span>
            <span className="font-semibold text-[#202923]">Today at 02:00 AM</span>
          </div>
          <div className="p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
            <span className="text-[10px] text-[#77817A] uppercase font-bold block">Frequency</span>
            <span className="font-semibold text-[#202923]">Daily Automated</span>
          </div>
          <div className="p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
            <span className="text-[10px] text-[#77817A] uppercase font-bold block">Retention</span>
            <span className="font-semibold text-[#202923]">30 Days Rolling</span>
          </div>
          <div className="p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
            <span className="text-[10px] text-[#77817A] uppercase font-bold block">Readiness</span>
            <span className="font-semibold text-[#59846A]">100% Tested</span>
          </div>
        </div>
      </div>
    </div>
  );
};
