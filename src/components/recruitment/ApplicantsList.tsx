import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Download,
  UserPlus,
  ChevronRight,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Sparkles,
  X,
  FileText,
  Mail,
  Phone,
  MapPin,
  PauseCircle,
  PlayCircle,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApplicantStatus, AIClassification, ApplicationSource, Applicant } from '../../types';
import { ApplicantDetailModal } from './ApplicantDetailModal';

export const ApplicantsList: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { applicants, addApplicant, addNotification } = useApp();

  // Selected applicant ID for detail modal
  const selectedId = searchParams.get('id');

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [classificationFilter, setClassificationFilter] = useState<string>('All');
  const [sourceFilter, setSourceFilter] = useState<string>('All');

  // Add applicant modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newPosition, setNewPosition] = useState('Software Engineer');
  const [newExp, setNewExp] = useState(3);
  const [newSource, setNewSource] = useState<ApplicationSource>('Website');

  // Filter logic
  const filteredApplicants = useMemo(() => {
    return applicants.filter((app) => {
      const matchesSearch =
        searchQuery === '' ||
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.position.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
      const matchesClassification = classificationFilter === 'All' || app.classification === classificationFilter;
      const matchesSource = sourceFilter === 'All' || app.source === sourceFilter;

      return matchesSearch && matchesStatus && matchesClassification && matchesSource;
    });
  }, [applicants, searchQuery, statusFilter, classificationFilter, sourceFilter]);

  const handleExportCSV = () => {
    const headers = 'ID,Name,Email,Position,Experience,Status,Classification,Source\n';
    const rows = filteredApplicants.map(a => 
      `"${a.id}","${a.name}","${a.email}","${a.position}","${a.experienceYears}","${a.status}","${a.classification}","${a.source}"`
    ).join('\n');

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `applicants_export_${new Date().toISOString().substring(0, 10)}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);

    addNotification('Export Complete', `Exported ${filteredApplicants.length} applicant records as CSV`, 'success');
  };

  const handleCreateApplicant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    addApplicant({
      name: newName,
      email: newEmail,
      phone: newPhone || '+1 (555) 000-0000',
      position: newPosition,
      experienceYears: Number(newExp),
      source: newSource
    });

    setShowAddModal(false);
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    addNotification('Applicant Added', `Created record for ${newName}`, 'success');
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setClassificationFilter('All');
    setSourceFilter('All');
  };

  const selectedApplicant = applicants.find(a => a.id === selectedId);

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
            Applicants Directory
          </h1>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Manage applicant records, review AI assessments, and coordinate recruitment decisions
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E8ECE8] hover:bg-[#F0F3F0] text-[#202923] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#77817A]" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Add Applicant</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Search input */}
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#9BA39D] absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, role..."
              className="w-full pl-9 pr-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563] focus:bg-white transition-all"
            />
          </div>

          {/* Status filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563] focus:bg-white transition-all"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Under Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Awaiting Information">Awaiting Information</option>
              <option value="Interview Stage">Interview Stage</option>
              <option value="Rejected">Rejected</option>
              <option value="Hired">Hired</option>
            </select>
          </div>

          {/* Classification filter */}
          <div>
            <select
              value={classificationFilter}
              onChange={(e) => setClassificationFilter(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563] focus:bg-white transition-all"
            >
              <option value="All">All AI Classifications</option>
              <option value="Strong Match">Strong Match</option>
              <option value="Potential Match">Potential Match</option>
              <option value="Needs Review">Needs Review</option>
              <option value="Insufficient Information">Insufficient Information</option>
            </select>
          </div>

          {/* Source filter */}
          <div>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563] focus:bg-white transition-all"
            >
              <option value="All">All Sources</option>
              <option value="Website">Website</option>
              <option value="Email">Email</option>
              <option value="Referral">Referral</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Filter status summary strip */}
        <div className="flex items-center justify-between text-xs text-[#77817A] pt-1 border-t border-[#E8ECE8]">
          <span>
            Showing <strong className="text-[#202923]">{filteredApplicants.length}</strong> of{' '}
            <strong className="text-[#202923]">{applicants.length}</strong> applicants
          </span>
          {(searchQuery || statusFilter !== 'All' || classificationFilter !== 'All' || sourceFilter !== 'All') && (
            <button
              onClick={clearAllFilters}
              className="text-xs text-[#527563] hover:underline font-medium"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Applicants Table */}
      <div className="rounded-2xl bg-white border border-[#E8ECE8] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#F7F8F6] border-b border-[#E8ECE8] text-[#77817A] font-semibold">
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Position Applied</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4">AI Classification</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Permissions</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8ECE8]">
              {filteredApplicants.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-xs text-[#9BA39D]">
                    No applicants match your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredApplicants.map((app) => (
                  <tr
                    key={app.id}
                    onClick={() => setSearchParams({ id: app.id })}
                    className="hover:bg-[#F7F8F6] cursor-pointer transition-colors group"
                  >
                    <td className="py-3.5 px-4 font-semibold text-[#202923]">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#E9F1EB] text-[#527563] flex items-center justify-center font-bold text-xs shrink-0">
                          {app.avatar || 'AP'}
                        </div>
                        <div className="flex flex-col">
                          <span className="truncate group-hover:text-[#527563] transition-colors">{app.name}</span>
                          <span className="text-[11px] text-[#77817A] font-normal">{app.email}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-[#4A554E]">
                      <span className="font-medium">{app.position}</span>
                      <span className="text-[10px] text-[#9BA39D] block">{app.experienceYears}y exp</span>
                    </td>

                    <td className="py-3.5 px-4 text-[#77817A]">
                      {app.applicationDate.substring(0, 10)}
                    </td>

                    <td className="py-3.5 px-4 text-[#77817A]">
                      <span className="px-2 py-0.5 rounded-full bg-[#F0F3F0] text-[10px] font-medium border border-[#E8ECE8]">
                        {app.source}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${
                        app.classification === 'Strong Match'
                          ? 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                          : app.classification === 'Potential Match'
                          ? 'bg-[#EAF0F3] text-[#476C7C] border-[#D0DFE7]'
                          : app.classification === 'Needs Review'
                          ? 'bg-[#FFF9F2] text-[#B88748] border-[#F2D7B3]'
                          : 'bg-[#FFF3F3] text-[#B85F5B] border-[#F2C7C7]'
                      }`}>
                        {app.classification}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#202923]">{app.status}</span>
                    </td>

                    <td className="py-3.5 px-4">
                      {app.communicationOptOut ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#B85F5B] bg-[#FFF3F3] px-2 py-0.5 rounded-full border border-[#F2C7C7]">
                          <ShieldAlert className="w-3 h-3" />
                          Opted Out
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#59846A] bg-[#E9F1EB] px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          Opt-In
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <span className="text-[#527563] text-xs font-semibold group-hover:underline">
                        Profile →
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Applicant Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <h3 className="text-base font-bold text-[#202923] font-heading">
                Add New Applicant
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-md text-[#77817A] hover:bg-[#F0F3F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateApplicant} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[#202923] block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Liam Sterling"
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#202923] block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="liam.sterling@example.com"
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Position</label>
                  <select
                    value={newPosition}
                    onChange={(e) => setNewPosition(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  >
                    <option value="Software Engineer">Software Engineer</option>
                    <option value="Marketing Coordinator">Marketing Coordinator</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Customer Support Representative">Customer Support Rep</option>
                    <option value="Operations Manager">Operations Manager</option>
                    <option value="Recruitment Specialist">Recruitment Specialist</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Years Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="30"
                    value={newExp}
                    onChange={(e) => setNewExp(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-[#202923] block mb-1">Application Source</label>
                <select
                  value={newSource}
                  onChange={(e) => setNewSource(e.target.value as ApplicationSource)}
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                >
                  <option value="Website">Website (WordPress)</option>
                  <option value="Email">Email Intake</option>
                  <option value="Referral">Employee Referral</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="pt-3 border-t border-[#E8ECE8] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#77817A] hover:bg-[#F0F3F0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs"
                >
                  Create Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Applicant Detail Full-Profile Modal */}
      {selectedApplicant && (
        <ApplicantDetailModal
          applicant={selectedApplicant}
          onClose={() => setSearchParams({})}
        />
      )}
    </div>
  );
};
