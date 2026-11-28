import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  GitFork,
  MessageSquare,
  Workflow as WorkflowIcon,
  ShieldAlert,
  Sparkles,
  BookOpen,
  Sliders,
  Cpu,
  Activity,
  ShieldCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  PauseCircle,
  PlayCircle,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SidebarProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

interface NavItem {
  label: string;
  path: string;
  icon: any;
  badge?: string;
  highlight?: boolean;
  warning?: boolean;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  setCollapsed,
  mobileOpen,
  setMobileOpen
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { globalAutomationPaused, servicesHealth, toggleGlobalAutomation } = useApp();

  const ollamaService = servicesHealth.find(s => s.id === 'srv-005');
  const isOllamaOnline = ollamaService?.status === 'Operational';

  const navGroups: NavGroup[] = [
    {
      title: 'OVERVIEW',
      items: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard }
      ]
    },
    {
      title: 'RECRUITMENT',
      items: [
        { label: 'Applicants', path: '/applicants', icon: Users, badge: '20' },
        { label: 'Pipeline', path: '/pipeline', icon: GitFork },
        { label: 'Conversations', path: '/conversations', icon: MessageSquare, badge: '2 new' }
      ]
    },
    {
      title: 'AUTOMATION',
      items: [
        { label: 'Workflows', path: '/automation', icon: WorkflowIcon },
        { label: 'Communication Rules', path: '/rules', icon: ShieldAlert }
      ]
    },
    {
      title: 'AI & KNOWLEDGE',
      items: [
        { label: 'AI Workspace', path: '/ai-workspace', icon: Sparkles, highlight: true },
        { label: 'Knowledge Base', path: '/knowledge', icon: BookOpen },
        { label: 'AI Configuration', path: '/ai-config', icon: Sliders }
      ]
    },
    {
      title: 'INFRASTRUCTURE',
      items: [
        { label: 'Integrations', path: '/integrations', icon: Cpu },
        { label: 'System Health', path: '/health', icon: Activity, warning: !isOllamaOnline },
        { label: 'Security & Audit', path: '/security', icon: ShieldCheck }
      ]
    },
    {
      title: 'ADMINISTRATION',
      items: [
        { label: 'Settings', path: '/settings', icon: Settings }
      ]
    }
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FFFFFF] border-r border-[#E8ECE8] text-[#202923] select-none">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#E8ECE8]">
        <div 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-3 cursor-pointer overflow-hidden"
        >
          <div className="w-9 h-9 rounded-lg bg-[#527563] text-white flex items-center justify-center font-heading font-bold text-base shadow-sm shrink-0">
            R
          </div>
          {!collapsed && (
            <div className="flex flex-col truncate">
              <span className="font-heading font-bold text-sm tracking-tight text-[#202923] truncate">
                Recruitment Intelligence
              </span>
              <span className="text-[11px] text-[#77817A] tracking-wider uppercase font-medium">
                Self-Hosted Platform
              </span>
            </div>
          )}
        </div>

        {/* Mobile close button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-md hover:bg-[#F0F3F0] text-[#77817A]"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Global Automation Quick Status Banner in Sidebar */}
      {!collapsed && (
        <div className={`mx-3 mt-3 p-2.5 rounded-lg border text-xs transition-colors flex items-center justify-between ${
          globalAutomationPaused 
            ? 'bg-[#FFF9F2] border-[#F2D7B3] text-[#B88748]' 
            : 'bg-[#E9F1EB]/50 border-[#D2E2D6] text-[#527563]'
        }`}>
          <div className="flex items-center gap-2 truncate">
            <span className={`w-2 h-2 rounded-full ${globalAutomationPaused ? 'bg-[#B88748] animate-pulse' : 'bg-[#59846A]'}`} />
            <span className="font-medium truncate">
              {globalAutomationPaused ? 'Automations Paused' : 'Automations Active'}
            </span>
          </div>
          <button
            onClick={toggleGlobalAutomation}
            title={globalAutomationPaused ? 'Resume All Automations' : 'Pause All Automations'}
            className="p-1 rounded hover:bg-black/5 text-[#202923]"
          >
            {globalAutomationPaused ? <PlayCircle className="w-3.5 h-3.5" /> : <PauseCircle className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {navGroups.map((group, gIdx) => (
          <div key={gIdx} className="space-y-1">
            {!collapsed && (
              <p className="px-2.5 text-[10px] font-semibold tracking-wider text-[#9BA39D] uppercase">
                {group.title}
              </p>
            )}
            {group.items.map((item, iIdx) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <NavLink
                  key={iIdx}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.label : undefined}
                  className={`flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm font-medium transition-all group ${
                    isActive
                      ? 'bg-[#E9F1EB] text-[#527563] shadow-xs'
                      : 'text-[#4A554E] hover:bg-[#F0F3F0] hover:text-[#202923]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? 'text-[#527563]' : 'text-[#77817A] group-hover:text-[#202923]'
                  }`} />
                  
                  {!collapsed && (
                    <span className="flex-1 truncate text-left">{item.label}</span>
                  )}

                  {!collapsed && item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-[#F0F3F0] text-[#77817A] font-medium border border-[#E8ECE8]">
                      {item.badge}
                    </span>
                  )}

                  {!collapsed && item.highlight && (
                    <span className="px-1.5 py-0.2 text-[9px] font-semibold uppercase tracking-wider rounded bg-[#527563] text-white">
                      OpenWebUI
                    </span>
                  )}

                  {!collapsed && item.warning && (
                    <span className="w-2 h-2 rounded-full bg-[#B85F5B] animate-pulse" />
                  )}
                </NavLink>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom Profile and Controls */}
      <div className="p-3 border-t border-[#E8ECE8] space-y-2">
        {/* Public landing page link */}
        <NavLink
          to="/"
          className="flex items-center gap-2 px-2.5 py-1.5 text-xs text-[#77817A] hover:text-[#202923] hover:bg-[#F0F3F0] rounded-lg transition-colors"
          title="Back to Landing Page"
        >
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          {!collapsed && <span>Public Landing Page</span>}
        </NavLink>

        {/* Local Ollama Status Pill */}
        <div className={`px-2.5 py-2 rounded-lg border text-xs flex items-center justify-between ${
          isOllamaOnline ? 'bg-[#F7F8F6] border-[#E8ECE8]' : 'bg-[#FFF3F3] border-[#F2C7C7]'
        }`}>
          <div className="flex items-center gap-2 truncate">
            <span className={`w-2 h-2 rounded-full shrink-0 ${
              isOllamaOnline ? 'bg-[#59846A]' : 'bg-[#B85F5B] animate-pulse'
            }`} />
            {!collapsed && (
              <span className="text-[11px] text-[#77817A] truncate">
                {isOllamaOnline ? 'Ollama: Qwen3 8B' : 'Ollama: Offline'}
              </span>
            )}
          </div>
          {!collapsed && (
            <span className="text-[10px] text-[#9BA39D] uppercase tracking-wider font-medium">
              Local
            </span>
          )}
        </div>

        {/* Desktop Collapse Button */}
        <div className="hidden lg:flex items-center justify-between pt-1">
          {!collapsed && (
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-7 h-7 rounded-full bg-[#527563]/10 text-[#527563] flex items-center justify-center font-bold text-xs shrink-0">
                AD
              </div>
              <div className="flex flex-col truncate">
                <span className="text-xs font-semibold text-[#202923] truncate">Administrator</span>
                <span className="text-[10px] text-[#77817A] truncate">admin@company.com</span>
              </div>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-md hover:bg-[#F0F3F0] text-[#77817A] hover:text-[#202923] transition-colors ml-auto"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:block fixed top-0 bottom-0 left-0 z-30 transition-all duration-200 ${
          collapsed ? 'w-[72px]' : 'w-[260px]'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-[280px] max-w-full h-full shadow-2xl z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
