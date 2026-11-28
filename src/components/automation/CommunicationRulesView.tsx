import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lock,
  PauseCircle,
  PlayCircle,
  UserX,
  Search
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const CommunicationRulesView: React.FC = () => {
  const { applicants, toggleCommunicationOptOut, auditLogs } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const optedOutApplicants = applicants.filter(a => a.communicationOptOut);
  const activeApplicants = applicants.filter(a => !a.communicationOptOut);

  const filteredApplicants = applicants.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
          Communication Permissions & Opt-Out Enforcement
        </h1>
        <p className="text-xs sm:text-sm text-[#77817A]">
          Manage applicant communication preferences, legal opt-out suppression, and outbound compliance rules
        </p>
      </div>

      {/* Global Rules Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#59846A]" />
            <h3 className="font-bold text-[#202923] text-xs font-heading">Strict Opt-Out Respect</h3>
          </div>
          <p className="text-xs text-[#77817A] leading-relaxed">
            When an applicant asks to stop messages via chat or email, all outgoing automated communications are blocked immediately across all background workflows.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#527563]" />
            <h3 className="font-bold text-[#202923] text-xs font-heading">Zero Duplicate Acknowledgment</h3>
          </div>
          <p className="text-xs text-[#77817A] leading-relaxed">
            Duplicate detection prevents sending multiple automated receipt emails to the same candidate within a 180-day window.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs space-y-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#B88748]" />
            <h3 className="font-bold text-[#202923] text-xs font-heading">Human Override Authority</h3>
          </div>
          <p className="text-xs text-[#77817A] leading-relaxed">
            Taking over any applicant conversation permanently locks automated AI sending for that thread until manually re-enabled by a recruiter.
          </p>
        </div>
      </div>

      {/* Applicants Preference Table */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#202923] font-heading">
              Applicant Communication Directory ({applicants.length})
            </h3>
            <p className="text-xs text-[#77817A]">
              {optedOutApplicants.length} suppressed candidates • {activeApplicants.length} active communication permits
            </p>
          </div>

          <div className="relative max-w-xs w-full">
            <Search className="w-3.5 h-3.5 text-[#9BA39D] absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search applicant email..."
              className="w-full pl-8 pr-3 py-1.5 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8ECE8] text-[#77817A] font-semibold">
                <th className="py-2.5 px-3">Applicant</th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Automated Email</th>
                <th className="py-2.5 px-3">Follow-Ups</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8ECE8]">
              {filteredApplicants.map((app) => (
                <tr key={app.id} className="hover:bg-[#F7F8F6] transition-colors">
                  <td className="py-3 px-3 font-semibold text-[#202923]">{app.name}</td>
                  <td className="py-3 px-3 text-[#77817A]">{app.email}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      app.communicationOptOut
                        ? 'bg-[#FFF3F3] text-[#B85F5B] border-[#F2C7C7]'
                        : 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                    }`}>
                      {app.communicationOptOut ? 'Opted Out (Suppressed)' : 'Opt-In (Permitted)'}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#4A554E]">
                    {app.communicationOptOut ? 'Blocked' : 'Enabled'}
                  </td>
                  <td className="py-3 px-3 text-[#4A554E]">
                    {app.communicationOptOut ? 'Blocked' : 'Enabled'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => toggleCommunicationOptOut(app.id)}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
                        app.communicationOptOut
                          ? 'text-[#527563] border-[#D2E2D6] hover:bg-[#E9F1EB]'
                          : 'text-[#B85F5B] border-[#F2C7C7] hover:bg-[#FFF3F3]'
                      }`}
                    >
                      {app.communicationOptOut ? 'Restore Permission' : 'Enforce Opt-Out'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
