import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  Bot,
  Send,
  Plus,
  Copy,
  Check,
  RotateCcw,
  Sliders,
  Cpu,
  Database,
  BookOpen,
  Trash2,
  Terminal,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AiWorkspace: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialPromptQuery = searchParams.get('prompt') || '';

  const { applicants, knowledgeDocuments, aiConfig } = useApp();

  const [activeTab, setActiveTab] = useState<'chat' | 'playground'>('chat');
  const [selectedModel, setSelectedModel] = useState<string>('qwen3:8b');
  const [messages, setMessages] = useState<Array<{ id: string; role: 'user' | 'assistant'; text: string; time: string; model?: string }>>([
    {
      id: 'm-1',
      role: 'user',
      text: 'Summarize the latest application from Sarah Mitchell and assess fit for Marketing Coordinator.',
      time: '10:14 AM'
    },
    {
      id: 'm-2',
      role: 'assistant',
      text: 'Sarah Mitchell has submitted an application for the Marketing Coordinator position. Her application indicates three years of relevant experience, strong campaign coordination skills across HubSpot and Google Analytics, and familiarity with multi-channel lead funnels. The application has been classified as Strong Match (94% confidence) and is awaiting administrator interview scheduling.',
      time: '10:14 AM',
      model: 'Qwen3 8B (Local Ollama)'
    }
  ]);

  const [inputMessage, setInputMessage] = useState(initialPromptQuery);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Playground states
  const [systemPrompt, setSystemPrompt] = useState('You are an expert recruitment assistant operating on private enterprise infrastructure. Adhere strictly to company policies and maintain an objective, welcoming tone.');
  const [testInput, setTestInput] = useState('An applicant with 3 years Node.js and React experience applies for Python backend developer. How should I classify?');
  const [playgroundOutput, setPlaygroundOutput] = useState('');
  const [isPlayingGenerating, setIsPlayingGenerating] = useState(false);

  const suggestedPrompts = [
    'Summarize latest application from Sarah Mitchell',
    'Compare skills of David Chen against FastAPI backend requirements',
    'Generate 5 structured interview questions for Data Analyst role',
    'Draft a friendly acknowledgment email for high-volume intake'
  ];

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isGenerating) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user' as const,
      text: inputMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsGenerating(true);

    // Simulate local inference delay
    await new Promise(r => setTimeout(r, 800));

    let reply = '';
    const q = userMsg.text.toLowerCase();

    if (q.includes('sarah') || q.includes('mitchell')) {
      reply = 'Sarah Mitchell submitted for Marketing Coordinator. Classification: Strong Match (94%). Her credentials include 3 years experience in digital campaign management at CloudPoint Systems, increasing multi-channel ROI by 38%. No negative flags detected.';
    } else if (q.includes('david') || q.includes('chen')) {
      reply = 'David Chen has 7 years of backend engineering experience. High proficiency in Python, FastAPI, PostgreSQL, and Docker. Directly matches our core self-hosted infrastructure requirements. Classified as Strong Match (97%).';
    } else if (q.includes('interview questions') || q.includes('questions')) {
      reply = `Structured Interview Questions for Candidate Evaluation:
1. Architectural Design: "Walk us through how you would architect an asynchronous webhook ingestion service using FastAPI and PostgreSQL."
2. Concurrency: "How do you manage database connection pooling when running multiple Uvicorn worker processes under load?"
3. Resilience: "Describe a scenario where a third-party or local inference service stalled. How did you implement graceful degradation?"
4. Data Integrity: "Explain your approach to idempotent duplicate detection across high-volume applicant payloads."
5. Culture: "How do you collaborate with recruiters and cross-functional teams when setting automated communication boundaries?"`;
    } else if (q.includes('rejection') || q.includes('draft')) {
      reply = `Subject: Update regarding your application at our company

Dear Candidate,

Thank you for your interest and the time invested in submitting your application for the open position.

After careful review by our hiring team against our current technical requirements, we have decided to advance with other candidates whose experience aligns more specifically with this particular opening.

We will keep your resume in our self-hosted applicant repository and will reach out if a relevant position opens in the future. We wish you continued success in your professional endeavors.

Best regards,
Recruitment Team`;
    } else {
      reply = `Analysis based on local Qwen3 8B inference:
Query: "${userMsg.text}"

Context retrieved: 2 relevant knowledge base documents from PostgreSQL.
Assessment: The query relates to recruitment operations. All information is processed on-premise without external cloud APIs. Suggested next steps: review candidate profile details in the Applicants Directory or run a workflow action.`;
    }

    const aiMsg = {
      id: `a-${Date.now()}`,
      role: 'assistant' as const,
      text: reply,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      model: 'Qwen3 8B (Local Ollama)'
    };

    setMessages(prev => [...prev, aiMsg]);
    setIsGenerating(false);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const runPlayground = async () => {
    setIsPlayingGenerating(true);
    await new Promise(r => setTimeout(r, 700));
    setPlaygroundOutput(
      `Classification: Potential Match (Confidence: 72%)\nReasoning: Candidate has solid fundamentals in React and Node.js with strong JavaScript proficiency. However, our primary backend stack requires production Python and FastAPI. Recommend flagging for recruiter screening to evaluate Python transferability or consider for frontend-focused positions.`
    );
    setIsPlayingGenerating(false);
  };

  return (
    <div className="h-[calc(100vh-8.5rem)] flex flex-col space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-[#202923] font-heading">
              AI Workspace
            </h1>
            <span className="px-2 py-0.5 rounded-full bg-[#527563] text-white text-[10px] font-bold uppercase tracking-wider">
              Open WebUI Integration
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#77817A]">
            Direct interaction with locally hosted Ollama (Qwen3 8B) • Zero external cloud API calls
          </p>
        </div>

        {/* Tab switch: Chat vs Playground */}
        <div className="flex items-center gap-1 bg-white border border-[#E8ECE8] p-1 rounded-xl shadow-xs self-start sm:self-auto">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'chat'
                ? 'bg-[#527563] text-white shadow-xs'
                : 'text-[#77817A] hover:text-[#202923]'
            }`}
          >
            Chat Workspace
          </button>
          <button
            onClick={() => setActiveTab('playground')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeTab === 'playground'
                ? 'bg-[#527563] text-white shadow-xs'
                : 'text-[#77817A] hover:text-[#202923]'
            }`}
          >
            Prompt Playground
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="flex-1 bg-white rounded-2xl border border-[#E8ECE8] shadow-xs overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-0">
        {/* Left Open WebUI Sidebar (3 cols) */}
        <div className="hidden md:flex md:col-span-4 lg:col-span-3 border-r border-[#E8ECE8] flex-col h-full bg-[#F7F8F6]/40 p-3 space-y-4 overflow-y-auto text-xs">
          {/* New Chat Button */}
          <button
            onClick={() => {
              setMessages([]);
              setInputMessage('');
            }}
            className="w-full py-2 px-3 rounded-xl bg-white border border-[#E8ECE8] hover:bg-[#F0F3F0] text-[#202923] font-semibold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Conversation</span>
          </button>

          {/* Model Selector Card */}
          <div className="p-3 bg-white rounded-xl border border-[#E8ECE8] space-y-2">
            <span className="text-[10px] font-bold text-[#77817A] uppercase tracking-wider block">
              Inference Engine
            </span>
            <div className="flex items-center gap-2 font-bold text-xs text-[#202923]">
              <Cpu className="w-4 h-4 text-[#527563]" />
              <span>Qwen3 8B (Instruct)</span>
            </div>
            <div className="text-[11px] text-[#77817A] space-y-1 pt-1 border-t border-[#E8ECE8]">
              <div className="flex justify-between">
                <span>Provider:</span>
                <span className="font-semibold text-[#202923]">Ollama (Local)</span>
              </div>
              <div className="flex justify-between">
                <span>Speed:</span>
                <span className="font-mono text-[#59846A]">~42 tok/s</span>
              </div>
              <div className="flex justify-between">
                <span>Context:</span>
                <span className="font-mono text-[#202923]">8,192 tokens</span>
              </div>
            </div>
          </div>

          {/* Knowledge Context Active */}
          <div className="p-3 bg-[#E9F1EB]/50 rounded-xl border border-[#D2E2D6] space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#527563] font-bold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Active Context</span>
            </div>
            <p className="text-[11px] text-[#4A554E]">
              Connected to {knowledgeDocuments.filter(d => d.active).length} company knowledge documents in PostgreSQL.
            </p>
          </div>

          {/* Prompt Suggestions */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-[#9BA39D] uppercase tracking-wider block px-1">
              Example Recruiter Queries
            </span>
            {suggestedPrompts.map((p, i) => (
              <div
                key={i}
                onClick={() => setInputMessage(p)}
                className="p-2 rounded-lg bg-white border border-[#E8ECE8] hover:bg-[#F0F3F0] cursor-pointer text-[11px] text-[#4A554E] transition-colors leading-tight"
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area (9 cols) */}
        <div className="md:col-span-8 lg:col-span-9 flex flex-col h-full bg-white">
          {activeTab === 'chat' ? (
            <>
              {/* Chat Messages Feed */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
                {messages.length === 0 ? (
                  <div className="py-20 text-center space-y-3 max-w-sm mx-auto">
                    <div className="w-12 h-12 rounded-2xl bg-[#E9F1EB] text-[#527563] mx-auto flex items-center justify-center">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-[#202923] font-heading text-sm">
                      Open WebUI AI Workspace
                    </h3>
                    <p className="text-xs text-[#77817A] leading-relaxed">
                      Ask questions about applicants, generate customized communications, or extract qualifications using locally hosted Qwen3 8B.
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    return (
                      <div
                        key={msg.id}
                        className={`flex gap-3 text-xs ${isUser ? 'justify-end' : 'justify-start'}`}
                      >
                        {!isUser && (
                          <div className="w-7 h-7 rounded-lg bg-[#527563] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                            Q
                          </div>
                        )}

                        <div className={`max-w-[85%] space-y-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                          <div className="flex items-center gap-2 text-[10px] text-[#77817A]">
                            <span>{isUser ? 'Administrator' : msg.model || 'Local Model'}</span>
                            <span>•</span>
                            <span>{msg.time}</span>
                          </div>

                          <div
                            className={`p-4 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                              isUser
                                ? 'bg-[#527563] text-white rounded-tr-xs'
                                : 'bg-[#F7F8F6] text-[#202923] border border-[#E8ECE8] rounded-tl-xs shadow-xs'
                            }`}
                          >
                            {msg.text}
                          </div>

                          {!isUser && (
                            <div className="flex items-center gap-2 pt-0.5">
                              <button
                                onClick={() => handleCopy(msg.id, msg.text)}
                                className="text-[10px] text-[#77817A] hover:text-[#202923] flex items-center gap-1"
                              >
                                {copiedId === msg.id ? <Check className="w-3 h-3 text-[#59846A]" /> : <Copy className="w-3 h-3" />}
                                <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                              </button>
                            </div>
                          )}
                        </div>

                        {isUser && (
                          <div className="w-7 h-7 rounded-lg bg-[#202923] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                            AD
                          </div>
                        )}
                      </div>
                    );
                  })
                )}

                {isGenerating && (
                  <div className="flex gap-3 text-xs items-center text-[#77817A] animate-pulse">
                    <div className="w-7 h-7 rounded-lg bg-[#527563] text-white flex items-center justify-center font-bold text-xs">
                      Q
                    </div>
                    <span>Qwen3 8B is processing prompt via Ollama...</span>
                  </div>
                )}
              </div>

              {/* Chat Input Bar */}
              <div className="p-3 sm:p-4 border-t border-[#E8ECE8] bg-[#F7F8F6]/50">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask about an applicant, request a summary, or test a prompt..."
                    className="flex-1 px-4 py-2.5 bg-white border border-[#E8ECE8] rounded-xl text-xs text-[#202923] placeholder-[#9BA39D] focus:outline-none focus:border-[#527563]"
                  />
                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isGenerating}
                    className="px-5 py-2.5 bg-[#527563] hover:bg-[#436152] disabled:opacity-50 text-white text-xs font-semibold rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>
                <div className="flex items-center justify-between text-[10px] text-[#9BA39D] mt-2 px-1">
                  <span>Self-Hosted Inference: Zero cloud API dependencies</span>
                  <span>Model: Qwen3 8B Instruct (4-bit Q4_K_M)</span>
                </div>
              </div>
            </>
          ) : (
            /* Prompt Playground View */
            <div className="flex-1 p-6 overflow-y-auto space-y-5 text-xs">
              <div>
                <h3 className="font-bold text-sm text-[#202923] font-heading">
                  Prompt Engineering & Testing Playground
                </h3>
                <p className="text-xs text-[#77817A]">
                  Test variations of system instructions before committing them to live automation workflows
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="font-semibold text-[#202923] block mb-1">System Instruction Prompt</label>
                  <textarea
                    rows={3}
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                    className="w-full p-3 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs font-mono text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-[#202923] block mb-1">Test Inquiry / Input</label>
                  <textarea
                    rows={2}
                    value={testInput}
                    onChange={(e) => setTestInput(e.target.value)}
                    className="w-full p-3 bg-[#F7F8F6] border border-[#E8ECE8] rounded-xl text-xs text-[#202923] focus:outline-none focus:border-[#527563]"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={runPlayground}
                    disabled={isPlayingGenerating}
                    className="px-4 py-2 bg-[#527563] hover:bg-[#436152] text-white font-semibold rounded-xl text-xs shadow-xs transition-all"
                  >
                    {isPlayingGenerating ? 'Running Test...' : 'Run Prompt Test'}
                  </button>
                </div>

                {playgroundOutput && (
                  <div className="p-4 bg-[#F0F3F0] rounded-xl border border-[#D2E2D6] space-y-2">
                    <span className="font-bold text-[#527563] block text-[11px] uppercase tracking-wider">
                      Simulated Model Output (Qwen3 8B)
                    </span>
                    <p className="text-xs text-[#202923] whitespace-pre-wrap leading-relaxed">
                      {playgroundOutput}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
