import React, { useState } from 'react';
import {
  Sparkles,
  Play,
  CheckCircle2,
  Clock,
  ArrowRight,
  X,
  RefreshCw,
  Layers,
  Shield,
  MessageSquare,
  AlertTriangle,
  Bot
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { demoScenarios } from '../../data/seededData';

interface ScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ScenarioModal: React.FC<ScenarioModalProps> = ({ isOpen, onClose }) => {
  const {
    activeScenario,
    scenarioRunning,
    scenarioStep,
    startScenario,
    cancelScenario
  } = useApp();

  const [selectedScenarioId, setSelectedScenarioId] = useState<string>('scenario-1');

  if (!isOpen) return null;

  const selectedScenario = demoScenarios.find(s => s.id === selectedScenarioId) || demoScenarios[0];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Core Pipeline': return 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]';
      case 'Communication': return 'bg-[#EAF0F3] text-[#476C7C] border-[#D0DFE7]';
      case 'Control': return 'bg-[#F3F0E9] text-[#7D6B42] border-[#E5DECD]';
      case 'Compliance': return 'bg-[#FFF3F3] text-[#B85F5B] border-[#F2C7C7]';
      case 'Reliability': return 'bg-[#FFF9F2] text-[#B88748] border-[#F2D7B3]';
      case 'AI Studio': return 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]';
      default: return 'bg-[#F0F3F0] text-[#77817A] border-[#E8ECE8]';
    }
  };

  const handleRun = () => {
    startScenario(selectedScenario.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-3xl w-full border border-[#E8ECE8] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8ECE8] flex items-center justify-between bg-[#F7F8F6]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#527563] text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[#202923] font-heading">
                Interactive Client Scenarios
              </h2>
              <p className="text-xs text-[#77817A]">
                Execute pre-configured enterprise workflows to demonstrate core product capabilities
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#E8ECE8] text-[#77817A] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body grid: scenario selector on left, details on right */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden divide-y md:divide-y-0 md:divide-x divide-[#E8ECE8]">
          {/* Left list */}
          <div className="md:col-span-5 p-3 overflow-y-auto space-y-1.5 bg-[#F7F8F6]/50">
            <div className="px-2 py-1 text-[10px] font-semibold tracking-wider text-[#9BA39D] uppercase">
              Select Scenario ({demoScenarios.length})
            </div>
            {demoScenarios.map((sc, idx) => {
              const isSelected = selectedScenario.id === sc.id;
              const isCurrentlyRunning = activeScenario?.id === sc.id && scenarioRunning;

              return (
                <div
                  key={sc.id}
                  onClick={() => setSelectedScenarioId(sc.id)}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-white border-[#527563] shadow-xs'
                      : 'bg-white/60 border-[#E8ECE8] hover:bg-white hover:border-[#D9DFD9]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${getBadgeColor(sc.badge)}`}>
                      {sc.badge}
                    </span>
                    {isCurrentlyRunning && (
                      <span className="flex items-center gap-1 text-[10px] text-[#527563] font-semibold animate-pulse">
                        <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                        Running
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-[#202923] line-clamp-1">{sc.title}</h4>
                  <p className="text-[11px] text-[#77817A] line-clamp-2 mt-0.5">
                    {sc.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right detail panel */}
          <div className="md:col-span-7 p-6 overflow-y-auto flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${getBadgeColor(selectedScenario.badge)}`}>
                  {selectedScenario.badge}
                </span>
                <span className="text-xs text-[#77817A]">
                  Step Execution Simulation
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#202923] font-heading">
                  {selectedScenario.title}
                </h3>
                <p className="text-xs text-[#77817A] mt-1 leading-relaxed">
                  {selectedScenario.description}
                </p>
              </div>

              <div className="p-3 bg-[#F0F3F0] rounded-xl border border-[#E8ECE8]">
                <span className="text-[11px] font-bold text-[#527563] uppercase tracking-wider block mb-1">
                  Client Business Value
                </span>
                <p className="text-xs text-[#202923] leading-relaxed">
                  {selectedScenario.objective}
                </p>
              </div>

              {/* Steps timeline */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#202923] block">
                  Demonstration Stages:
                </span>
                <div className="space-y-2">
                  {selectedScenario.steps.map((step, sIdx) => {
                    const isPassed = activeScenario?.id === selectedScenario.id && scenarioStep > sIdx;
                    const isCurrent = activeScenario?.id === selectedScenario.id && scenarioStep === sIdx + 1 && scenarioRunning;

                    return (
                      <div
                        key={sIdx}
                        className={`flex items-start gap-2.5 p-2 rounded-lg text-xs transition-colors ${
                          isCurrent
                            ? 'bg-[#E9F1EB] border border-[#527563] font-semibold text-[#527563]'
                            : isPassed
                            ? 'text-[#59846A] bg-[#F7F8F6]'
                            : 'text-[#4A554E]'
                        }`}
                      >
                        <div className="mt-0.5 shrink-0">
                          {isPassed ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#59846A]" />
                          ) : isCurrent ? (
                            <RefreshCw className="w-3.5 h-3.5 text-[#527563] animate-spin" />
                          ) : (
                            <div className="w-3.5 h-3.5 rounded-full border border-[#9BA39D] flex items-center justify-center text-[9px] font-mono">
                              {sIdx + 1}
                            </div>
                          )}
                        </div>
                        <span className="leading-tight">{step}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Actions footer inside right panel */}
            <div className="pt-4 border-t border-[#E8ECE8] flex items-center justify-between">
              <button
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#77817A] hover:text-[#202923] hover:bg-[#F0F3F0] rounded-lg transition-colors"
              >
                Close
              </button>

              <button
                onClick={handleRun}
                disabled={scenarioRunning}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all ${
                  scenarioRunning
                    ? 'bg-[#D9DFD9] text-[#77817A] cursor-not-allowed'
                    : 'bg-[#527563] hover:bg-[#436152] text-white hover:shadow-md cursor-pointer'
                }`}
              >
                {scenarioRunning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Executing Scenario...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>Run This Scenario</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
