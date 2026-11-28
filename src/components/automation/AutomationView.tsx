import React, { useState } from 'react';
import {
  Workflow,
  Sparkles,
  PauseCircle,
  PlayCircle,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Sliders,
  Plus,
  Edit2,
  X,
  Play,
  RotateCcw,
  Shield,
  Layers,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Workflow as WorkflowType } from '../../types';

export const AutomationView: React.FC = () => {
  const {
    workflows,
    executionLogs,
    globalAutomationPaused,
    toggleGlobalAutomation,
    toggleWorkflow,
    updateWorkflow,
    addNotification
  } = useApp();

  // Selected workflow for visual node editor
  const [editingWorkflow, setEditingWorkflow] = useState<WorkflowType | null>(null);
  const [editedName, setEditedName] = useState('');
  const [editedDelay, setEditedDelay] = useState(0);
  const [showGlobalPauseModal, setShowGlobalPauseModal] = useState(false);

  const [logFilter, setLogFilter] = useState<'all' | 'success' | 'pending' | 'paused' | 'failed'>('all');

  const handleEditWorkflow = (wf: WorkflowType) => {
    setEditingWorkflow(wf);
    setEditedName(wf.name);
    setEditedDelay(wf.delayMinutes || 0);
  };

  const handleSaveWorkflow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingWorkflow) return;
    updateWorkflow(editingWorkflow.id, {
      name: editedName,
      delayMinutes: Number(editedDelay)
    });
    setEditingWorkflow(null);
  };

  const filteredLogs = executionLogs.filter(l => {
    if (logFilter === 'all') return true;
    return l.status === logFilter;
  });

  return (
    <div className="space-y-6">
      {/* Top Header & Global Automation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
            Automation Workflows
          </h1>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Configurable recruitment automation rules, multi-step triggers, and human oversight gates
          </p>
        </div>

        <button
          onClick={() => setShowGlobalPauseModal(true)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-colors cursor-pointer ${
            globalAutomationPaused
              ? 'bg-[#527563] hover:bg-[#436152] text-white'
              : 'bg-[#FFF9F2] hover:bg-[#FFF3E5] border border-[#F2D7B3] text-[#B88748]'
          }`}
        >
          {globalAutomationPaused ? (
            <>
              <PlayCircle className="w-4 h-4" />
              <span>Resume All Automations</span>
            </>
          ) : (
            <>
              <PauseCircle className="w-4 h-4" />
              <span>Pause All Automations Globally</span>
            </>
          )}
        </button>
      </div>

      {/* Global Status Banner if Paused */}
      {globalAutomationPaused && (
        <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-[#F2D7B3] text-xs text-[#B88748] flex items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <PauseCircle className="w-5 h-5 shrink-0" />
            <span>
              SYSTEM AUTOMATION SUSPENDED: All background candidate emails, acknowledgments, and follow-up timers are held in pending queue.
            </span>
          </div>
          <button
            onClick={toggleGlobalAutomation}
            className="px-3 py-1 bg-white border border-[#F2D7B3] rounded-lg text-xs font-bold hover:bg-black/5"
          >
            Resume Engine
          </button>
        </div>
      )}

      {/* 4 Active Workflows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {workflows.map((wf) => (
          <div
            key={wf.id}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between ${
              wf.active && !globalAutomationPaused
                ? 'bg-white border-[#E8ECE8] shadow-xs'
                : 'bg-[#F7F8F6] border-[#E8ECE8] opacity-80'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#F0F3F0] text-[#77817A]">
                  {wf.code}
                </span>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    wf.active && !globalAutomationPaused
                      ? 'bg-[#E9F1EB] text-[#527563]'
                      : 'bg-[#FFF9F2] text-[#B88748]'
                  }`}>
                    {wf.active && !globalAutomationPaused ? 'Active' : 'Paused'}
                  </span>

                  {/* Individual pause toggle */}
                  <button
                    onClick={() => toggleWorkflow(wf.id)}
                    className="p-1 rounded-md text-[#77817A] hover:bg-[#F0F3F0]"
                    title={wf.active ? 'Pause this workflow' : 'Resume this workflow'}
                  >
                    {wf.active ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#202923] font-heading">{wf.name}</h3>
                <p className="text-xs text-[#77817A] mt-1 leading-relaxed">{wf.description}</p>
              </div>

              {/* Trigger */}
              <div className="p-2.5 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8] text-xs">
                <span className="text-[10px] text-[#9BA39D] uppercase tracking-wider font-semibold block">Trigger</span>
                <span className="font-semibold text-[#202923]">{wf.trigger}</span>
              </div>

              {/* Action nodes count */}
              <div className="flex items-center justify-between text-xs text-[#77817A] pt-1">
                <span>{wf.actions.length} Connected Actions</span>
                <span className="tabular-nums">Executed {wf.executionCount} times</span>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#E8ECE8] flex items-center justify-between">
              <span className="text-[10px] text-[#9BA39D]">Last run: {wf.lastExecuted}</span>
              <button
                onClick={() => handleEditWorkflow(wf)}
                className="text-xs font-semibold text-[#527563] hover:underline flex items-center gap-1"
              >
                <Edit2 className="w-3 h-3" />
                <span>Configure Workflow</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Workflow Node Editor Modal */}
      {editingWorkflow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8ECE8] pb-3">
              <div>
                <h3 className="text-base font-bold text-[#202923] font-heading">
                  Workflow Editor: {editingWorkflow.code}
                </h3>
                <p className="text-xs text-[#77817A]">
                  Configure trigger criteria, decision conditions, and automated actions
                </p>
              </div>
              <button
                onClick={() => setEditingWorkflow(null)}
                className="p-1 rounded text-[#77817A] hover:bg-[#F0F3F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveWorkflow} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-[#202923] block mb-1">Workflow Name</label>
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                />
              </div>

              {/* Connected node graph representation */}
              <div className="space-y-2">
                <label className="font-semibold text-[#202923] block">Action Execution Sequence</label>
                <div className="space-y-2 p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
                  {/* Trigger Node */}
                  <div className="p-2.5 bg-white rounded-lg border border-[#D2E2D6] text-xs flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-[#E9F1EB] text-[#527563] font-mono text-[10px] font-bold">TRIGGER</span>
                    <span className="font-semibold text-[#202923]">{editingWorkflow.trigger}</span>
                  </div>

                  {/* Actions */}
                  {editingWorkflow.actions.map((act, idx) => (
                    <div key={act.id} className="p-2.5 bg-white rounded-lg border border-[#E8ECE8] text-xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#F0F3F0] text-[#77817A] text-[10px] font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <div>
                          <p className="font-semibold text-[#202923]">{act.label}</p>
                          <p className="text-[10px] text-[#77817A]">{act.description}</p>
                        </div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#F7F8F6] text-[#77817A] font-medium border border-[#E8ECE8]">
                        Configured
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E8ECE8] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => toggleWorkflow(editingWorkflow.id)}
                  className="text-xs font-semibold text-[#B88748] hover:underline"
                >
                  {editingWorkflow.active ? 'Pause this workflow' : 'Activate this workflow'}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingWorkflow(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-[#77817A] hover:bg-[#F0F3F0]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#527563] hover:bg-[#436152] text-white text-xs font-semibold rounded-xl shadow-xs"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global Pause Confirmation Modal */}
      {showGlobalPauseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full border border-[#E8ECE8] shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FFF9F2] text-[#B88748] flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#202923] font-heading">
                  {globalAutomationPaused ? 'Resume All Automations?' : 'Pause All Automations?'}
                </h3>
                <p className="text-xs text-[#77817A]">
                  System-wide recruitment automation control
                </p>
              </div>
            </div>

            <p className="text-xs text-[#4A554E] leading-relaxed">
              {globalAutomationPaused
                ? 'Resuming automations will restore automated applicant acknowledgments, follow-up notifications, and background timers.'
                : 'Pausing all automations will immediately block all automated emails and candidate acknowledgments. Applicant intake will continue to be stored safely in PostgreSQL.'}
            </p>

            <div className="pt-3 border-t border-[#E8ECE8] flex items-center justify-end gap-2 text-xs">
              <button
                onClick={() => setShowGlobalPauseModal(false)}
                className="px-4 py-2 rounded-xl font-semibold text-[#77817A] hover:bg-[#F0F3F0]"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toggleGlobalAutomation();
                  setShowGlobalPauseModal(false);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white shadow-xs ${
                  globalAutomationPaused ? 'bg-[#527563] hover:bg-[#436152]' : 'bg-[#B88748] hover:bg-[#9E733D]'
                }`}
              >
                {globalAutomationPaused ? 'Confirm Resume' : 'Confirm Global Pause'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Execution History Table */}
      <div className="p-5 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#202923] font-heading">
              Automation Execution History
            </h3>
            <p className="text-xs text-[#77817A]">
              Audit trail of automated recruitment triggers, validations, and AI tasks
            </p>
          </div>

          <div className="flex items-center gap-1 bg-[#F0F3F0] p-1 rounded-lg text-xs">
            {(['all', 'success', 'pending', 'paused'] as const).map(flt => (
              <button
                key={flt}
                onClick={() => setLogFilter(flt)}
                className={`px-2.5 py-1 rounded-md font-semibold transition-all ${
                  logFilter === flt
                    ? 'bg-white text-[#202923] shadow-xs'
                    : 'text-[#77817A] hover:text-[#202923]'
                }`}
              >
                {flt.charAt(0).toUpperCase() + flt.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E8ECE8] text-[#77817A] font-semibold">
                <th className="py-2.5 px-3">Workflow</th>
                <th className="py-2.5 px-3">Applicant Target</th>
                <th className="py-2.5 px-3">Trigger</th>
                <th className="py-2.5 px-3">Action Executed</th>
                <th className="py-2.5 px-3">Time</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8ECE8]">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-[#F7F8F6] transition-colors">
                  <td className="py-3 px-3 font-semibold text-[#202923]">{log.workflowName}</td>
                  <td className="py-3 px-3 text-[#4A554E]">{log.applicantName || 'System'}</td>
                  <td className="py-3 px-3 text-[#77817A]">{log.trigger}</td>
                  <td className="py-3 px-3 text-[#202923]">{log.action}</td>
                  <td className="py-3 px-3 text-[#9BA39D] font-mono text-[11px]">{log.executionTime}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      log.status === 'success'
                        ? 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                        : log.status === 'pending'
                        ? 'bg-[#FFF9F2] text-[#B88748] border-[#F2D7B3]'
                        : 'bg-[#F0F3F0] text-[#77817A] border-[#E8ECE8]'
                    }`}>
                      {log.status.toUpperCase()}
                    </span>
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
