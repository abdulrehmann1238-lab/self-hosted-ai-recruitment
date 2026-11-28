import React, { useState } from 'react';
import {
  Sliders,
  Cpu,
  Sparkles,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Play
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AiConfigView: React.FC = () => {
  const { aiConfig, updateAiConfig } = useApp();

  const [temp, setTemp] = useState(aiConfig.temperature);
  const [maxTok, setMaxTok] = useState(aiConfig.maxTokens);
  const [tone, setTone] = useState(aiConfig.defaultTone);
  const [behavior, setBehavior] = useState(aiConfig.classificationBehavior);
  const [uncertainty, setUncertainty] = useState(aiConfig.uncertaintyThreshold);
  const [reqApproval, setReqApproval] = useState(aiConfig.requireHumanApprovalForReplies);

  // Test bench
  const [testInquiry, setTestInquiry] = useState('Can you provide more information about the interview timeline for software engineering?');
  const [testResponse, setTestResponse] = useState('');
  const [isTesting, setIsTesting] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateAiConfig({
      temperature: temp,
      maxTokens: maxTok,
      defaultTone: tone,
      classificationBehavior: behavior,
      uncertaintyThreshold: uncertainty,
      requireHumanApprovalForReplies: reqApproval
    });
  };

  const handleRunTest = async () => {
    setIsTesting(true);
    await new Promise(r => setTimeout(r, 700));
    setTestResponse(
      `Simulated Local Output (Qwen3 8B, temp: ${temp}):\n"Hello, thank you for reaching out. Initial application reviews are typically completed within 3 to 5 business days, followed by technical interviews scheduled for shortlisted candidates in the following week."\n\n• Confidence: 91%\n• Tone: ${tone}\n• Escalation: None required`
    );
    setIsTesting(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
          Local AI Model Configuration
        </h1>
        <p className="text-xs sm:text-sm text-[#77817A]">
          Configure local Ollama Qwen3 8B inference parameters, classification criteria, and human escalation rules
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Settings Form (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-5">
          <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-3">
            Inference & Behavior Parameters
          </h3>

          <form onSubmit={handleSave} className="space-y-4 text-xs">
            {/* Host info */}
            <div className="grid grid-cols-2 gap-3 p-3 bg-[#F7F8F6] rounded-xl border border-[#E8ECE8]">
              <div>
                <span className="text-[10px] text-[#77817A] uppercase font-bold block">Engine</span>
                <span className="font-semibold text-[#202923]">Ollama Local Daemon</span>
              </div>
              <div>
                <span className="text-[10px] text-[#77817A] uppercase font-bold block">Model</span>
                <span className="font-semibold text-[#202923]">Qwen3 8B (q4_K_M)</span>
              </div>
            </div>

            {/* Temperature Slider */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-[#202923]">Inference Temperature: {temp}</label>
                <span className="text-[10px] text-[#77817A]">Lower = more factual & consistent</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={temp}
                onChange={(e) => setTemp(parseFloat(e.target.value))}
                className="w-full accent-[#527563]"
              />
            </div>

            {/* Max Output Tokens */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-[#202923]">Max Output Tokens: {maxTok}</label>
                <span className="text-[10px] text-[#77817A]">Controls response length limit</span>
              </div>
              <input
                type="range"
                min="256"
                max="2048"
                step="128"
                value={maxTok}
                onChange={(e) => setMaxTok(parseInt(e.target.value))}
                className="w-full accent-[#527563]"
              />
            </div>

            {/* Tone Selector */}
            <div>
              <label className="font-semibold text-[#202923] block mb-1">Default Communication Tone</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
              >
                <option value="Professional & Welcoming">Professional & Welcoming (Recommended)</option>
                <option value="Direct & Objective">Direct & Objective</option>
                <option value="Empathetic & Encouraging">Empathetic & Encouraging</option>
              </select>
            </div>

            {/* Classification Behavior */}
            <div>
              <label className="font-semibold text-[#202923] block mb-1">Candidate Classification Policy</label>
              <select
                value={behavior}
                onChange={(e) => setBehavior(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
              >
                <option value="Balanced Match">Balanced Match (Standard)</option>
                <option value="Strict Criteria">Strict Criteria (Higher precision)</option>
                <option value="Inclusive Potential">Inclusive Potential (Higher recall)</option>
              </select>
            </div>

            {/* Human Gate Toggle */}
            <div className="p-3 bg-[#F0F3F0] rounded-xl flex items-center justify-between">
              <div>
                <span className="font-bold text-[#202923] block">Require Recruiter Approval for Responses</span>
                <span className="text-[10px] text-[#77817A]">Drafts stay in review queue before sending</span>
              </div>
              <input
                type="checkbox"
                checked={reqApproval}
                onChange={(e) => setReqApproval(e.target.checked)}
                className="w-4 h-4 rounded text-[#527563] accent-[#527563]"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#527563] hover:bg-[#436152] text-white font-semibold rounded-xl text-xs shadow-xs transition-colors"
              >
                Save Configuration
              </button>
            </div>
          </form>
        </div>

        {/* Live AI Test Bench (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E8ECE8] shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-[#202923] font-heading border-b border-[#E8ECE8] pb-3">
              Live AI Test Bench
            </h3>

            <p className="text-xs text-[#77817A]">
              Test how current configuration responds to candidate inquiries using local context.
            </p>

            <div>
              <label className="font-semibold text-[#202923] block mb-1">Sample Candidate Inquiry</label>
              <textarea
                rows={3}
                value={testInquiry}
                onChange={(e) => setTestInquiry(e.target.value)}
                className="w-full p-3 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
              />
            </div>

            <button
              onClick={handleRunTest}
              disabled={isTesting}
              className="w-full py-2 bg-[#527563] hover:bg-[#436152] text-white font-semibold rounded-xl text-xs shadow-xs transition-colors"
            >
              {isTesting ? 'Running Local Inference...' : 'Test Response'}
            </button>

            {testResponse && (
              <div className="p-3.5 bg-[#F0F3F0] rounded-xl border border-[#D2E2D6] space-y-1 text-xs">
                <span className="font-bold text-[#527563] block text-[10px] uppercase">
                  Model Output
                </span>
                <p className="whitespace-pre-wrap text-[#202923] leading-relaxed text-[11px]">
                  {testResponse}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
