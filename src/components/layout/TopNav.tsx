import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  Bell,
  Command,
  Sparkles,
  ShieldCheck,
  PauseCircle,
  PlayCircle,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface TopNavProps {
  setMobileOpen: (open: boolean) => void;
  openCommandPalette: () => void;
  openScenarioModal: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  setMobileOpen,
  openCommandPalette,
  openScenarioModal
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    applicants,
    notifications,
    unreadNotificationCount,
    markNotificationAsRead,
    clearAllNotifications,
    globalAutomationPaused,
    toggleGlobalAutomation,
    servicesHealth,
    resetToDefaults
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  // Derive breadcrumbs
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentTitle = pathParts.length > 0 
    ? pathParts[0].charAt(0).toUpperCase() + pathParts[0].slice(1).replace('-', ' ')
    : 'Dashboard';

  const ollamaOnline = servicesHealth.find(s => s.id === 'srv-005')?.status === 'Operational';

  // Search filter
  const searchResults = searchInput.trim().length > 1
    ? applicants.filter(a => 
        a.name.toLowerCase().includes(searchInput.toLowerCase()) ||
        a.email.toLowerCase().includes(searchInput.toLowerCase()) ||
        a.position.toLowerCase().includes(searchInput.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <header className="sticky top-0 z-20 h-16 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#E8ECE8] px-4 lg:px-6 flex items-center justify-between gap-4">
      {/* Left section: mobile hamburger & breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-[#F0F3F0] text-[#77817A] focus:outline-none"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-medium text-[#77817A]">
          <span 
            onClick={() => navigate('/dashboard')} 
            className="hover:text-[#202923] cursor-pointer transition-colors hidden sm:inline"
          >
            Platform
          </span>
          <span className="hidden sm:inline text-[#9BA39D]">/</span>
          <span className="text-[#202923] font-semibold text-sm">
            {currentTitle}
          </span>
        </div>
      </div>

      {/* Center section: Global Search & Command Palette */}
      <div className="flex-1 max-w-md relative hidden md:block">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#9BA39D] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => {
              setSearchInput(e.target.value);
              setShowSearchResults(true);
            }}
            onFocus={() => setShowSearchResults(true)}
            placeholder="Search applicants, roles, emails..."
            className="w-full pl-9 pr-20 py-1.5 bg-[#F7F8F6] border border-[#E8ECE8] rounded-lg text-sm text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563] focus:bg-white transition-all"
          />
          <button
            onClick={openCommandPalette}
            className="absolute right-2 px-1.5 py-0.5 text-[10px] font-medium bg-[#E8ECE8]/60 text-[#77817A] rounded flex items-center gap-1 hover:bg-[#E8ECE8] transition-colors"
            title="Press Cmd+K or Ctrl+K"
          >
            <Command className="w-2.5 h-2.5" />
            <span>K</span>
          </button>
        </div>

        {/* Search Results Dropdown */}
        {showSearchResults && searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#E8ECE8] rounded-lg shadow-lg overflow-hidden z-50">
            <div className="p-2 border-b border-[#E8ECE8] flex items-center justify-between text-xs text-[#77817A]">
              <span>Applicants matching "{searchInput}"</span>
              <button 
                onClick={() => setShowSearchResults(false)}
                className="hover:text-[#202923]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto divide-y divide-[#E8ECE8]">
              {searchResults.map(app => (
                <div
                  key={app.id}
                  onClick={() => {
                    navigate(`/applicants?id=${app.id}`);
                    setShowSearchResults(false);
                    setSearchInput('');
                  }}
                  className="p-2.5 hover:bg-[#F7F8F6] cursor-pointer flex items-center justify-between transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-[#202923]">{app.name}</span>
                    <span className="text-xs text-[#77817A]">{app.position} • {app.email}</span>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#E9F1EB] text-[#527563] font-medium">
                    {app.classification}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Scenario Runner Quick Trigger Button */}
        <button
          onClick={openScenarioModal}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Explore Scenarios</span>
        </button>

        {/* Global Automation Status Pill */}
        <button
          onClick={toggleGlobalAutomation}
          title={globalAutomationPaused ? 'Click to Resume All Automations' : 'Click to Pause All Automations'}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
            globalAutomationPaused
              ? 'bg-[#FFF9F2] border-[#F2D7B3] text-[#B88748] hover:bg-[#FFF3E5]'
              : 'bg-[#E9F1EB] border-[#D2E2D6] text-[#527563] hover:bg-[#DDE9DF]'
          }`}
        >
          {globalAutomationPaused ? (
            <>
              <PauseCircle className="w-3.5 h-3.5" />
              <span className="hidden md:inline font-bold">PAUSED</span>
            </>
          ) : (
            <>
              <PlayCircle className="w-3.5 h-3.5 text-[#59846A]" />
              <span className="hidden md:inline">Auto Active</span>
            </>
          )}
        </button>

        {/* Local AI status indicator */}
        <div 
          onClick={() => navigate('/health')}
          title="Local Ollama Inference Status"
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F0F3F0] border border-[#E8ECE8] text-xs font-medium text-[#4A554E] cursor-pointer hover:bg-[#E8ECE8] transition-colors"
        >
          <span className={`w-2 h-2 rounded-full ${ollamaOnline ? 'bg-[#59846A]' : 'bg-[#B85F5B] animate-pulse'}`} />
          <span className="hidden lg:inline">{ollamaOnline ? 'Qwen3 8B' : 'Ollama Offline'}</span>
        </div>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg hover:bg-[#F0F3F0] text-[#77817A] relative transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#B85F5B]" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-[#E8ECE8] rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="p-3 border-b border-[#E8ECE8] flex items-center justify-between">
                <span className="text-xs font-bold text-[#202923] uppercase tracking-wider">
                  Notifications ({notifications.length})
                </span>
                {notifications.length > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    className="text-[11px] text-[#77817A] hover:text-[#202923]"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-[#E8ECE8]">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-[#9BA39D]">
                    No notifications right now
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-3 text-xs transition-colors hover:bg-[#F7F8F6] cursor-pointer ${
                        !n.read ? 'bg-[#F7F8F6]/60' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-[#202923]">{n.title}</span>
                        <span className="text-[10px] text-[#9BA39D]">{n.time}</span>
                      </div>
                      <p className="text-[#77817A] leading-relaxed">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Administrator Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1 rounded-lg hover:bg-[#F0F3F0] transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-[#527563] text-white flex items-center justify-center font-bold text-xs shadow-xs">
              AD
            </div>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white border border-[#E8ECE8] rounded-xl shadow-xl z-50 p-1.5 space-y-1">
              <div className="px-3 py-2 border-b border-[#E8ECE8]">
                <p className="text-xs font-semibold text-[#202923]">Administrator</p>
                <p className="text-[11px] text-[#77817A]">admin@company.com</p>
                <span className="inline-block mt-1 px-1.5 py-0.5 text-[9px] font-semibold bg-[#E9F1EB] text-[#527563] rounded">
                  Super Administrator
                </span>
              </div>

              <button
                onClick={() => {
                  navigate('/settings');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#4A554E] hover:bg-[#F0F3F0] rounded-lg transition-colors"
              >
                Settings & Accounts
              </button>

              <button
                onClick={() => {
                  navigate('/security');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#4A554E] hover:bg-[#F0F3F0] rounded-lg transition-colors"
              >
                Security & Audit Logs
              </button>

              <button
                onClick={() => {
                  resetToDefaults();
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#B88748] hover:bg-[#FFF9F2] rounded-lg transition-colors flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo Data</span>
              </button>

              <div className="border-t border-[#E8ECE8] my-1" />

              <button
                onClick={() => {
                  navigate('/');
                  setShowProfileMenu(false);
                }}
                className="w-full text-left px-3 py-1.5 text-xs text-[#77817A] hover:bg-[#F0F3F0] rounded-lg transition-colors"
              >
                Exit to Landing Page
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
