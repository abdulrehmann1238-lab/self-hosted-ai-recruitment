import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Applicant,
  ApplicationSubmission,
  Conversation,
  Workflow,
  AutomationExecutionLog,
  KnowledgeDocument,
  ServiceHealth,
  AuditLogEvent,
  AdminAccount,
  AIConfiguration,
  NotificationItem,
  DemoScenario,
  ApplicantStatus,
  AIClassification
} from '../types';
import {
  initialApplicants,
  initialApplications,
  initialConversations,
  initialWorkflows,
  initialExecutionLogs,
  initialKnowledgeDocuments,
  initialServicesHealth,
  initialAuditLogs,
  initialAdminAccounts,
  initialAIConfig,
  demoScenarios
} from '../data/seededData';

interface AppContextType {
  applicants: Applicant[];
  applications: ApplicationSubmission[];
  conversations: Conversation[];
  workflows: Workflow[];
  executionLogs: AutomationExecutionLog[];
  knowledgeDocuments: KnowledgeDocument[];
  servicesHealth: ServiceHealth[];
  auditLogs: AuditLogEvent[];
  adminAccounts: AdminAccount[];
  aiConfig: AIConfiguration;
  globalAutomationPaused: boolean;
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  activeScenario: DemoScenario | null;
  scenarioRunning: boolean;
  scenarioStep: number;

  // Actions
  addApplicant: (applicant: Partial<Applicant>) => Applicant;
  updateApplicant: (id: string, updates: Partial<Applicant>) => void;
  updateApplicantStatus: (id: string, status: ApplicantStatus) => void;
  addInternalNote: (applicantId: string, noteText: string) => void;
  deleteInternalNote: (applicantId: string, noteId: string) => void;
  toggleApplicantAutomation: (applicantId: string) => void;
  toggleCommunicationOptOut: (applicantId: string, reason?: string) => void;
  
  // Pipeline & WordPress
  simulateIncomingApplication: (data: {
    name: string;
    email: string;
    phone: string;
    position: string;
    experienceYears: number;
    coverMessage: string;
  }) => Promise<{ success: boolean; isDuplicate: boolean; applicantId?: string }>;

  // Conversations
  sendMessage: (conversationId: string, content: string, sender: 'admin' | 'applicant' | 'ai', isNote?: boolean) => boolean;
  generateAiResponse: (conversationId: string, promptOverride?: string) => Promise<string>;
  approveAiResponse: (conversationId: string, messageId: string) => void;
  rejectAiResponse: (conversationId: string, messageId: string) => void;
  toggleHumanTakeover: (conversationId: string) => void;

  // Workflows & Automation
  toggleWorkflow: (id: string) => void;
  updateWorkflow: (id: string, updates: Partial<Workflow>) => void;
  toggleGlobalAutomation: () => void;

  // AI & Knowledge
  updateAiConfig: (updates: Partial<AIConfiguration>) => void;
  addKnowledgeDocument: (doc: Omit<KnowledgeDocument, 'id' | 'lastUpdated'>) => void;
  updateKnowledgeDocument: (id: string, updates: Partial<KnowledgeDocument>) => void;
  deleteKnowledgeDocument: (id: string) => void;
  toggleKnowledgeDocumentActive: (id: string) => void;

  // System & Outage
  simulateAiOutage: () => void;
  restoreAiService: () => void;

  // Admins & Settings
  addAdminAccount: (admin: Omit<AdminAccount, 'id' | 'lastLogin'>) => void;
  updateAdminRole: (id: string, role: AdminAccount['role']) => void;
  toggleAdminStatus: (id: string) => void;

  // Notifications & Scenarios
  addNotification: (title: string, message: string, type?: NotificationItem['type'], link?: string) => void;
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  startScenario: (scenarioId: string) => void;
  cancelScenario: () => void;
  resetToDefaults: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY_PREFIX = 'recruitment_intel_';

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(LOCAL_STORAGE_KEY_PREFIX + key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) {
    console.error(`Error loading ${key} from storage:`, e);
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving ${key} to storage:`, e);
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [applicants, setApplicants] = useState<Applicant[]>(() => 
    loadFromStorage('applicants', initialApplicants)
  );
  const [applications, setApplications] = useState<ApplicationSubmission[]>(() => 
    loadFromStorage('applications', initialApplications)
  );
  const [conversations, setConversations] = useState<Conversation[]>(() => 
    loadFromStorage('conversations', initialConversations)
  );
  const [workflows, setWorkflows] = useState<Workflow[]>(() => 
    loadFromStorage('workflows', initialWorkflows)
  );
  const [executionLogs, setExecutionLogs] = useState<AutomationExecutionLog[]>(() => 
    loadFromStorage('executionLogs', initialExecutionLogs)
  );
  const [knowledgeDocuments, setKnowledgeDocuments] = useState<KnowledgeDocument[]>(() => 
    loadFromStorage('knowledgeDocuments', initialKnowledgeDocuments)
  );
  const [servicesHealth, setServicesHealth] = useState<ServiceHealth[]>(() => 
    loadFromStorage('servicesHealth', initialServicesHealth)
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEvent[]>(() => 
    loadFromStorage('auditLogs', initialAuditLogs)
  );
  const [adminAccounts, setAdminAccounts] = useState<AdminAccount[]>(() => 
    loadFromStorage('adminAccounts', initialAdminAccounts)
  );
  const [aiConfig, setAiConfig] = useState<AIConfiguration>(() => 
    loadFromStorage('aiConfig', initialAIConfig)
  );
  const [globalAutomationPaused, setGlobalAutomationPaused] = useState<boolean>(() => 
    loadFromStorage('globalAutomationPaused', false)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => [
    {
      id: 'notif-1',
      title: 'Platform Ready',
      message: 'Self-hosted AI recruitment platform operational with local Qwen3 8B model.',
      time: 'Just now',
      type: 'info',
      read: false
    },
    {
      id: 'notif-2',
      title: 'WordPress Webhook Active',
      message: 'Connected to existing company website application endpoint.',
      time: '15m ago',
      type: 'success',
      read: false
    }
  ]);

  const [activeScenario, setActiveScenario] = useState<DemoScenario | null>(null);
  const [scenarioRunning, setScenarioRunning] = useState<boolean>(false);
  const [scenarioStep, setScenarioStep] = useState<number>(0);

  // Sync to storage on state change
  useEffect(() => { saveToStorage('applicants', applicants); }, [applicants]);
  useEffect(() => { saveToStorage('applications', applications); }, [applications]);
  useEffect(() => { saveToStorage('conversations', conversations); }, [conversations]);
  useEffect(() => { saveToStorage('workflows', workflows); }, [workflows]);
  useEffect(() => { saveToStorage('executionLogs', executionLogs); }, [executionLogs]);
  useEffect(() => { saveToStorage('knowledgeDocuments', knowledgeDocuments); }, [knowledgeDocuments]);
  useEffect(() => { saveToStorage('servicesHealth', servicesHealth); }, [servicesHealth]);
  useEffect(() => { saveToStorage('auditLogs', auditLogs); }, [auditLogs]);
  useEffect(() => { saveToStorage('adminAccounts', adminAccounts); }, [adminAccounts]);
  useEffect(() => { saveToStorage('aiConfig', aiConfig); }, [aiConfig]);
  useEffect(() => { saveToStorage('globalAutomationPaused', globalAutomationPaused); }, [globalAutomationPaused]);

  const addNotification = (title: string, message: string, type: NotificationItem['type'] = 'info', link?: string) => {
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title,
      message,
      time: 'Just now',
      type,
      read: false,
      link
    };
    setNotifications(prev => [newNotif, ...prev.slice(0, 24)]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const recordAudit = (action: string, resource: string, category: AuditLogEvent['category'], details: string, user = 'admin@company.com') => {
    const newEvent: AuditLogEvent = {
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user,
      action,
      resource,
      category,
      details,
      ipAddress: '192.168.1.104'
    };
    setAuditLogs(prev => [newEvent, ...prev]);
  };

  const addApplicant = (partial: Partial<Applicant>): Applicant => {
    const id = `app-${String(applicants.length + 1).padStart(3, '0')}`;
    const initials = partial.name ? partial.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'AP';
    const now = new Date().toISOString();
    
    const newApp: Applicant = {
      id,
      name: partial.name || 'Unnamed Applicant',
      email: partial.email || 'applicant@example.com',
      phone: partial.phone || '+1 (555) 000-0000',
      location: partial.location || 'Remote',
      position: partial.position || 'General Application',
      experienceYears: partial.experienceYears ?? 2,
      source: partial.source || 'Website',
      applicationDate: now,
      status: 'New',
      classification: partial.classification || 'Strong Match',
      communicationOptOut: false,
      automationPaused: false,
      humanTakeover: false,
      reviewedByAdmin: false,
      avatar: initials,
      aiAssessment: partial.aiAssessment || {
        classification: 'Strong Match',
        confidence: 88,
        relevantSkills: ['General Competence', 'Communication'],
        extractedExperienceYears: partial.experienceYears ?? 2,
        extractedRoleHistory: ['Professional Candidate'],
        missingInformation: [],
        summary: 'Application processed by local Qwen3 8B. Good baseline alignment.',
        generatedDate: now,
        modelUsed: 'Qwen3 8B (Local Ollama)'
      },
      documents: partial.documents || [
        {
          id: `doc-${Date.now()}`,
          title: `Resume - ${partial.name}.pdf`,
          type: 'resume',
          fileName: `${(partial.name || 'resume').replace(/\s+/g, '_')}_CV.pdf`,
          fileSize: '240 KB',
          uploadDate: now.substring(0, 10),
          contentPreview: `Candidate profile for ${partial.name}. Extracted experience: ${partial.experienceYears ?? 2} years.`
        }
      ],
      notes: [],
      timeline: [
        { id: `t-${Date.now()}-1`, event: 'Application Received', timestamp: now.substring(0, 16).replace('T', ' '), type: 'system', detail: `Received via ${partial.source || 'Website'}` },
        { id: `t-${Date.now()}-2`, event: 'Duplicate Check', timestamp: now.substring(0, 16).replace('T', ' '), type: 'system', detail: 'Email uniqueness verified (0 matches)' },
        { id: `t-${Date.now()}-3`, event: 'AI Classification', timestamp: now.substring(0, 16).replace('T', ' '), type: 'ai', detail: `Classified as ${partial.classification || 'Strong Match'} (Local Ollama)` }
      ]
    };

    setApplicants(prev => [newApp, ...prev]);
    recordAudit('Applicant Record Created', `Applicant ${newApp.name} (${newApp.id})`, 'applicant', `Created applicant for position ${newApp.position}`);
    return newApp;
  };

  const updateApplicant = (id: string, updates: Partial<Applicant>) => {
    setApplicants(prev => prev.map(app => app.id === id ? { ...app, ...updates } : app));
    recordAudit('Applicant Profile Modified', `Applicant ID ${id}`, 'applicant', `Updated fields: ${Object.keys(updates).join(', ')}`);
  };

  const updateApplicantStatus = (id: string, status: ApplicantStatus) => {
    setApplicants(prev => prev.map(app => {
      if (app.id === id) {
        const now = new Date().toISOString().substring(0, 16).replace('T', ' ');
        return {
          ...app,
          status,
          reviewedByAdmin: true,
          timeline: [
            ...app.timeline,
            { id: `t-${Date.now()}`, event: 'Status Updated', timestamp: now, type: 'human', detail: `Status changed to ${status} by administrator` }
          ]
        };
      }
      return app;
    }));
    recordAudit('Applicant Status Changed', `Applicant ID ${id}`, 'applicant', `Transitioned status to ${status}`);
    addNotification('Applicant Status Updated', `Status updated to ${status}`, 'info', `/applicants`);
  };

  const addInternalNote = (applicantId: string, noteText: string) => {
    const newNote = {
      id: `note-${Date.now()}`,
      author: 'Administrator',
      date: new Date().toISOString(),
      text: noteText
    };
    setApplicants(prev => prev.map(app => {
      if (app.id === applicantId) {
        return { ...app, notes: [newNote, ...app.notes] };
      }
      return app;
    }));
    recordAudit('Internal Note Added', `Applicant ID ${applicantId}`, 'applicant', `Added note: "${noteText.substring(0, 40)}..."`);
    addNotification('Note Added', 'Internal note attached to applicant record', 'success');
  };

  const deleteInternalNote = (applicantId: string, noteId: string) => {
    setApplicants(prev => prev.map(app => {
      if (app.id === applicantId) {
        return { ...app, notes: app.notes.filter(n => n.id !== noteId) };
      }
      return app;
    }));
    recordAudit('Internal Note Deleted', `Applicant ID ${applicantId}`, 'applicant', `Deleted note ${noteId}`);
  };

  const toggleApplicantAutomation = (applicantId: string) => {
    let newState = false;
    setApplicants(prev => prev.map(app => {
      if (app.id === applicantId) {
        newState = !app.automationPaused;
        return { ...app, automationPaused: newState };
      }
      return app;
    }));
    recordAudit('Applicant Automation Toggled', `Applicant ID ${applicantId}`, 'automation', `Automation paused state set to ${newState}`);
    addNotification('Automation Status Changed', `Applicant automation ${newState ? 'paused' : 'resumed'}`, newState ? 'warning' : 'success');
  };

  const toggleCommunicationOptOut = (applicantId: string, reason = 'Direct administrative toggle') => {
    let nowOptedOut = false;
    let targetName = '';
    setApplicants(prev => prev.map(app => {
      if (app.id === applicantId) {
        nowOptedOut = !app.communicationOptOut;
        targetName = app.name;
        return {
          ...app,
          communicationOptOut: nowOptedOut,
          automationPaused: nowOptedOut ? true : app.automationPaused
        };
      }
      return app;
    }));

    // Update corresponding conversation as well
    setConversations(prev => prev.map(conv => {
      if (conv.applicantId === applicantId) {
        return {
          ...conv,
          isOptedOut: nowOptedOut,
          mode: nowOptedOut ? 'human_managed' : conv.mode
        };
      }
      return conv;
    }));

    recordAudit('Immediate Opt-Out Enforced', `Applicant ${targetName} (${applicantId})`, 'compliance', `Opt-out status: ${nowOptedOut ? 'SUPPRESSED' : 'RESTORED'}. Reason: ${reason}`);
    addNotification(
      nowOptedOut ? 'Communication Suppressed (Opt-Out)' : 'Communication Permission Restored',
      nowOptedOut ? `All automated communications blocked for ${targetName}` : `Automations permitted for ${targetName}`,
      nowOptedOut ? 'warning' : 'info',
      '/rules'
    );
  };

  // Simulate WordPress Application Submission with the full 7-stage pipeline
  const simulateIncomingApplication = async (data: {
    name: string;
    email: string;
    phone: string;
    position: string;
    experienceYears: number;
    coverMessage: string;
  }): Promise<{ success: boolean; isDuplicate: boolean; applicantId?: string }> => {
    const timestampStr = new Date().toISOString().substring(0, 16).replace('T', ' ');

    // 1. Check duplicate
    const existing = applicants.find(a => a.email.toLowerCase().trim() === data.email.toLowerCase().trim());
    const isDuplicate = !!existing;

    const subId = `sub-${Date.now()}`;
    const newSubmission: ApplicationSubmission = {
      id: subId,
      applicantId: existing ? existing.id : `app-${String(applicants.length + 1).padStart(3, '0')}`,
      applicantName: data.name,
      email: data.email,
      phone: data.phone,
      position: data.position,
      experienceYears: data.experienceYears,
      coverMessage: data.coverMessage,
      receivedAt: timestampStr,
      source: 'Website',
      stage: isDuplicate ? 'duplicate_flagged' : 'completed',
      classification: isDuplicate ? existing.classification : (data.experienceYears >= 5 ? 'Strong Match' : data.experienceYears >= 2 ? 'Potential Match' : 'Needs Review'),
      acknowledgmentSent: !isDuplicate && !globalAutomationPaused,
      duplicateOf: existing ? existing.id : undefined,
      logs: [
        { timestamp: '00:00.1', stage: 'Input Validation', status: 'success', message: 'Payload received from WordPress career form webhook. All fields validated.' },
        {
          timestamp: '00:00.4',
          stage: 'Duplicate Detection',
          status: isDuplicate ? 'warning' : 'success',
          message: isDuplicate 
            ? `Duplicate email detected! Linked to existing applicant ${existing.name} (${existing.id})`
            : 'Uniqueness confirmed. No matching email in PostgreSQL index.'
        }
      ]
    };

    if (isDuplicate) {
      newSubmission.logs.push({
        timestamp: '00:00.8',
        stage: 'Duplicate Handling',
        status: 'info',
        message: 'Suppressed duplicate applicant creation; added note to existing profile.'
      });
      setApplications(prev => [newSubmission, ...prev]);
      addNotification('Duplicate Application Detected', `Application for ${data.name} matched existing record ${existing.email}`, 'warning', `/applicants`);
      recordAudit('Duplicate Application Detected', `Email: ${data.email}`, 'applicant', `Matched applicant ID ${existing.id}`);
      return { success: true, isDuplicate: true, applicantId: existing.id };
    }

    // Normal path: Not duplicate
    const newClassification: AIClassification = data.experienceYears >= 4 ? 'Strong Match' : (data.experienceYears >= 2 ? 'Potential Match' : 'Needs Review');
    const confidence = data.experienceYears >= 4 ? 94 : (data.experienceYears >= 2 ? 82 : 68);

    newSubmission.logs.push(
      { timestamp: '00:00.7', stage: 'Applicant Record Creation', status: 'success', message: `Created PostgreSQL applicant record ${newSubmission.applicantId}` },
      { timestamp: '00:01.3', stage: 'AI Classification', status: 'success', message: `Local Ollama Qwen3 8B classified as ${newClassification} (${confidence}% confidence)` },
      {
        timestamp: '00:01.6',
        stage: 'Acknowledgment Generation',
        status: globalAutomationPaused ? 'warning' : 'success',
        message: globalAutomationPaused 
          ? 'Automations globally paused: Acknowledgment held in pending queue'
          : 'Automated receipt acknowledgment dispatched via email'
      }
    );

    setApplications(prev => [newSubmission, ...prev]);

    // Create applicant
    const createdApp = addApplicant({
      name: data.name,
      email: data.email,
      phone: data.phone,
      position: data.position,
      experienceYears: data.experienceYears,
      source: 'Website',
      classification: newClassification,
      aiAssessment: {
        classification: newClassification,
        confidence,
        relevantSkills: [data.position, 'Problem Solving', 'Team Collaboration'],
        extractedExperienceYears: data.experienceYears,
        extractedRoleHistory: [`${data.position} (${data.experienceYears} years)`],
        missingInformation: [],
        summary: `Applicant submitted via WordPress careers form. Stated experience: ${data.experienceYears} years. Classified as ${newClassification} by local Ollama.`,
        generatedDate: new Date().toISOString(),
        modelUsed: 'Qwen3 8B (Local Ollama)'
      }
    });

    // Create conversation
    const newConv: Conversation = {
      id: `conv-${Date.now()}`,
      applicantId: createdApp.id,
      applicantName: createdApp.name,
      applicantEmail: createdApp.email,
      applicantPosition: createdApp.position,
      unreadCount: 0,
      lastMessageTime: timestampStr,
      lastMessagePreview: globalAutomationPaused 
        ? 'Application received (Acknowledgment pending global automation resume)'
        : 'Thank you for submitting your application. We have received your materials...',
      channel: 'email',
      mode: 'ai_managed',
      isOptedOut: false,
      messages: [
        {
          id: `msg-${Date.now()}-1`,
          conversationId: `conv-${Date.now()}`,
          sender: 'applicant',
          senderName: createdApp.name,
          content: data.coverMessage || `Hello, I have submitted my application for the ${data.position} position. Looking forward to your response!`,
          timestamp: timestampStr,
          channel: 'web_form'
        }
      ]
    };

    if (!globalAutomationPaused) {
      newConv.messages.push({
        id: `msg-${Date.now()}-2`,
        conversationId: newConv.id,
        sender: 'ai',
        senderName: 'Recruitment AI Assistant',
        content: `Dear ${createdApp.name}, thank you for applying for the ${createdApp.position} role at our company. Your submission has been securely ingested by our self-hosted recruitment platform. Our recruitment team will review your qualifications and provide an update within 3 to 5 business days.`,
        timestamp: timestampStr,
        channel: 'email',
        isAIGenerated: true,
        aiApprovedByAdmin: true,
        modelIdentifier: 'Qwen3 8B (Local Ollama)',
        status: 'delivered'
      });
    }

    setConversations(prev => [newConv, ...prev]);

    // Update execution logs
    const newExecLog: AutomationExecutionLog = {
      id: `log-${Date.now()}`,
      workflowId: 'wf-001',
      workflowName: 'Application Acknowledgment',
      applicantId: createdApp.id,
      applicantName: createdApp.name,
      trigger: 'WordPress Webhook Intake',
      action: globalAutomationPaused ? 'Classified & Acknowledgment Queued (Paused)' : 'Classified & Dispatched Acknowledgment',
      executionTime: timestampStr,
      result: globalAutomationPaused ? 'Paused by Administrator' : 'Completed (Ollama 1.1s)',
      status: globalAutomationPaused ? 'paused' : 'success'
    };
    setExecutionLogs(prev => [newExecLog, ...prev]);

    addNotification(
      'New WordPress Application Processed',
      `${data.name} applied for ${data.position} • Classified as ${newClassification}`,
      'success',
      `/applicants`
    );

    return { success: true, isDuplicate: false, applicantId: createdApp.id };
  };

  const sendMessage = (conversationId: string, content: string, sender: 'admin' | 'applicant' | 'ai', isNote = false): boolean => {
    const targetConv = conversations.find(c => c.id === conversationId);
    if (!targetConv) return false;

    // Check opt-out enforcement!
    if (sender !== 'applicant' && targetConv.isOptedOut && !isNote) {
      addNotification('Communication Blocked', 'Cannot send outgoing message: applicant has opted out of communications.', 'error');
      return false;
    }

    const timestamp = new Date().toISOString().substring(11, 16);
    const newMsg = {
      id: `msg-${Date.now()}`,
      conversationId,
      sender,
      senderName: sender === 'admin' ? 'Administrator' : (sender === 'ai' ? 'Recruitment AI' : targetConv.applicantName),
      content,
      timestamp: `Today at ${timestamp}`,
      channel: targetConv.channel,
      isInternalNote: isNote,
      status: 'delivered' as const
    };

    setConversations(prev => prev.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          lastMessageTime: `Today at ${timestamp}`,
          lastMessagePreview: isNote ? `[Internal Note] ${content.substring(0, 40)}` : content.substring(0, 60),
          messages: [...conv.messages, newMsg]
        };
      }
      return conv;
    }));

    if (isNote) {
      recordAudit('Internal Conversation Note Added', `Conversation ${conversationId}`, 'applicant', `Note: "${content.substring(0, 30)}..."`);
    } else {
      recordAudit('Message Dispatched', `Conversation ${conversationId}`, 'automation', `Sender: ${sender}, Length: ${content.length} chars`);
    }

    return true;
  };

  const generateAiResponse = async (conversationId: string, promptOverride?: string): Promise<string> => {
    const conv = conversations.find(c => c.id === conversationId);
    if (!conv) return '';

    // Check if Ollama is offline
    if (servicesHealth.find(s => s.id === 'srv-005')?.status === 'Offline') {
      addNotification('AI Generation Failed', 'Ollama inference service is currently offline. Recovery required.', 'error');
      return 'Error: Local Ollama service is unavailable. Please check system health or restore service.';
    }

    // Simulate inference delay
    await new Promise(r => setTimeout(r, 900));

    let generatedText = '';
    const lastApplicantMsg = [...conv.messages].reverse().find(m => m.sender === 'applicant')?.content || '';

    if (lastApplicantMsg.toLowerCase().includes('interview') || lastApplicantMsg.toLowerCase().includes('update')) {
      generatedText = `Hello ${conv.applicantName}, thank you for following up on your application for the ${conv.applicantPosition} role. Our hiring team has reviewed your background and is currently organizing interview schedules for next week. We will email you with available calendar slots shortly.`;
    } else if (lastApplicantMsg.toLowerCase().includes('confirm') || lastApplicantMsg.toLowerCase().includes('received')) {
      generatedText = `Dear ${conv.applicantName}, we confirm that your application for ${conv.applicantPosition} is successfully recorded in our self-hosted recruitment system. No further action is required from you at this time.`;
    } else if (lastApplicantMsg.toLowerCase().includes('shift') || lastApplicantMsg.toLowerCase().includes('hours')) {
      generatedText = `Hello ${conv.applicantName}, regarding working hours: our core collaboration window is 10:00 AM to 3:00 PM EST, with flexible scheduling available across standard daytime shifts. We can discuss specific arrangements during the introductory call.`;
    } else {
      generatedText = `Hello ${conv.applicantName}, thank you for contacting us regarding the ${conv.applicantPosition} position. We have logged your inquiry and our recruitment team will get back to you with detailed information within 24 hours.`;
    }

    if (promptOverride) {
      generatedText = `${promptOverride}`;
    }

    const timestamp = new Date().toISOString().substring(11, 16);
    const draftMsg = {
      id: `ai-draft-${Date.now()}`,
      conversationId,
      sender: 'ai' as const,
      senderName: 'Recruitment AI (Draft)',
      content: generatedText,
      timestamp: `Today at ${timestamp}`,
      channel: conv.channel,
      isAIGenerated: true,
      aiApprovedByAdmin: false,
      modelIdentifier: 'Qwen3 8B (Local Ollama)',
      status: 'pending_approval' as const
    };

    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          messages: [...c.messages, draftMsg]
        };
      }
      return c;
    }));

    recordAudit('AI Response Draft Generated', `Conversation ${conversationId}`, 'ai', `Generated draft using Qwen3 8B (${generatedText.length} chars)`);
    addNotification('AI Draft Response Generated', 'Draft prepared by local Qwen3 8B awaiting administrator approval', 'info');

    return generatedText;
  };

  const approveAiResponse = (conversationId: string, messageId: string) => {
    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          messages: c.messages.map(m => {
            if (m.id === messageId) {
              return {
                ...m,
                aiApprovedByAdmin: true,
                status: 'delivered' as const,
                senderName: 'Recruitment AI (Approved)'
              };
            }
            return m;
          })
        };
      }
      return c;
    }));
    recordAudit('AI Response Approved & Sent', `Message ${messageId}`, 'ai', 'Administrator approved and dispatched response');
    addNotification('AI Response Approved', 'Response dispatched to applicant', 'success');
  };

  const rejectAiResponse = (conversationId: string, messageId: string) => {
    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          messages: c.messages.filter(m => m.id !== messageId)
        };
      }
      return c;
    }));
    recordAudit('AI Response Rejected', `Message ${messageId}`, 'ai', 'Administrator discarded draft response');
    addNotification('AI Draft Discarded', 'Response draft removed', 'info');
  };

  const toggleHumanTakeover = (conversationId: string) => {
    let nowHuman = false;
    let applicantName = '';
    setConversations(prev => prev.map(c => {
      if (c.id === conversationId) {
        nowHuman = c.mode === 'ai_managed';
        applicantName = c.applicantName;
        return {
          ...c,
          mode: nowHuman ? 'human_managed' : 'ai_managed'
        };
      }
      return c;
    }));

    recordAudit('Human Takeover Toggled', `Conversation ${conversationId}`, 'automation', `Mode switched to: ${nowHuman ? 'HUMAN_MANAGED' : 'AI_MANAGED'}`);
    addNotification(
      nowHuman ? 'Human Takeover Activated' : 'Returned to AI-Assisted Mode',
      nowHuman ? `AI automation paused for ${applicantName}. Manual control active.` : `AI assistance re-enabled for ${applicantName}.`,
      nowHuman ? 'warning' : 'info'
    );
  };

  const toggleWorkflow = (id: string) => {
    let active = false;
    let name = '';
    setWorkflows(prev => prev.map(w => {
      if (w.id === id) {
        active = !w.active;
        name = w.name;
        return { ...w, active };
      }
      return w;
    }));
    recordAudit('Workflow Toggled', `Workflow ${id}`, 'automation', `${name} state set to ${active ? 'Active' : 'Paused'}`);
    addNotification('Workflow Updated', `${name} is now ${active ? 'Active' : 'Paused'}`, active ? 'success' : 'warning');
  };

  const updateWorkflow = (id: string, updates: Partial<Workflow>) => {
    setWorkflows(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w));
    recordAudit('Workflow Configuration Modified', `Workflow ${id}`, 'automation', `Updated fields: ${Object.keys(updates).join(', ')}`);
    addNotification('Workflow Saved', 'Workflow settings saved successfully', 'success');
  };

  const toggleGlobalAutomation = () => {
    const willPause = !globalAutomationPaused;
    setGlobalAutomationPaused(willPause);
    recordAudit(
      willPause ? 'Global Automations Paused' : 'Global Automations Resumed',
      'System-Wide Automation Engine',
      'automation',
      willPause ? 'Administrator suspended all background automated triggers and acknowledgments.' : 'Administrator resumed automated workflows.'
    );
    addNotification(
      willPause ? 'ALL AUTOMATIONS PAUSED' : 'Automations Resumed',
      willPause ? 'Outgoing automated emails and triggers are blocked until resumed.' : 'Automated processing restored.',
      willPause ? 'warning' : 'success'
    );
  };

  const updateAiConfig = (updates: Partial<AIConfiguration>) => {
    setAiConfig(prev => ({ ...prev, ...updates }));
    recordAudit('AI Configuration Modified', 'Ollama Settings', 'ai', `Updated AI params: ${Object.keys(updates).join(', ')}`);
    addNotification('AI Settings Saved', 'Local model parameters updated', 'success');
  };

  const addKnowledgeDocument = (doc: Omit<KnowledgeDocument, 'id' | 'lastUpdated'>) => {
    const newDoc: KnowledgeDocument = {
      ...doc,
      id: `kb-${Date.now()}`,
      lastUpdated: new Date().toISOString().substring(0, 10)
    };
    setKnowledgeDocuments(prev => [newDoc, ...prev]);
    recordAudit('Knowledge Base Entry Added', `Doc: ${newDoc.title}`, 'compliance', `Category: ${newDoc.category}`);
    addNotification('Knowledge Base Updated', `Added "${newDoc.title}"`, 'success');
  };

  const updateKnowledgeDocument = (id: string, updates: Partial<KnowledgeDocument>) => {
    setKnowledgeDocuments(prev => prev.map(doc => {
      if (doc.id === id) {
        return {
          ...doc,
          ...updates,
          lastUpdated: new Date().toISOString().substring(0, 10)
        };
      }
      return doc;
    }));
    recordAudit('Knowledge Base Entry Modified', `Doc ID: ${id}`, 'compliance', `Updated document ${id}`);
    addNotification('Knowledge Base Updated', 'Document changes saved', 'success');
  };

  const deleteKnowledgeDocument = (id: string) => {
    setKnowledgeDocuments(prev => prev.filter(d => d.id !== id));
    recordAudit('Knowledge Base Entry Deleted', `Doc ID: ${id}`, 'compliance', `Removed document ${id}`);
    addNotification('Knowledge Base Updated', 'Document deleted', 'info');
  };

  const toggleKnowledgeDocumentActive = (id: string) => {
    setKnowledgeDocuments(prev => prev.map(doc => {
      if (doc.id === id) {
        const active = !doc.active;
        return { ...doc, active };
      }
      return doc;
    }));
  };

  // Simulate local AI outage and recovery
  const simulateAiOutage = () => {
    setServicesHealth(prev => prev.map(s => {
      if (s.id === 'srv-005') {
        return {
          ...s,
          status: 'Offline',
          details: 'SIMULATED OUTAGE: Ollama daemon stopped. Port 11434 unreachable. Application intake preserved in PostgreSQL queue.'
        };
      }
      return s;
    }));

    recordAudit('Service Outage Simulated', 'Ollama Inference Engine', 'security', 'Simulated offline failure of local Ollama service.');
    addNotification(
      'ALERT: Local AI Service Offline',
      'Ollama is currently unreachable. Webhook intake remains online; AI jobs queued.',
      'error',
      '/health'
    );
  };

  const restoreAiService = () => {
    setServicesHealth(prev => prev.map(s => {
      if (s.id === 'srv-005') {
        return {
          ...s,
          status: 'Operational',
          details: 'Model: qwen3:8b-instruct-q4_K_M. Serving locally on 127.0.0.1:11434. Processed 3 queued backlog jobs.'
        };
      }
      return s;
    }));

    recordAudit('Service Restored', 'Ollama Inference Engine', 'security', 'Ollama recovered. Processed backlog queue successfully.');
    addNotification('AI Service Restored', 'Ollama online. Pending processing jobs drained.', 'success', '/health');
  };

  const addAdminAccount = (admin: Omit<AdminAccount, 'id' | 'lastLogin'>) => {
    const newAdmin: AdminAccount = {
      ...admin,
      id: `adm-${Date.now()}`,
      lastLogin: 'Never'
    };
    setAdminAccounts(prev => [...prev, newAdmin]);
    recordAudit('Admin Account Created', admin.email, 'security', `Role: ${admin.role}`);
    addNotification('Admin Account Added', `Created account for ${admin.name}`, 'success');
  };

  const updateAdminRole = (id: string, role: AdminAccount['role']) => {
    setAdminAccounts(prev => prev.map(a => a.id === id ? { ...a, role } : a));
    recordAudit('Admin Role Modified', `Admin ID ${id}`, 'security', `Updated role to ${role}`);
    addNotification('Role Updated', `Admin role changed to ${role}`, 'info');
  };

  const toggleAdminStatus = (id: string) => {
    setAdminAccounts(prev => prev.map(a => {
      if (a.id === id) {
        const status = a.status === 'Active' ? 'Inactive' : 'Active';
        return { ...a, status };
      }
      return a;
    }));
  };

  // Interactive Scenario Runner
  const startScenario = async (scenarioId: string) => {
    const scenario = demoScenarios.find(s => s.id === scenarioId);
    if (!scenario) return;

    setActiveScenario(scenario);
    setScenarioRunning(true);
    setScenarioStep(0);

    addNotification(`Starting Scenario`, scenario.title, 'info');

    // Run scenario-specific logic
    if (scenarioId === 'scenario-1') {
      // Scenario 1: New WordPress application
      setScenarioStep(1);
      await new Promise(r => setTimeout(r, 600));
      setScenarioStep(2);
      await simulateIncomingApplication({
        name: 'Julian Thorne',
        email: 'julian.thorne@example.com',
        phone: '+1 (555) 882-9102',
        position: 'Software Engineer',
        experienceYears: 6,
        coverMessage: 'I have 6 years experience with Python microservices, FastAPI, and containerized deployment. Looking forward to connecting!'
      });
      setScenarioStep(3);
      await new Promise(r => setTimeout(r, 600));
      setScenarioStep(4);
    } else if (scenarioId === 'scenario-2') {
      // Scenario 2: Incoming email and AI response suggestion
      setScenarioStep(1);
      await new Promise(r => setTimeout(r, 500));
      setScenarioStep(2);
      const conv = conversations.find(c => c.id === 'conv-002');
      if (conv) {
        await generateAiResponse(conv.id);
      }
      setScenarioStep(3);
      await new Promise(r => setTimeout(r, 500));
      setScenarioStep(4);
    } else if (scenarioId === 'scenario-3') {
      // Scenario 3: Human Takeover
      setScenarioStep(1);
      await new Promise(r => setTimeout(r, 500));
      setScenarioStep(2);
      toggleHumanTakeover('conv-001');
      setScenarioStep(3);
      sendMessage('conv-001', 'Hello Sarah, I am stepping in directly to confirm we have received your portfolio link.', 'admin');
      setScenarioStep(4);
    } else if (scenarioId === 'scenario-4') {
      // Scenario 4: Opt-Out
      setScenarioStep(1);
      await new Promise(r => setTimeout(r, 500));
      setScenarioStep(2);
      toggleCommunicationOptOut('app-001', 'Applicant requested communication stop via chat');
      setScenarioStep(3);
      await new Promise(r => setTimeout(r, 500));
      setScenarioStep(4);
    } else if (scenarioId === 'scenario-5') {
      // Scenario 5: Local AI outage and recovery
      setScenarioStep(1);
      simulateAiOutage();
      await new Promise(r => setTimeout(r, 800));
      setScenarioStep(2);
      await simulateIncomingApplication({
        name: 'Kira Sterling',
        email: 'kira.sterling@example.org',
        phone: '+1 (555) 777-1234',
        position: 'Data Analyst',
        experienceYears: 4,
        coverMessage: 'Application intake test during simulated Ollama outage.'
      });
      setScenarioStep(3);
      await new Promise(r => setTimeout(r, 1000));
      restoreAiService();
      setScenarioStep(4);
    } else if (scenarioId === 'scenario-6') {
      // Scenario 6: Open WebUI
      setScenarioStep(1);
      await new Promise(r => setTimeout(r, 400));
      setScenarioStep(2);
      await new Promise(r => setTimeout(r, 400));
      setScenarioStep(3);
      await new Promise(r => setTimeout(r, 400));
      setScenarioStep(4);
    }

    setScenarioRunning(false);
  };

  const cancelScenario = () => {
    setActiveScenario(null);
    setScenarioRunning(false);
    setScenarioStep(0);
  };

  const resetToDefaults = () => {
    localStorage.clear();
    setApplicants(initialApplicants);
    setApplications(initialApplications);
    setConversations(initialConversations);
    setWorkflows(initialWorkflows);
    setExecutionLogs(initialExecutionLogs);
    setKnowledgeDocuments(initialKnowledgeDocuments);
    setServicesHealth(initialServicesHealth);
    setAuditLogs(initialAuditLogs);
    setAdminAccounts(initialAdminAccounts);
    setAiConfig(initialAIConfig);
    setGlobalAutomationPaused(false);
    setActiveScenario(null);
    addNotification('Demo Reset Complete', 'Restored pristine seeded demonstration state.', 'info');
  };

  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        applicants,
        applications,
        conversations,
        workflows,
        executionLogs,
        knowledgeDocuments,
        servicesHealth,
        auditLogs,
        adminAccounts,
        aiConfig,
        globalAutomationPaused,
        notifications,
        unreadNotificationCount,
        activeScenario,
        scenarioRunning,
        scenarioStep,
        addApplicant,
        updateApplicant,
        updateApplicantStatus,
        addInternalNote,
        deleteInternalNote,
        toggleApplicantAutomation,
        toggleCommunicationOptOut,
        simulateIncomingApplication,
        sendMessage,
        generateAiResponse,
        approveAiResponse,
        rejectAiResponse,
        toggleHumanTakeover,
        toggleWorkflow,
        updateWorkflow,
        toggleGlobalAutomation,
        updateAiConfig,
        addKnowledgeDocument,
        updateKnowledgeDocument,
        deleteKnowledgeDocument,
        toggleKnowledgeDocumentActive,
        simulateAiOutage,
        restoreAiService,
        addAdminAccount,
        updateAdminRole,
        toggleAdminStatus,
        addNotification,
        markNotificationAsRead,
        clearAllNotifications,
        startScenario,
        cancelScenario,
        resetToDefaults
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
