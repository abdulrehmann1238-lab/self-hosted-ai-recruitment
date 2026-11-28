import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Command,
  LayoutDashboard,
  Users,
  GitFork,
  MessageSquare,
  Workflow,
  ShieldAlert,
  Sparkles,
  BookOpen,
  Sliders,
  Cpu,
  Activity,
  ShieldCheck,
  Settings,
  X,
  Play
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  openScenarioModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  openScenarioModal
}) => {
  const navigate = useNavigate();
  const { applicants, toggleGlobalAutomation, globalAutomationPaused } = useApp();
  const [query, setQuery] = useState('');

  // Keyboard shortcut listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // handled in parent or toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pages = [
    { name: 'Dashboard Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Applicants Directory', path: '/applicants', icon: Users },
    { name: 'Application Pipeline', path: '/pipeline', icon: GitFork },
    { name: 'Recruitment Conversations', path: '/conversations', icon: MessageSquare },
    { name: 'Automation Workflows', path: '/automation', icon: Workflow },
    { name: 'Communication Rules & Opt-Out', path: '/rules', icon: ShieldAlert },
    { name: 'AI Workspace (Open WebUI)', path: '/ai-workspace', icon: Sparkles },
    { name: 'Company Knowledge Base', path: '/knowledge', icon: BookOpen },
    { name: 'Local AI Configuration (Ollama)', path: '/ai-config', icon: Sliders },
    { name: 'Platform Integrations', path: '/integrations', icon: Cpu },
    { name: 'System Health & Monitoring', path: '/health', icon: Activity },
    { name: 'Security & Audit Logs', path: '/security', icon: ShieldCheck },
    { name: 'Platform Settings', path: '/settings', icon: Settings }
  ];

  const filteredPages = pages.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  const filteredApplicants = query.length > 1
    ? applicants.filter(a =>
        a.name.toLowerCase().includes(query.toLowerCase()) ||
        a.position.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 4)
    : [];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-xl w-full border border-[#E8ECE8] shadow-2xl overflow-hidden flex flex-col">
        {/* Search header */}
        <div className="p-3 border-b border-[#E8ECE8] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#9BA39D]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, page name, or applicant..."
            className="flex-1 text-sm bg-transparent border-none outline-none text-[#202923] placeholder-[#9BA39D]"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-[#77817A] hover:bg-[#F0F3F0]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {/* Quick Actions */}
          <div className="space-y-1">
            <div className="px-2 text-[10px] font-bold text-[#9BA39D] uppercase tracking-wider">
              Quick Actions
            </div>
            <div
              onClick={() => {
                onClose();
                openScenarioModal();
              }}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#E9F1EB] text-[#527563] cursor-pointer text-xs font-semibold transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Interactive Scenarios Explorer</span>
            </div>
            <div
              onClick={() => {
                toggleGlobalAutomation();
                onClose();
              }}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#F0F3F0] text-[#202923] cursor-pointer text-xs font-medium transition-colors"
            >
              <Play className="w-4 h-4 text-[#77817A]" />
              <span>{globalAutomationPaused ? 'Resume All Automations' : 'Pause All Automations Globally'}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-1">
            <div className="px-2 text-[10px] font-bold text-[#9BA39D] uppercase tracking-wider">
              Pages
            </div>
            {filteredPages.map((page, idx) => {
              const Icon = page.icon;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    navigate(page.path);
                    onClose();
                  }}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#F0F3F0] text-[#202923] cursor-pointer text-xs font-medium transition-colors"
                >
                  <Icon className="w-4 h-4 text-[#77817A]" />
                  <span>{page.name}</span>
                </div>
              );
            })}
          </div>

          {/* Applicants */}
          {filteredApplicants.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-bold text-[#9BA39D] uppercase tracking-wider">
                Applicants
              </div>
              {filteredApplicants.map(app => (
                <div
                  key={app.id}
                  onClick={() => {
                    navigate(`/applicants?id=${app.id}`);
                    onClose();
                  }}
                  className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-[#F0F3F0] cursor-pointer text-xs transition-colors"
                >
                  <span className="font-semibold text-[#202923]">{app.name}</span>
                  <span className="text-[#77817A]">{app.position}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-2.5 bg-[#F7F8F6] border-t border-[#E8ECE8] text-[11px] text-[#77817A] flex items-center justify-between">
          <span>Navigation: <kbd className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#E8ECE8]">↑↓</kbd> to select</span>
          <span>Close: <kbd className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#E8ECE8]">ESC</kbd></span>
        </div>
      </div>
    </div>
  );
};
