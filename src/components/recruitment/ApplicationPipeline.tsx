import React, { useState } from 'react';
import {
  Workflow,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Play,
  RotateCcw,
  Search,
  ExternalLink,
  ChevronRight,
  Database,
  ShieldCheck,
  Send,
  Layers,
  FileCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ApplicationSubmission } from '../../types';

export const ApplicationPipeline: React.FC = () => {
  const { applications, applicants, simulateIncomingApplication, addNotification } = useApp();

  // WordPress Simulation Form modal
  const [showSimModal, setShowSimModal] = useState(false);
  const [simName, setSimName] = useState('Elena Vance');
  const [simEmail, setSimEmail] = useState('elena.vance@example.com');
  const [simPhone, setSimPhone] = useState('+1 (555) 712-4490');
  const [simPosition, setSimPosition] = useState('Software Engineer');
  const [simExp, setSimExp] = useState(5);
  const [simCover, setSimCover] = useState('I am passionate about local AI deployments and high-performance Python FastAPI services.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any>(null);

  // Selected application for log inspection
  const [selectedSub, setSelectedSub] = useState<ApplicationSubmission | null>(applications[0] || null);

  const pipelineStages = [
    { key: 'received', title: '1. Received', desc: 'WordPress career webhook' },
    { key: 'validated', title: '2. Input Validation', desc: 'Payload & format integrity' },
    { key: 'duplicate_check', title: '3. Duplicate Check', desc: 'PostgreSQL email index' },
    { key: 'record_created', title: '4. Record Created', desc: 'PostgreSQL applicant row' },
    { key: 'ai_classified', title: '5. AI Classified', desc: 'Ollama Qwen3 8B inference' },
    { key: 'acknowledged', title: '6. Acknowledged', desc: 'Email confirmation sent' },
    { key: 'completed', title: '7. Pipeline Complete', desc: 'Ready for recruiter review' }
  ];

  const handleSimulateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionResult(null);

    const result = await simulateIncomingApplication({
      name: simName,
      email: simEmail,
      phone: simPhone,
      position: simPosition,
      experienceYears: Number(simExp),
      coverMessage: simCover
    });

    setIsSubmitting(false);
    setSubmissionResult(result);
  };

  const totalProcessed = applications.length;
  const totalDuplicates = applications.filter(a => a.stage === 'duplicate_flagged').length;
  const totalSuccessful = applications.filter(a => a.stage === 'completed').length;

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
            Application Intake Pipeline
          </h1>
          <p className="text-xs sm:text-sm text-[#77817A]">
            End-to-end trace from WordPress careers submission to local Ollama classification
          </p>
        </div>

        <button
          onClick={() => {
            setShowSimModal(true);
            setSubmissionResult(null);
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span>Simulate WordPress Application</span>
        </button>
      </div>

      {/* Stage Counters Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs">
          <p className="text-xs text-[#77817A]">Total Submissions</p>
          <p className="text-xl font-bold text-[#202923] font-heading tabular-nums mt-1">{totalProcessed}</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs">
          <p className="text-xs text-[#527563]">Completed Stages</p>
          <p className="text-xl font-bold text-[#527563] font-heading tabular-nums mt-1">{totalSuccessful}</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs">
          <p className="text-xs text-[#B88748]">Duplicates Detected</p>
          <p className="text-xl font-bold text-[#B88748] font-heading tabular-nums mt-1">{totalDuplicates}</p>
        </div>
        <div className="p-4 rounded-xl bg-white border border-[#E8ECE8] shadow-xs">
          <p className="text-xs text-[#77817A]">Inference Latency</p>
          <p className="text-xl font-bold text-[#202923] font-heading tabular-nums mt-1">1.1s avg</p>
        </div>
      </div>

      {/* Visual 7-Stage Horizontal / Responsive Pipeline */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#202923] font-heading">
            Processing Pipeline Stages
          </h3>
          <span className="text-xs text-[#59846A] flex items-center gap-1 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Webhook Ingress Active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
          {pipelineStages.map((stg, sIdx) => (
            <div
              key={sIdx}
              className="p-3 rounded-xl bg-[#F7F8F6] border border-[#E8ECE8] text-center space-y-1 relative"
            >
              <div className="w-5 h-5 rounded-full bg-[#E9F1EB] text-[#527563] font-bold text-[10px] mx-auto flex items-center justify-center">
                {sIdx + 1}
              </div>
              <p className="text-xs font-bold text-[#202923] truncate">{stg.title.split('. ')[1]}</p>
              <p className="text-[10px] text-[#77817A] line-clamp-1">{stg.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid: Queue of Recent Submissions & Selected Detail Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Submissions Queue */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-[#202923] font-heading">
            Incoming Applications Queue
          </h3>

          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {applications.map((sub) => {
              const isSelected = selectedSub?.id === sub.id;
              const isDup = sub.stage === 'duplicate_flagged';

              return (
                <div
                  key={sub.id}
                  onClick={() => setSelectedSub(sub)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-white border-[#527563] shadow-sm ring-1 ring-[#527563]'
                      : 'bg-[#F7F8F6] border-[#E8ECE8] hover:bg-white hover:border-[#D0DFE7]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#202923]">{sub.applicantName}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                      isDup
                        ? 'bg-[#FFF9F2] text-[#B88748] border-[#F2D7B3]'
                        : 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                    }`}>
                      {isDup ? 'Duplicate Flagged' : 'Pipeline Complete'}
                    </span>
                  </div>

                  <p className="text-xs text-[#77817A]">
                    {sub.position} • {sub.email}
                  </p>

                  <div className="flex items-center justify-between text-[11px] text-[#9BA39D] pt-2 mt-2 border-t border-[#E8ECE8]">
                    <span>Intake: {sub.receivedAt}</span>
                    <span className="text-[#527563] font-medium">Inspect Logs →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Log Details */}
        <div className="lg:col-span-6 p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4 flex flex-col justify-between">
          {selectedSub ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
                <div>
                  <h3 className="text-sm font-bold text-[#202923] font-heading">
                    Execution Log: {selectedSub.applicantName}
                  </h3>
                  <p className="text-xs text-[#77817A]">{selectedSub.email} • ID: {selectedSub.id}</p>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E9F1EB] text-[#527563] font-semibold">
                  {selectedSub.classification || 'Processed'}
                </span>
              </div>

              {/* Cover note */}
              {selectedSub.coverMessage && (
                <div className="p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
                  <span className="text-[10px] font-bold text-[#77817A] uppercase tracking-wider block mb-1">
                    Applicant Cover Note (Intake Payload)
                  </span>
                  <p className="text-xs text-[#202923] italic">
                    "{selectedSub.coverMessage}"
                  </p>
                </div>
              )}

              {/* Execution stages list */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#202923] block">
                  Step-by-Step Execution Logs:
                </span>
                <div className="space-y-2">
                  {selectedSub.logs.map((lg, lIdx) => (
                    <div
                      key={lIdx}
                      className="p-2.5 rounded-xl bg-[#F7F8F6] border border-[#E8ECE8] text-xs flex items-start gap-2.5"
                    >
                      <div className="mt-0.5">
                        {lg.status === 'success' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#59846A]" />
                        ) : lg.status === 'warning' ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-[#B88748]" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-[#77817A]" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#202923]">{lg.stage}</span>
                          <span className="text-[10px] text-[#9BA39D] font-mono">{lg.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-[#77817A] mt-0.5">{lg.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-20 text-center text-xs text-[#9BA39D]">
              Select an application submission to view execution traces.
            </div>
          )}
        </div>
      </div>

      {/* Simulate WordPress Submission Modal */}
      {showSimModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#527563] text-white flex items-center justify-center">
                  <Workflow className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#202923] font-heading">
                    Simulate WordPress Career Form
                  </h3>
                  <p className="text-xs text-[#77817A]">
                    Simulate a candidate submitting via your existing WordPress website
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSimModal(false)}
                className="p-1 rounded text-[#77817A] hover:bg-[#F0F3F0]"
              >
                ✕
              </button>
            </div>

            {submissionResult ? (
              <div className="space-y-4 py-2">
                <div className={`p-4 rounded-xl border ${
                  submissionResult.isDuplicate 
                    ? 'bg-[#FFF9F2] border-[#F2D7B3] text-[#B88748]' 
                    : 'bg-[#E9F1EB] border-[#D2E2D6] text-[#527563]'
                }`}>
                  <div className="flex items-center gap-2 font-bold text-sm mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {submissionResult.isDuplicate 
                        ? 'Duplicate Application Identified' 
                        : 'Application Ingested & AI Classified'}
                    </span>
                  </div>
                  <p className="text-xs">
                    {submissionResult.isDuplicate 
                      ? 'Email matched existing applicant profile. Record linked without creating duplicate contact.' 
                      : 'Applicant record created, Qwen3 8B classified submission, and acknowledgment dispatched.'}
                  </p>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setSubmissionResult(null);
                      setSimName('Marcus Drake');
                      setSimEmail('marcus.drake@example.com');
                    }}
                    className="px-3 py-1.5 text-xs text-[#527563] font-semibold hover:underline"
                  >
                    Simulate Another
                  </button>
                  <button
                    onClick={() => setShowSimModal(false)}
                    className="px-4 py-2 bg-[#527563] text-white text-xs font-semibold rounded-xl"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSimulateSubmit} className="space-y-3 text-xs">
                {/* Preset tester hints */}
                <div className="p-2.5 bg-[#F0F3F0] rounded-xl text-[11px] text-[#4A554E] flex items-center justify-between">
                  <span>Try duplicate test:</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSimName('Sarah Mitchell');
                      setSimEmail('sarah.mitchell@example.com');
                    }}
                    className="text-[#527563] font-semibold hover:underline"
                  >
                    Use sarah.mitchell@example.com
                  </button>
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={simName}
                    onChange={(e) => setSimName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={simEmail}
                    onChange={(e) => setSimEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-[#202923] block mb-1">Position Applied</label>
                    <select
                      value={simPosition}
                      onChange={(e) => setSimPosition(e.target.value)}
                      className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                    >
                      <option value="Software Engineer">Software Engineer</option>
                      <option value="Marketing Coordinator">Marketing Coordinator</option>
                      <option value="Data Analyst">Data Analyst</option>
                      <option value="Customer Support Representative">Customer Support Rep</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-[#202923] block mb-1">Years Experience</label>
                    <input
                      type="number"
                      min="0"
                      max="30"
                      value={simExp}
                      onChange={(e) => setSimExp(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Cover Note</label>
                  <textarea
                    rows={2}
                    value={simCover}
                    onChange={(e) => setSimCover(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div className="pt-3 border-t border-[#E8ECE8] flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSimModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-[#77817A] hover:bg-[#F0F3F0]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-xl bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold shadow-xs"
                  >
                    {isSubmitting ? 'Processing Pipeline...' : 'Submit to Pipeline'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
