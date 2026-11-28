import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Search,
  MessageSquare,
  Sparkles,
  Send,
  UserCheck,
  Bot,
  ShieldAlert,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  FileText,
  UserX,
  ExternalLink,
  ChevronRight,
  Inbox,
  Lock,
  PauseCircle,
  PlayCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Conversation, Message } from '../../types';

export const ConversationsView: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    conversations,
    applicants,
    sendMessage,
    generateAiResponse,
    approveAiResponse,
    rejectAiResponse,
    toggleHumanTakeover,
    toggleCommunicationOptOut,
    globalAutomationPaused
  } = useApp();

  // Active conversation selection
  const activeId = searchParams.get('id') || conversations[0]?.id;
  const activeConv = conversations.find(c => c.id === activeId) || conversations[0];
  const activeApplicant = applicants.find(a => a.id === activeConv?.applicantId);

  // Filter tabs: All, Unread, Needs Attention, AI Handled, Human Handled, Paused
  const [tabFilter, setTabFilter] = useState<'all' | 'unread' | 'attention' | 'ai' | 'human'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Composer states
  const [messageInput, setMessageInput] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  // Filter list
  const filteredConversations = conversations.filter(c => {
    const matchesSearch =
      searchQuery === '' ||
      c.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.applicantPosition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lastMessagePreview.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (tabFilter === 'unread') return c.unreadCount > 0;
    if (tabFilter === 'attention') return c.messages.some(m => m.status === 'pending_approval');
    if (tabFilter === 'ai') return c.mode === 'ai_managed';
    if (tabFilter === 'human') return c.mode === 'human_managed';

    return true;
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeConv) return;

    const ok = sendMessage(
      activeConv.id,
      messageInput,
      'admin',
      isInternalNote
    );

    if (ok) {
      setMessageInput('');
      setIsInternalNote(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!activeConv) return;
    setIsGeneratingAi(true);
    await generateAiResponse(activeConv.id);
    setIsGeneratingAi(false);
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col space-y-4">
      {/* Top Title & Quick Alert */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
            Communications Inbox
          </h1>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Centralized applicant messaging with local Ollama response drafting and immediate opt-out enforcement
          </p>
        </div>

        {globalAutomationPaused && (
          <div className="px-3 py-1.5 rounded-xl bg-[#FFF9F2] border border-[#F2D7B3] text-[#B88748] text-xs font-semibold flex items-center gap-2">
            <PauseCircle className="w-4 h-4" />
            <span>Global Automations Paused (Outbound drafts held)</span>
          </div>
        )}
      </div>

      {/* 3-Column Layout Container */}
      <div className="flex-1 bg-white rounded-2xl border border-[#E8ECE8] shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-0">
        {/* Column 1: Conversations List (3.5 cols) */}
        <div className="md:col-span-4 lg:col-span-3 border-r border-[#E8ECE8] flex flex-col h-full bg-[#F7F8F6]/40">
          {/* Search & Tabs */}
          <div className="p-3 border-b border-[#E8ECE8] space-y-2">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-[#9BA39D] absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-[#E8ECE8] rounded-lg text-xs text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563]"
              />
            </div>

            {/* Quick Filter Pills */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px]">
              {(['all', 'attention', 'unread', 'ai', 'human'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setTabFilter(tab)}
                  className={`px-2 py-0.5 rounded-md font-medium whitespace-nowrap transition-colors ${
                    tabFilter === tab
                      ? 'bg-[#527563] text-white shadow-xs'
                      : 'bg-white text-[#77817A] border border-[#E8ECE8] hover:bg-[#F0F3F0]'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab === 'attention' ? 'Needs Review' : tab === 'unread' ? 'Unread' : tab === 'ai' ? 'AI Managed' : 'Human'}
                </button>
              ))}
            </div>
          </div>

          {/* Conversations Thread List */}
          <div className="flex-1 overflow-y-auto divide-y divide-[#E8ECE8]">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#9BA39D]">
                No conversations found.
              </div>
            ) : (
              filteredConversations.map(conv => {
                const isSelected = activeConv?.id === conv.id;
                const hasPendingAi = conv.messages.some(m => m.status === 'pending_approval');

                return (
                  <div
                    key={conv.id}
                    onClick={() => setSearchParams({ id: conv.id })}
                    className={`p-3 cursor-pointer transition-colors text-left ${
                      isSelected
                        ? 'bg-white border-l-3 border-[#527563] shadow-xs'
                        : 'hover:bg-white/80'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-bold text-xs text-[#202923] truncate">
                          {conv.applicantName}
                        </span>
                        {conv.isOptedOut && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded font-semibold bg-[#FFF3F3] text-[#B85F5B]">
                            Opted Out
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-[#9BA39D] shrink-0 font-mono">
                        {conv.lastMessageTime.substring(11, 16)}
                      </span>
                    </div>

                    <p className="text-[11px] text-[#77817A] truncate mb-1.5">
                      {conv.lastMessagePreview}
                    </p>

                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-[#9BA39D] truncate">{conv.applicantPosition}</span>
                      {hasPendingAi && (
                        <span className="px-1.5 py-0.2 rounded bg-[#FFF9F2] text-[#B88748] border border-[#F2D7B3] font-semibold">
                          Approval Pending
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Column 2: Active Conversation Thread (5.5 cols) */}
        <div className="md:col-span-8 lg:col-span-6 flex flex-col h-full bg-white">
          {activeConv ? (
            <>
              {/* Conversation Top Header */}
              <div className="p-4 border-b border-[#E8ECE8] bg-[#F7F8F6]/50 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-[#202923] font-heading">
                      {activeConv.applicantName}
                    </h2>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${
                      activeConv.mode === 'human_managed'
                        ? 'bg-[#F3F0E9] text-[#7D6B42] border-[#E5DECD]'
                        : 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                    }`}>
                      {activeConv.mode === 'human_managed' ? 'Human Managed' : 'AI-Assisted'}
                    </span>
                  </div>
                  <p className="text-xs text-[#77817A]">
                    {activeConv.applicantEmail} • Role: {activeConv.applicantPosition}
                  </p>
                </div>

                {/* Human Takeover Toggle */}
                <button
                  onClick={() => toggleHumanTakeover(activeConv.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                    activeConv.mode === 'human_managed'
                      ? 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                      : 'bg-[#F0F3F0] text-[#202923] border-[#E8ECE8] hover:bg-[#E8ECE8]'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{activeConv.mode === 'human_managed' ? 'Resume AI Assistance' : 'Take Over Conversation'}</span>
                </button>
              </div>

              {/* Opt-Out Alert Banner if applicant is suppressed */}
              {activeConv.isOptedOut && (
                <div className="px-4 py-2.5 bg-[#FFF3F3] border-b border-[#F2C7C7] text-xs text-[#B85F5B] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>
                    <strong>Communication Suppressed:</strong> This applicant requested opt-out. Outgoing automated messages are blocked.
                  </span>
                </div>
              )}

              {/* Message Thread History */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {activeConv.messages.map((msg) => {
                  const isApplicant = msg.sender === 'applicant';
                  const isPendingApproval = msg.status === 'pending_approval';

                  if (msg.isInternalNote) {
                    return (
                      <div key={msg.id} className="p-3 bg-[#FFF9F2] border border-[#F2D7B3] rounded-xl text-xs space-y-1">
                        <div className="flex items-center justify-between text-[#B88748] font-semibold">
                          <span>Confidential Internal Note</span>
                          <span className="text-[10px] text-[#9BA39D]">{msg.timestamp}</span>
                        </div>
                        <p className="text-[#202923]">{msg.content}</p>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isApplicant ? 'items-start' : 'items-end'}`}
                    >
                      <div className="flex items-center gap-2 mb-1 px-1">
                        <span className="text-[11px] font-semibold text-[#77817A]">
                          {msg.senderName}
                        </span>
                        {msg.isAIGenerated && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded font-mono font-medium bg-[#E9F1EB] text-[#527563]">
                            Local Qwen3 8B
                          </span>
                        )}
                        <span className="text-[10px] text-[#9BA39D]">{msg.timestamp}</span>
                      </div>

                      <div
                        className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                          isApplicant
                            ? 'bg-[#F0F3F0] text-[#202923] rounded-tl-xs'
                            : isPendingApproval
                            ? 'bg-[#FFF9F2] text-[#202923] border border-[#F2D7B3] rounded-tr-xs'
                            : 'bg-[#527563] text-white rounded-tr-xs'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{msg.content}</p>

                        {/* If pending approval, show Approve / Edit / Reject buttons */}
                        {isPendingApproval && (
                          <div className="mt-3 pt-2.5 border-t border-[#F2D7B3] flex items-center justify-end gap-2 text-xs">
                            <button
                              onClick={() => rejectAiResponse(activeConv.id, msg.id)}
                              className="px-2.5 py-1 text-[#B85F5B] hover:bg-black/5 rounded-lg font-semibold"
                            >
                              Discard
                            </button>
                            <button
                              onClick={() => approveAiResponse(activeConv.id, msg.id)}
                              className="px-3 py-1 bg-[#527563] hover:bg-[#436152] text-white rounded-lg font-semibold shadow-xs flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Approve & Send</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Message Composer & AI Actions */}
              <div className="p-3 border-t border-[#E8ECE8] bg-[#F7F8F6]/50 space-y-2">
                {/* AI Draft Suggestion Button */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isGeneratingAi || activeConv.isOptedOut}
                      onClick={handleGenerateAI}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D2E2D6] hover:bg-[#E9F1EB] text-[#527563] font-semibold text-xs transition-colors shadow-xs cursor-pointer disabled:opacity-50"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isGeneratingAi ? 'Drafting with Qwen3 8B...' : 'Generate AI Response'}</span>
                    </button>

                    <label className="flex items-center gap-1.5 text-[#77817A] cursor-pointer text-[11px] select-none">
                      <input
                        type="checkbox"
                        checked={isInternalNote}
                        onChange={(e) => setIsInternalNote(e.target.checked)}
                        className="rounded text-[#527563]"
                      />
                      <span>Internal note mode</span>
                    </label>
                  </div>

                  <span className="text-[10px] text-[#9BA39D]">
                    {messageInput.length} chars
                  </span>
                </div>

                {/* Text Form */}
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    disabled={activeConv.isOptedOut && !isInternalNote}
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder={
                      activeConv.isOptedOut && !isInternalNote
                        ? 'Applicant opted out: automated/direct messages suppressed.'
                        : isInternalNote
                        ? 'Write an internal recruiter note visible only to your team...'
                        : 'Type your reply or use AI generator above...'
                    }
                    className="flex-1 px-3 py-2 bg-white border border-[#E8ECE8] rounded-xl text-xs text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563] disabled:bg-[#F0F3F0] disabled:cursor-not-allowed"
                  />
                  <button
                    type="submit"
                    disabled={(!messageInput.trim()) || (activeConv.isOptedOut && !isInternalNote)}
                    className="px-4 py-2 bg-[#527563] hover:bg-[#436152] disabled:opacity-50 text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="py-24 text-center text-xs text-[#9BA39D]">
              Select a conversation to view message history.
            </div>
          )}
        </div>

        {/* Column 3: Applicant Context Panel (3 cols) */}
        <div className="hidden lg:flex lg:col-span-3 border-l border-[#E8ECE8] flex-col h-full bg-[#F7F8F6]/30 p-4 space-y-4 overflow-y-auto text-xs">
          {activeApplicant ? (
            <>
              <div className="flex items-center gap-3 pb-3 border-b border-[#E8ECE8]">
                <div className="w-10 h-10 rounded-xl bg-[#527563] text-white flex items-center justify-center font-bold text-sm">
                  {activeApplicant.avatar || 'AP'}
                </div>
                <div>
                  <h3 className="font-bold text-[#202923] font-heading">{activeApplicant.name}</h3>
                  <p className="text-[11px] text-[#77817A]">{activeApplicant.position}</p>
                </div>
              </div>

              {/* Status & Match */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#77817A]">Classification:</span>
                  <span className="font-semibold text-[#527563]">{activeApplicant.classification}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#77817A]">Status:</span>
                  <span className="font-semibold text-[#202923]">{activeApplicant.status}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#77817A]">Experience:</span>
                  <span className="font-semibold text-[#202923]">{activeApplicant.experienceYears} Years</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#77817A]">Source:</span>
                  <span className="font-semibold text-[#202923]">{activeApplicant.source}</span>
                </div>
              </div>

              {/* Communication Permissions */}
              <div className="p-3 bg-white rounded-xl border border-[#E8ECE8] space-y-2">
                <span className="font-bold text-[#202923] block text-[11px] uppercase tracking-wider">
                  Communication Permissions
                </span>
                <div className="flex items-center justify-between text-[11px]">
                  <span>Automated Emails:</span>
                  <span className={activeApplicant.communicationOptOut ? 'text-[#B85F5B] font-semibold' : 'text-[#59846A] font-medium'}>
                    {activeApplicant.communicationOptOut ? 'Suppressed' : 'Allowed'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span>Follow-up Sequence:</span>
                  <span className={activeApplicant.communicationOptOut ? 'text-[#B85F5B] font-semibold' : 'text-[#59846A] font-medium'}>
                    {activeApplicant.communicationOptOut ? 'Disabled' : 'Active'}
                  </span>
                </div>

                <button
                  onClick={() => toggleCommunicationOptOut(activeApplicant.id, 'Recruiter conversation panel action')}
                  className={`w-full mt-2 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${
                    activeApplicant.communicationOptOut
                      ? 'bg-[#E9F1EB] text-[#527563] border-[#D2E2D6]'
                      : 'bg-[#FFF3F3] text-[#B85F5B] border-[#F2C7C7]'
                  }`}
                >
                  {activeApplicant.communicationOptOut ? 'Restore Permissions' : 'Enforce Immediate Opt-Out'}
                </button>
              </div>

              {/* AI Assessment Brief */}
              <div className="p-3 bg-[#E9F1EB]/50 rounded-xl border border-[#D2E2D6] space-y-1.5">
                <span className="font-bold text-[#527563] block text-[11px] uppercase tracking-wider">
                  AI Context Summary
                </span>
                <p className="text-[11px] text-[#4A554E] leading-relaxed">
                  {activeApplicant.aiAssessment.summary}
                </p>
              </div>

              {/* View Full Profile Link */}
              <button
                onClick={() => navigate(`/applicants?id=${activeApplicant.id}`)}
                className="w-full py-2 bg-white hover:bg-[#F0F3F0] border border-[#E8ECE8] text-[#202923] font-semibold rounded-xl text-xs flex items-center justify-center gap-1 transition-colors"
              >
                <span>View Full Profile</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </>
          ) : (
            <p className="text-[#9BA39D]">No applicant context available.</p>
          )}
        </div>
      </div>
    </div>
  );
};
