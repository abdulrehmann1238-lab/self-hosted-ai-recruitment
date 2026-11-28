import React, { useState } from 'react';
import {
  ShieldCheck,
  Search,
  UserPlus,
  Shield,
  Key,
  Clock,
  Filter,
  UserCheck,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminAccount, AuditLogEvent } from '../../types';

export const SecurityAuditView: React.FC = () => {
  const { auditLogs, adminAccounts, addAdminAccount, updateAdminRole, toggleAdminStatus } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Add Admin modal
  const [showAddAdmin, setShowAddAdmin] = useState(false);
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminRole, setAdminRole] = useState<AdminAccount['role']>('Recruitment Manager');

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch =
      searchQuery === '' ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  const handleCreateAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminName.trim() || !adminEmail.trim()) return;

    addAdminAccount({
      name: adminName,
      email: adminEmail,
      role: adminRole,
      status: 'Active',
      avatar: adminName.split(' ').map(n => n[0]).join('').toUpperCase()
    });

    setShowAddAdmin(false);
    setAdminName('');
    setAdminEmail('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
            Security & Audit Logs
          </h1>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Immutable event history, role-based access management, and privacy compliance tracking
          </p>
        </div>

        <button
          onClick={() => setShowAddAdmin(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Add Administrator</span>
        </button>
      </div>

      {/* Administrator Accounts Panel */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-[#202923] font-heading">
          Authorized Administrator Accounts ({adminAccounts.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {adminAccounts.map((adm) => (
            <div key={adm.id} className="p-3.5 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8] space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#202923] truncate">{adm.name}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded font-semibold ${
                  adm.status === 'Active' ? 'bg-[#E9F1EB] text-[#527563]' : 'bg-[#FFF3F3] text-[#B85F5B]'
                }`}>
                  {adm.status}
                </span>
              </div>
              <p className="text-[11px] text-[#77817A] truncate">{adm.email}</p>

              <div className="pt-2 border-t border-[#E8ECE8] flex items-center justify-between">
                <select
                  value={adm.role}
                  onChange={(e) => updateAdminRole(adm.id, e.target.value as any)}
                  className="px-2 py-0.5 bg-white border border-[#E8ECE8] rounded text-[11px] font-semibold text-[#202923]"
                >
                  <option value="Super Administrator">Super Admin</option>
                  <option value="Administrator">Administrator</option>
                  <option value="Recruitment Manager">Recruitment Manager</option>
                  <option value="Read Only">Read Only</option>
                </select>

                <button
                  onClick={() => toggleAdminStatus(adm.id)}
                  className="text-[10px] text-[#77817A] hover:underline"
                >
                  {adm.status === 'Active' ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Log Search & Filter */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#202923] font-heading">
              Platform Audit Events ({auditLogs.length})
            </h3>
            <p className="text-xs text-[#77817A]">
              Searchable forensic log of candidate actions, AI decisions, and security events
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#9BA39D] absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search audit trail..."
                className="pl-8 pr-3 py-1.5 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-1.5 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
            >
              <option value="all">All Categories</option>
              <option value="auth">Authentication</option>
              <option value="applicant">Applicant</option>
              <option value="ai">AI Inference</option>
              <option value="automation">Automation</option>
              <option value="compliance">Compliance</option>
              <option value="security">Security</option>
            </select>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8ECE8] text-[#77817A] font-semibold">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Actor</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Resource</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8ECE8]">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#F7F8F6] transition-colors">
                  <td className="py-3 px-3 font-mono text-[11px] text-[#9BA39D] whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-3 px-3 font-semibold text-[#202923] whitespace-nowrap">
                    {log.user}
                  </td>
                  <td className="py-3 px-3 font-medium text-[#202923] whitespace-nowrap">
                    {log.action}
                  </td>
                  <td className="py-3 px-3 text-[#77817A] whitespace-nowrap">
                    {log.resource}
                  </td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#F0F3F0] text-[#77817A] border border-[#E8ECE8]">
                      {log.category.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-[#4A554E] max-w-xs truncate">
                    {log.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Admin Modal */}
      {showAddAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <h3 className="text-base font-bold text-[#202923] font-heading">
                Add Administrator Account
              </h3>
              <button
                onClick={() => setShowAddAdmin(false)}
                className="p-1 rounded text-[#77817A] hover:bg-[#F0F3F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateAdmin} className="space-y-3">
              <div>
                <label className="font-semibold text-[#202923] block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                  placeholder="e.g. Maya Lin"
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202923] block mb-1">Work Email *</label>
                <input
                  type="email"
                  required
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="maya.lin@company.com"
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202923] block mb-1">Assigned Role</label>
                <select
                  value={adminRole}
                  onChange={(e) => setAdminRole(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                >
                  <option value="Administrator">Administrator</option>
                  <option value="Recruitment Manager">Recruitment Manager</option>
                  <option value="Super Administrator">Super Administrator</option>
                  <option value="Read Only">Read Only</option>
                </select>
              </div>

              <div className="pt-3 border-t border-[#E8ECE8] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddAdmin(false)}
                  className="px-4 py-2 rounded-xl font-semibold text-[#77817A] hover:bg-[#F0F3F0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#527563] hover:bg-[#436152] text-white font-semibold rounded-xl shadow-xs"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
