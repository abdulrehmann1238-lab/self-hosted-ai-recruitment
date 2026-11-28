import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  FilePlus,
  MessageSquare,
  Clock,
  Sparkles,
  AlertCircle,
  TrendingUp,
  ArrowRight,
  PauseCircle,
  PlayCircle,
  CheckCircle2,
  Workflow,
  Cpu,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Send,
  UserCheck
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { useApp } from '../../context/AppContext';

export const DashboardOverview: React.FC = () => {
  const navigate = useNavigate();
  const {
    applicants,
    conversations,
    applications,
    servicesHealth,
    auditLogs,
    globalAutomationPaused,
    toggleGlobalAutomation,
    simulateAiOutage,
    restoreAiService
  } = useApp();

  const [timeFilter, setTimeFilter] = useState<'7d' | '30d' | '90d'>('7d');
  const [selectedSourceSegment, setSelectedSourceSegment] = useState<string | null>(null);

  const ollamaService = servicesHealth.find(s => s.id === 'srv-005');
  const isOllamaOnline = ollamaService?.status === 'Operational';

  // Chart datasets
  const chartData7d = [
    { name: 'Mon', received: 12, processed: 12, pending: 0 },
    { name: 'Tue', received: 18, processed: 16, pending: 2 },
    { name: 'Wed', received: 15, processed: 15, pending: 0 },
    { name: 'Thu', received: 22, processed: 20, pending: 2 },
    { name: 'Fri', received: 14, processed: 14, pending: 0 },
    { name: 'Sat', received: 4, processed: 4, pending: 0 },
    { name: 'Sun', received: 1, processed: 1, pending: 0 }
  ];

  const chartData30d = [
    { name: 'Week 1', received: 64, processed: 61, pending: 3 },
    { name: 'Week 2', received: 82, processed: 78, pending: 4 },
    { name: 'Week 3', received: 95, processed: 92, pending: 3 },
    { name: 'Week 4', received: 86, processed: 84, pending: 2 }
  ];

  const chartData90d = [
    { name: 'Sep', received: 340, processed: 335, pending: 5 },
    { name: 'Oct', received: 410, processed: 402, pending: 8 },
    { name: 'Nov', received: 534, processed: 522, pending: 12 }
  ];

  const currentChartData = 
    timeFilter === '7d' ? chartData7d : 
    timeFilter === '30d' ? chartData30d : chartData90d;

  // Source donut data
  const sourceData = [
    { name: 'Website', value: 62, count: 796, color: '#527563' },
    { name: 'Email', value: 23, count: 295, color: '#799887' },
    { name: 'Referral', value: 10, count: 128, color: '#B88748' },
    { name: 'Other', value: 5, count: 65, color: '#9BA39D' }
  ];

  // 6 KPI cards
  const kpis = [
    {
      label: 'Total Applicants',
      value: '1,284',
      change: '+14% vs last mo',
      isPositive: true,
      icon: Users,
      color: 'text-[#202923]',
      bg: 'bg-white'
    },
    {
      label: 'New Applications',
      value: '86',
      change: '+8 this week',
      isPositive: true,
      icon: FilePlus,
      color: 'text-[#527563]',
      bg: 'bg-white'
    },
    {
      label: 'Active Conversations',
      value: '34',
      change: '4 need attention',
      isPositive: false,
      icon: MessageSquare,
      color: 'text-[#202923]',
      bg: 'bg-white'
    },
    {
      label: 'Pending Responses',
      value: '12',
      change: 'Avg wait: 18m',
      isPositive: true,
      icon: Clock,
      color: 'text-[#B88748]',
      bg: 'bg-white'
    },
    {
      label: 'AI-Processed Today',
      value: '47',
      change: '100% local Ollama',
      isPositive: true,
      icon: Sparkles,
      color: 'text-[#59846A]',
      bg: 'bg-white'
    },
    {
      label: 'Awaiting Review',
      value: '8',
      change: 'Recruiter action required',
      isPositive: false,
      icon: AlertCircle,
      color: 'text-[#B85F5B]',
      bg: 'bg-white'
    }
  ];

  // Recent 5 applicants
  const recentApplicants = applicants.slice(0, 5);

  // Recent 4 communications
  const recentConvs = conversations.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
              Good morning, Administrator
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E9F1EB] text-[#527563] font-medium hidden sm:inline">
              Super Admin
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Here's what's happening across your recruitment operations • Saturday, November 28, 2026
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate('/pipeline')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F0F3F0] hover:bg-[#E8ECE8] text-[#202923] text-xs font-semibold transition-all cursor-pointer"
          >
            <Workflow className="w-3.5 h-3.5 text-[#527563]" />
            <span>Simulate WP Application</span>
          </button>

          <button
            onClick={toggleGlobalAutomation}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition-all cursor-pointer ${
              globalAutomationPaused
                ? 'bg-[#FFF9F2] border border-[#F2D7B3] text-[#B88748] hover:bg-[#FFF3E5]'
                : 'bg-[#527563] hover:bg-[#436152] text-white'
            }`}
          >
            {globalAutomationPaused ? (
              <>
                <PlayCircle className="w-4 h-4" />
                <span>Resume Automations</span>
              </>
            ) : (
              <>
                <PauseCircle className="w-4 h-4" />
                <span>Pause All Automations</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 6 KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs hover:border-[#D0DFE7] transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-[#77817A] line-clamp-1">{kpi.label}</span>
                <Icon className={`w-4 h-4 ${kpi.color} opacity-80`} />
              </div>
              <div>
                <p className={`text-xl sm:text-2xl font-bold font-heading tabular-nums ${kpi.color}`}>
                  {kpi.value}
                </p>
                <p className="text-[10px] text-[#9BA39D] mt-1 font-medium truncate">
                  {kpi.change}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row: Activity Chart (8 cols) + Source Donut (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Application Activity Chart */}
        <div className="lg:col-span-8 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-[#202923] font-heading">
                Application Activity
              </h3>
              <p className="text-xs text-[#77817A]">
                Inbound submissions vs. local AI processed volume
              </p>
            </div>

            {/* Timeframe filters */}
            <div className="flex items-center gap-1 bg-[#F0F3F0] p-1 rounded-lg self-start sm:self-auto">
              {(['7d', '30d', '90d'] as const).map(tf => (
                <button
                  key={tf}
                  onClick={() => setTimeFilter(tf)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all ${
                    timeFilter === tf
                      ? 'bg-white text-[#202923] shadow-xs'
                      : 'text-[#77817A] hover:text-[#202923]'
                  }`}
                >
                  {tf === '7d' ? '7 Days' : tf === '30d' ? '30 Days' : '90 Days'}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={currentChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#527563" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#527563" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorProcessed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#799887" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#799887" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#77817A' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#77817A' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E8ECE8',
                    borderRadius: '8px',
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
                  }}
                />
                <Area type="monotone" dataKey="received" name="Received" stroke="#527563" strokeWidth={2} fillOpacity={1} fill="url(#colorReceived)" />
                <Area type="monotone" dataKey="processed" name="AI Processed" stroke="#799887" strokeWidth={2} fillOpacity={1} fill="url(#colorProcessed)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center gap-6 pt-2 border-t border-[#E8ECE8] text-xs text-[#77817A]">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#527563]" />
              <span>Applications Received</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#799887]" />
              <span>AI Processed (Ollama)</span>
            </div>
          </div>
        </div>

        {/* Application Source Distribution */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#202923] font-heading">
              Application Sources
            </h3>
            <p className="text-xs text-[#77817A]">
              Intake distribution across connected channels
            </p>
          </div>

          <div className="h-44 w-full relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={68}
                  paddingAngle={3}
                  dataKey="value"
                  onClick={(entry) => setSelectedSourceSegment(entry.name)}
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => [`${val}%`, 'Share']}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderColor: '#E8ECE8',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute flex flex-col items-center justify-center pointer-events-none">
              <span className="text-lg font-bold font-heading text-[#202923]">62%</span>
              <span className="text-[10px] text-[#77817A]">Website</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-[#E8ECE8]">
            {sourceData.map((src, i) => (
              <div
                key={i}
                onClick={() => setSelectedSourceSegment(src.name)}
                className={`p-2 rounded-lg border cursor-pointer transition-colors ${
                  selectedSourceSegment === src.name
                    ? 'bg-[#F0F3F0] border-[#527563]'
                    : 'bg-[#F7F8F6] border-transparent hover:border-[#E8ECE8]'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: src.color }} />
                  <span className="font-semibold text-[#202923] truncate">{src.name}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#77817A]">
                  <span className="tabular-nums">{src.value}%</span>
                  <span className="tabular-nums text-[10px] text-[#9BA39D]">({src.count})</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Middle Grid: Recent Applications (7 cols) + AI Status & Feed (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Applications Table */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-[#202923] font-heading">
                Recent Applications
              </h3>
              <p className="text-xs text-[#77817A]">
                Latest candidate submissions parsed by local inference
              </p>
            </div>
            <button
              onClick={() => navigate('/applicants')}
              className="text-xs font-semibold text-[#527563] hover:text-[#436152] flex items-center gap-1"
            >
              <span>View all ({applicants.length})</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E8ECE8] text-[#9BA39D] font-semibold">
                  <th className="pb-2">Applicant</th>
                  <th className="pb-2">Position</th>
                  <th className="pb-2">AI Classification</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8ECE8]">
                {recentApplicants.map((app) => (
                  <tr
                    key={app.id}
                    onClick={() => navigate(`/applicants?id=${app.id}`)}
                    className="hover:bg-[#F7F8F6] cursor-pointer transition-colors group"
                  >
                    <td className="py-2.5 font-semibold text-[#202923] flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#E9F1EB] text-[#527563] flex items-center justify-center text-[10px] font-bold shrink-0">
                        {app.avatar || 'AP'}
                      </div>
                      <span className="truncate">{app.name}</span>
                    </td>
                    <td className="py-2.5 text-[#77817A] truncate">{app.position}</td>
                    <td className="py-2.5">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${
                        app.classification === 'Strong Match'
                          ? 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                          : app.classification === 'Potential Match'
                          ? 'bg-[#EAF0F3] text-[#476C7C] border-[#D0DFE7]'
                          : 'bg-[#FFF9F2] text-[#B88748] border-[#F2D7B3]'
                      }`}>
                        {app.classification}
                      </span>
                    </td>
                    <td className="py-2.5">
                      <span className="text-[#202923] font-medium">{app.status}</span>
                    </td>
                    <td className="py-2.5 text-right">
                      <span className="text-[#527563] group-hover:underline text-[11px] font-medium">
                        Review →
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI System Status Card & Activity */}
        <div className="lg:col-span-5 space-y-6">
          {/* AI Status Card */}
          <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#527563] text-white flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#202923] font-heading">
                    AI Inference System
                  </h3>
                  <span className="text-[10px] text-[#77817A]">Self-Hosted Ollama Engine</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E9F1EB] text-[#527563] text-xs font-semibold">
                <span className={`w-2 h-2 rounded-full ${isOllamaOnline ? 'bg-[#59846A]' : 'bg-[#B85F5B] animate-pulse'}`} />
                <span>{isOllamaOnline ? 'Operational' : 'Service Offline'}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
                <p className="text-[10px] text-[#77817A]">Active Model</p>
                <p className="font-bold text-[#202923]">Qwen3 8B (4-bit)</p>
              </div>
              <div className="p-2.5 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
                <p className="text-[10px] text-[#77817A]">Endpoint</p>
                <p className="font-bold text-[#202923] font-mono text-[11px]">127.0.0.1:11434</p>
              </div>
              <div className="p-2.5 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
                <p className="text-[10px] text-[#77817A]">Open WebUI</p>
                <p className="font-bold text-[#59846A]">Integrated (8080)</p>
              </div>
              <div className="p-2.5 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
                <p className="text-[10px] text-[#77817A]">Processing Queue</p>
                <p className="font-bold text-[#202923]">0 pending jobs</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <button
                onClick={() => navigate('/ai-workspace')}
                className="text-xs font-semibold text-[#527563] hover:underline flex items-center gap-1"
              >
                <span>Open AI Workspace</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => isOllamaOnline ? simulateAiOutage() : restoreAiService()}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
                  isOllamaOnline
                    ? 'text-[#B85F5B] border-[#F2C7C7] hover:bg-[#FFF3F3]'
                    : 'text-[#59846A] border-[#D2E2D6] hover:bg-[#E9F1EB]'
                }`}
              >
                {isOllamaOnline ? 'Simulate AI Outage' : 'Restore AI Service'}
              </button>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-[#202923] font-heading uppercase tracking-wider">
              Recent Activity Feed
            </h3>
            <div className="space-y-3 max-h-56 overflow-y-auto">
              {auditLogs.slice(0, 4).map((log) => (
                <div key={log.id} className="flex items-start gap-2.5 text-xs">
                  <div className="w-2 h-2 rounded-full bg-[#527563] mt-1 shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold text-[#202923]">{log.action}</p>
                    <p className="text-[11px] text-[#77817A] line-clamp-1">{log.details}</p>
                  </div>
                  <span className="text-[10px] text-[#9BA39D] shrink-0 font-mono">
                    {log.timestamp.substring(11, 16)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Communications Feed Strip */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#202923] font-heading">
              Recent Communications
            </h3>
            <p className="text-xs text-[#77817A]">
              Centralized email monitoring and AI response queue
            </p>
          </div>
          <button
            onClick={() => navigate('/conversations')}
            className="text-xs font-semibold text-[#527563] hover:underline flex items-center gap-1"
          >
            <span>Open Communications Inbox</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {recentConvs.map((conv) => (
            <div
              key={conv.id}
              onClick={() => navigate(`/conversations?id=${conv.id}`)}
              className="p-3.5 rounded-xl bg-[#F7F8F6] border border-[#E8ECE8] hover:bg-white hover:border-[#D0DFE7] cursor-pointer transition-all space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#202923] truncate">{conv.applicantName}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                  conv.mode === 'human_managed'
                    ? 'bg-[#F3F0E9] text-[#7D6B42]'
                    : 'bg-[#E9F1EB] text-[#527563]'
                }`}>
                  {conv.mode === 'human_managed' ? 'Human' : 'AI-Assisted'}
                </span>
              </div>
              <p className="text-xs text-[#77817A] line-clamp-2 leading-relaxed">
                {conv.lastMessagePreview}
              </p>
              <div className="text-[10px] text-[#9BA39D] flex items-center justify-between pt-1 border-t border-[#E8ECE8]">
                <span>{conv.applicantPosition}</span>
                <span>{conv.lastMessageTime.substring(11, 16)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
