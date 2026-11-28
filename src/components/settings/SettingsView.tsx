import React, { useState } from 'react';
import {
  Settings,
  Building,
  Users,
  Bell,
  Mail,
  Cpu,
  Database,
  Palette,
  CheckCircle2,
  RotateCcw,
  Save,
  Lock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SettingsView: React.FC = () => {
  const { resetToDefaults, addNotification } = useApp();

  const [activeTab, setActiveTab] = useState<
    'general' | 'organization' | 'notifications' | 'preferences' | 'ai' | 'data' | 'appearance'
  >('general');

  // Form states
  const [platformName, setPlatformName] = useState('Recruitment Intelligence Platform');
  const [companyName, setCompanyName] = useState('Enterprise Client Tech Corp');
  const [timezone, setTimezone] = useState('America/New_York (EST)');
  const [inboundEmail, setInboundEmail] = useState('jobs@company.internal');
  const [emailAckDelay, setEmailAckDelay] = useState('Instant (0m)');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'organization', label: 'Organization', icon: Building },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'preferences', label: 'Communication Preferences', icon: Mail },
    { id: 'ai', label: 'AI Defaults', icon: Cpu },
    { id: 'data', label: 'Data Management', icon: Database },
    { id: 'appearance', label: 'Appearance', icon: Palette }
  ] as const;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    addNotification('Settings Saved', 'Platform configuration updated successfully.', 'success');
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
          Platform Settings
        </h1>
        <p className="text-xs sm:text-sm text-[#77817A]">
          Manage organizational profiles, communication thresholds, system alerts, and storage policies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Settings Left Tab Menu (4 cols) */}
        <div className="md:col-span-4 lg:col-span-3 space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-colors ${
                  isActive
                    ? 'bg-[#E9F1EB] text-[#527563] shadow-xs'
                    : 'bg-white hover:bg-[#F0F3F0] text-[#4A554E] border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#527563]' : 'text-[#77817A]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <div className="pt-4 border-t border-[#E8ECE8] space-y-2">
            <button
              onClick={resetToDefaults}
              className="w-full py-2 px-3 bg-white hover:bg-[#FFF9F2] border border-[#E8ECE8] text-[#B88748] rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo State</span>
            </button>
          </div>
        </div>

        {/* Settings Tab Content (8 cols) */}
        <div className="md:col-span-8 lg:col-span-9 p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-5 text-xs">
          {savedSuccess && (
            <div className="p-3 bg-[#E9F1EB] border border-[#D2E2D6] rounded-xl text-[#527563] font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Settings successfully persisted to local workspace.</span>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            {activeTab === 'general' && (
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-2">
                  General Platform Preferences
                </h3>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Platform Name</label>
                  <input
                    type="text"
                    value={platformName}
                    onChange={(e) => setPlatformName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">System Timezone</label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  >
                    <option value="America/New_York (EST)">America/New_York (EST)</option>
                    <option value="America/Chicago (CST)">America/Chicago (CST)</option>
                    <option value="America/Denver (MST)">America/Denver (MST)</option>
                    <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST)</option>
                    <option value="UTC">UTC (Universal Time Coordinated)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'organization' && (
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-2">
                  Company Identity
                </h3>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Organization Legal Name</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Careers Portal Ingress URL</label>
                  <input
                    type="text"
                    defaultValue="https://careers.company.com/apply"
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-2">
                  Notification Triggers
                </h3>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 p-3 bg-[#F7F8F6] rounded-xl cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded accent-[#527563]" />
                    <span>In-app alert when new applicant is classified as Strong Match</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 bg-[#F7F8F6] rounded-xl cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded accent-[#527563]" />
                    <span>In-app alert when applicant requests communication opt-out</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 bg-[#F7F8F6] rounded-xl cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded accent-[#527563]" />
                    <span>Alert administrators immediately if Ollama service is degraded</span>
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-2">
                  Communication Dispatch Settings
                </h3>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Recruitment Mailbox</label>
                  <input
                    type="email"
                    value={inboundEmail}
                    onChange={(e) => setInboundEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Automated Acknowledgment Dispatch</label>
                  <select
                    value={emailAckDelay}
                    onChange={(e) => setEmailAckDelay(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  >
                    <option value="Instant (0m)">Instant (Immediately after ingestion)</option>
                    <option value="5 minutes delay">Delayed by 5 minutes (Natural cadence)</option>
                    <option value="15 minutes delay">Delayed by 15 minutes</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-2">
                  AI Behavior Presets
                </h3>

                <p className="text-[#77817A] leading-relaxed">
                  Default parameters loaded into local Ollama runtime on boot.
                </p>

                <div className="p-3 bg-[#F7F8F6] rounded-xl font-mono text-[11px] space-y-1 text-[#202923]">
                  <p>PROVIDER: Ollama (Local Daemon)</p>
                  <p>MODEL: Qwen3 8B Instruct (4-bit GGUF)</p>
                  <p>ZERO_CLOUD_EGRESS: True</p>
                  <p>AIR_GAPPED_MODE: Enabled</p>
                </div>
              </div>
            )}

            {activeTab === 'data' && (
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-2">
                  Storage & Data Retention
                </h3>

                <div className="p-3 bg-[#F7F8F6] rounded-xl space-y-1">
                  <span className="font-bold text-[#202923]">PostgreSQL Volume Status</span>
                  <p className="text-[#77817A]">4.2 GB used of 50 GB allocated Docker volume.</p>
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Resume Retention Policy</label>
                  <select className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]">
                    <option>180 Days (Standard Compliance)</option>
                    <option>365 Days (1 Year)</option>
                    <option>Indefinite (Encrypted Local Storage)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-4">
                <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-2">
                  Theme & Typography
                </h3>

                <p className="text-[#77817A]">
                  Active Design System: Enterprise Warm Neutral & Charcoal-Green Palette.
                </p>

                <div className="flex items-center gap-3 pt-2">
                  <div className="w-8 h-8 rounded-lg bg-[#527563] border border-black/10" title="Primary Accent: #527563" />
                  <div className="w-8 h-8 rounded-lg bg-[#799887] border border-black/10" title="Secondary Accent: #799887" />
                  <div className="w-8 h-8 rounded-lg bg-[#F7F8F6] border border-black/10" title="Main Background: #F7F8F6" />
                  <div className="w-8 h-8 rounded-lg bg-[#E9F1EB] border border-black/10" title="Soft Green: #E9F1EB" />
                  <div className="w-8 h-8 rounded-lg bg-[#202923] border border-black/10" title="Primary Text: #202923" />
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-[#E8ECE8] flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#527563] hover:bg-[#436152] text-white font-semibold rounded-xl text-xs shadow-xs transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
