import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  FileText,
  MessageSquare,
  ShieldAlert,
  PauseCircle,
  PlayCircle,
  Plus,
  Trash2,
  ExternalLink,
  Bot,
  AlertTriangle
} from 'lucide-react';
import { Applicant, ApplicantStatus } from '../../types';
import { useApp } from '../../context/AppContext';

interface ApplicantDetailModalProps {
  applicant: Applicant;
  onClose: () => void;
}

export const ApplicantDetailModal: React.FC<ApplicantDetailModalProps> = ({
  applicant,
  onClose
}) => {
  const navigate = useNavigate();
  const {
    updateApplicantStatus,
    addInternalNote,
    deleteInternalNote,
    toggleApplicantAutomation,
    toggleCommunicationOptOut
  } = useApp();

  const [newNoteText, setNewNoteText] = useState('');
  const [previewDocument, setPreviewDocument] = useState<string | null>(null);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    addInternalNote(applicant.id, newNoteText);
    setNewNoteText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-4xl w-full border border-[#E8ECE8] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-[#E8ECE8] bg-[#F7F8F6] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#527563] text-white flex items-center justify-center font-bold text-sm shadow-xs">
              {applicant.avatar || 'AP'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-[#202923] font-heading">
                  {applicant.name}
                </h2>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                  applicant.classification === 'Strong Match'
                    ? 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                    : applicant.classification === 'Potential Match'
                    ? 'bg-[#EAF0F3] text-[#476C7C] border-[#D0DFE7]'
                    : 'bg-[#FFF9F2] text-[#B88748] border-[#F2D7B3]'
                }`}>
                  {applicant.classification}
                </span>
              </div>
              <p className="text-xs text-[#77817A]">
                {applicant.position} • Applied {applicant.applicationDate.substring(0, 10)} via {applicant.source}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                navigate(`/conversations?id=conv-${applicant.id.replace('app-', '')}`);
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E9F1EB] hover:bg-[#DDE9DF] text-[#527563] text-xs font-semibold transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Open Conversation</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#77817A] hover:bg-[#E8ECE8] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Quick Info & Status Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
            <div className="flex items-center gap-2 text-[#4A554E]">
              <Mail className="w-3.5 h-3.5 text-[#77817A] shrink-0" />
              <span className="truncate">{applicant.email}</span>
            </div>
            <div className="flex items-center gap-2 text-[#4A554E]">
              <Phone className="w-3.5 h-3.5 text-[#77817A] shrink-0" />
              <span>{applicant.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-[#4A554E]">
              <MapPin className="w-3.5 h-3.5 text-[#77817A] shrink-0" />
              <span>{applicant.location}</span>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-2">
              <span className="text-[#77817A]">Status:</span>
              <select
                value={applicant.status}
                onChange={(e) => updateApplicantStatus(applicant.id, e.target.value as ApplicantStatus)}
                className="px-2 py-1 bg-white border border-[#E8ECE8] rounded-md font-semibold text-[#202923] focus:outline-none focus:border-[#527563]"
              >
                <option value="New">New</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Awaiting Information">Awaiting Information</option>
                <option value="Interview Stage">Interview Stage</option>
                <option value="Rejected">Rejected</option>
                <option value="Hired">Hired</option>
              </select>
            </div>
          </div>

          {/* AI Assessment Box (PRD Required) */}
          <div className="p-5 bg-white rounded-xl border border-[#D2E2D6] space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#527563]" />
                <h3 className="font-bold text-[#202923] font-heading text-sm">
                  AI Assessment (Local Qwen3 8B)
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-[#77817A]">Confidence:</span>
                <span className="font-bold text-[#527563] font-heading">
                  {applicant.aiAssessment.confidence}%
                </span>
              </div>
            </div>

            <p className="text-[#4A554E] leading-relaxed">
              {applicant.aiAssessment.summary}
            </p>

            {/* Skills chips */}
            <div>
              <span className="font-bold text-[#202923] block mb-1.5">Extracted Relevant Skills:</span>
              <div className="flex flex-wrap gap-1.5">
                {applicant.aiAssessment.relevantSkills.map((sk, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-md bg-[#E9F1EB] text-[#527563] font-medium border border-[#D2E2D6]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing info warning if any */}
            {applicant.aiAssessment.missingInformation.length > 0 && (
              <div className="p-2.5 bg-[#FFF9F2] rounded-lg border border-[#F2D7B3] text-[#B88748] flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  Items requiring clarification: {applicant.aiAssessment.missingInformation.join(', ')}
                </span>
              </div>
            )}

            {/* Mandatory legal disclaimer */}
            <p className="text-[10px] text-[#9BA39D] pt-2 border-t border-[#E8ECE8] italic">
              AI-generated assessment for administrative assistance only. Final recruitment decisions remain with authorized personnel.
            </p>
          </div>

          {/* Grid: Documents & Internal Notes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Documents */}
            <div className="space-y-3">
              <h3 className="font-bold text-[#202923] font-heading">
                Application Documents ({applicant.documents.length})
              </h3>
              <div className="space-y-2">
                {applicant.documents.map((doc) => (
                  <div
                    key={doc.id}
                    onClick={() => setPreviewDocument(doc.contentPreview)}
                    className="p-3 bg-[#F7F8F6] hover:bg-[#F0F3F0] rounded-xl border border-[#E8ECE8] cursor-pointer transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[#527563]" />
                      <div>
                        <p className="font-semibold text-[#202923]">{doc.title}</p>
                        <p className="text-[10px] text-[#77817A]">{doc.fileSize} • Uploaded {doc.uploadDate}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#527563]">Preview</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Notes */}
            <div className="space-y-3">
              <h3 className="font-bold text-[#202923] font-heading">
                Internal Recruiter Notes ({applicant.notes.length})
              </h3>

              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Add confidential evaluation note..."
                  className="flex-1 px-3 py-1.5 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#527563] hover:bg-[#436152] text-white rounded-xl font-semibold shadow-xs"
                >
                  Post Note
                </button>
              </form>

              <div className="space-y-2 max-h-44 overflow-y-auto">
                {applicant.notes.length === 0 ? (
                  <p className="text-[#9BA39D] text-[11px] py-2">No internal notes recorded yet.</p>
                ) : (
                  applicant.notes.map((note) => (
                    <div key={note.id} className="p-2.5 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8] flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-[#202923]">{note.author}</span>
                          <span className="text-[10px] text-[#9BA39D]">{note.date.substring(0, 10)}</span>
                        </div>
                        <p className="text-[#4A554E] leading-relaxed">{note.text}</p>
                      </div>
                      <button
                        onClick={() => deleteInternalNote(applicant.id, note.id)}
                        className="p-1 text-[#9BA39D] hover:text-[#B85F5B]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Application Lifecycle Timeline */}
          <div className="space-y-3 pt-2">
            <h3 className="font-bold text-[#202923] font-heading">
              Application Lifecycle Timeline
            </h3>
            <div className="space-y-2 border-l-2 border-[#E8ECE8] pl-4 ml-1">
              {applicant.timeline.map((evt) => (
                <div key={evt.id} className="relative">
                  <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#527563] border-2 border-white" />
                  <p className="font-semibold text-[#202923]">{evt.event}</p>
                  <p className="text-[11px] text-[#77817A]">{evt.detail}</p>
                  <span className="text-[10px] text-[#9BA39D]">{evt.timestamp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Footer */}
          <div className="pt-4 border-t border-[#E8ECE8] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleApplicantAutomation(applicant.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                  applicant.automationPaused
                    ? 'bg-[#FFF9F2] text-[#B88748] border-[#F2D7B3]'
                    : 'bg-[#F7F8F6] text-[#4A554E] border-[#E8ECE8] hover:bg-[#F0F3F0]'
                }`}
              >
                {applicant.automationPaused ? <PlayCircle className="w-3.5 h-3.5" /> : <PauseCircle className="w-3.5 h-3.5" />}
                <span>{applicant.automationPaused ? 'Resume Automation' : 'Pause Automation'}</span>
              </button>

              <button
                onClick={() => toggleCommunicationOptOut(applicant.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                  applicant.communicationOptOut
                    ? 'bg-[#FFF3F3] text-[#B85F5B] border-[#F2C7C7]'
                    : 'bg-[#F7F8F6] text-[#4A554E] border-[#E8ECE8] hover:bg-[#F0F3F0]'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{applicant.communicationOptOut ? 'Suppressed (Opted Out)' : 'Mark Opt-Out'}</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#F0F3F0] hover:bg-[#E8ECE8] text-[#202923] font-semibold"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>

      {/* Document Preview Modal */}
      {previewDocument && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <h3 className="font-bold text-[#202923] font-heading text-sm">
                Document Content Preview
              </h3>
              <button
                onClick={() => setPreviewDocument(null)}
                className="p-1 rounded text-[#77817A] hover:bg-[#F0F3F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 bg-[#F7F8F6] rounded-xl font-mono text-xs text-[#202923] whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
              {previewDocument}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
