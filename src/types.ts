export type ApplicantStatus = 
  | 'New'
  | 'Under Review'
  | 'Shortlisted'
  | 'Awaiting Information'
  | 'Interview Stage'
  | 'Rejected'
  | 'Hired';

export type AIClassification = 
  | 'Strong Match'
  | 'Potential Match'
  | 'Needs Review'
  | 'Insufficient Information';

export type ApplicationSource = 'Website' | 'Email' | 'Referral' | 'Other';

export interface InternalNote {
  id: string;
  author: string;
  avatar?: string;
  date: string;
  text: string;
}

export interface ApplicationDocument {
  id: string;
  title: string;
  type: 'resume' | 'cover_letter' | 'portfolio' | 'certification';
  fileName: string;
  fileSize: string;
  uploadDate: string;
  contentPreview: string;
}

export interface AIAssessment {
  classification: AIClassification;
  confidence: number; // e.g. 94%
  relevantSkills: string[];
  extractedExperienceYears: number;
  extractedRoleHistory: string[];
  missingInformation: string[];
  summary: string;
  generatedDate: string;
  modelUsed: string;
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  position: string;
  experienceYears: number;
  source: ApplicationSource;
  applicationDate: string;
  status: ApplicantStatus;
  classification: AIClassification;
  communicationOptOut: boolean;
  automationPaused: boolean;
  humanTakeover: boolean;
  reviewedByAdmin: boolean;
  avatar?: string;
  aiAssessment: AIAssessment;
  documents: ApplicationDocument[];
  notes: InternalNote[];
  timeline: {
    id: string;
    event: string;
    timestamp: string;
    type: 'system' | 'ai' | 'human' | 'email';
    detail: string;
  }[];
}

export interface ApplicationSubmission {
  id: string;
  applicantId: string;
  applicantName: string;
  email: string;
  phone: string;
  position: string;
  experienceYears: number;
  coverMessage: string;
  receivedAt: string;
  source: ApplicationSource;
  stage: 'received' | 'validated' | 'duplicate_check' | 'record_created' | 'ai_classified' | 'acknowledged' | 'completed' | 'duplicate_flagged' | 'failed';
  duplicateOf?: string;
  classification?: AIClassification;
  acknowledgmentSent: boolean;
  logs: {
    timestamp: string;
    stage: string;
    status: 'success' | 'warning' | 'error' | 'info';
    message: string;
  }[];
}

export interface Message {
  id: string;
  conversationId: string;
  sender: 'applicant' | 'ai' | 'admin';
  senderName: string;
  content: string;
  timestamp: string;
  channel: 'email' | 'web_form' | 'sms';
  isAIGenerated?: boolean;
  aiApprovedByAdmin?: boolean;
  modelIdentifier?: string;
  isInternalNote?: boolean;
  status?: 'sent' | 'delivered' | 'pending_approval' | 'draft';
}

export interface Conversation {
  id: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  applicantPosition: string;
  unreadCount: number;
  lastMessageTime: string;
  lastMessagePreview: string;
  channel: 'email' | 'web_form';
  mode: 'ai_managed' | 'human_managed';
  isOptedOut: boolean;
  messages: Message[];
}

export interface WorkflowAction {
  id: string;
  type: 'validate' | 'create_record' | 'classify_ai' | 'generate_acknowledgment' | 'send_email' | 'wait_delay' | 'notify_admin' | 'suppress_automation';
  label: string;
  description: string;
  config: Record<string, any>;
}

export interface WorkflowCondition {
  id: string;
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'is_true' | 'is_false' | 'greater_than';
  value: string;
}

export interface Workflow {
  id: string;
  name: string;
  code: string;
  description: string;
  trigger: string;
  active: boolean;
  executionCount: number;
  lastExecuted: string;
  conditions: WorkflowCondition[];
  actions: WorkflowAction[];
  delayMinutes?: number;
}

export interface AutomationExecutionLog {
  id: string;
  workflowId: string;
  workflowName: string;
  applicantId?: string;
  applicantName?: string;
  trigger: string;
  action: string;
  executionTime: string;
  result: string;
  status: 'success' | 'pending' | 'paused' | 'failed';
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: 
    | 'Company Information'
    | 'Recruitment Policies'
    | 'Job Descriptions'
    | 'Application Guidelines'
    | 'Interview Process'
    | 'Frequently Asked Questions'
    | 'Communication Templates';
  lastUpdated: string;
  active: boolean;
  visibility: 'Public AI' | 'Internal Only';
  content: string;
  summary: string;
  tokenCount: number;
}

export interface ServiceHealth {
  id: string;
  name: string;
  type: 'host' | 'container' | 'service' | 'integration';
  status: 'Operational' | 'Degraded' | 'Offline' | 'Recovering';
  uptime: string;
  lastHealthCheck: string;
  description: string;
  metrics: {
    cpuPercent?: number;
    memoryMb?: number;
    responseTimeMs?: number;
    queueLength?: number;
  };
  details: string;
}

export interface AuditLogEvent {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  category: 'auth' | 'applicant' | 'ai' | 'automation' | 'integration' | 'security' | 'compliance';
  details: string;
  ipAddress?: string;
}

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  role: 'Super Administrator' | 'Administrator' | 'Recruitment Manager' | 'Read Only';
  status: 'Active' | 'Inactive';
  lastLogin: string;
  avatar?: string;
}

export interface AIConfiguration {
  provider: 'Ollama';
  model: 'Qwen3 8B';
  endpoint: string;
  temperature: number;
  maxTokens: number;
  contextLength: number;
  responseTimeoutSec: number;
  defaultTone: 'Professional & Welcoming' | 'Direct & Objective' | 'Empathetic & Encouraging';
  classificationBehavior: 'Strict Criteria' | 'Balanced Match' | 'Inclusive Potential';
  uncertaintyThreshold: number; // e.g. 0.7
  requireHumanApprovalForReplies: boolean;
  autoSendAcknowledgment: boolean;
  simulateOutage: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  link?: string;
}

export interface DemoScenario {
  id: string;
  title: string;
  badge: string;
  description: string;
  objective: string;
  steps: string[];
}
