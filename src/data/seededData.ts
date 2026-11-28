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
  DemoScenario
} from '../types';

export const initialApplicants: Applicant[] = [
  {
    id: 'app-001',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
    phone: '+1 (555) 234-8901',
    location: 'Austin, TX',
    position: 'Marketing Coordinator',
    experienceYears: 3,
    source: 'Website',
    applicationDate: '2026-11-26T14:32:00Z',
    status: 'Under Review',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'SM',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 94,
      relevantSkills: ['Digital Marketing', 'Campaign Coordination', 'HubSpot', 'Google Analytics', 'Content Strategy'],
      extractedExperienceYears: 3,
      extractedRoleHistory: [
        'Marketing Associate at CloudPoint Systems (2 years)',
        'Content Specialist at Apex Media (1 year)'
      ],
      missingInformation: ['Portfolio link requires verification'],
      summary: 'Sarah demonstrates strong operational alignment with the Marketing Coordinator position. Her background includes multi-channel campaign management and CRM orchestration. Recommended for recruiter screening.',
      generatedDate: '2026-11-26T14:33:12Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-001-1',
        title: 'Resume - Sarah Mitchell.pdf',
        type: 'resume',
        fileName: 'Sarah_Mitchell_Resume_2026.pdf',
        fileSize: '248 KB',
        uploadDate: '2026-11-26',
        contentPreview: 'Sarah Mitchell | Austin, TX | Experienced Marketing Coordinator with proven record in increasing multi-channel campaign ROI by 38% at CloudPoint Systems...'
      },
      {
        id: 'doc-001-2',
        title: 'Cover Letter.pdf',
        type: 'cover_letter',
        fileName: 'Cover_Letter_Marketing_Coordinator.pdf',
        fileSize: '112 KB',
        uploadDate: '2026-11-26',
        contentPreview: 'Dear Hiring Committee, I am writing to express my enthusiasm for the Marketing Coordinator role. Having led organic acquisition and lead nurturing initiatives...'
      }
    ],
    notes: [
      {
        id: 'note-001',
        author: 'Administrator',
        date: '2026-11-26T16:15:00Z',
        text: 'Initial resume screening completed. Impressed by campaign metrics at CloudPoint. Will schedule screening once hiring manager confirms availability.'
      }
    ],
    timeline: [
      { id: 't-1', event: 'Application Received', timestamp: '2026-11-26 14:32', type: 'system', detail: 'Received via WordPress recruitment webhook' },
      { id: 't-2', event: 'Duplicate Check', timestamp: '2026-11-26 14:32', type: 'system', detail: 'Email sarah.mitchell@example.com verified unique (0 existing matches)' },
      { id: 't-3', event: 'AI Classification Completed', timestamp: '2026-11-26 14:33', type: 'ai', detail: 'Local Qwen3 8B classified as Strong Match (94% confidence)' },
      { id: 't-4', event: 'Automated Acknowledgment Sent', timestamp: '2026-11-26 14:33', type: 'email', detail: 'Sent standard receipt confirmation to applicant' },
      { id: 't-5', event: 'Admin Reviewed', timestamp: '2026-11-26 16:15', type: 'human', detail: 'Status set to Under Review' }
    ]
  },
  {
    id: 'app-002',
    name: 'David Chen',
    email: 'david.chen.dev@example.com',
    phone: '+1 (555) 492-1044',
    location: 'Seattle, WA',
    position: 'Senior Software Engineer',
    experienceYears: 7,
    source: 'Referral',
    applicationDate: '2026-11-24T09:12:00Z',
    status: 'Interview Stage',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'DC',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 97,
      relevantSkills: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'Distributed Systems', 'Kubernetes'],
      extractedExperienceYears: 7,
      extractedRoleHistory: [
        'Staff Engineer at Helix Cloud (3 years)',
        'Senior Backend Developer at Apex Financial (4 years)'
      ],
      missingInformation: [],
      summary: 'Exceptional backend architectural background with comprehensive FastAPI and PostgreSQL production experience. Directly matches core backend stack requirements.',
      generatedDate: '2026-11-24T09:13:45Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-002-1',
        title: 'David_Chen_CV.pdf',
        type: 'resume',
        fileName: 'David_Chen_CV.pdf',
        fileSize: '315 KB',
        uploadDate: '2026-11-24',
        contentPreview: 'David Chen | Seattle, WA | 7+ years architecting resilient microservices in Python, Go, and PostgreSQL...'
      }
    ],
    notes: [
      {
        id: 'note-002',
        author: 'Administrator',
        date: '2026-11-25T11:00:00Z',
        text: 'Technical interview scheduled with lead architect for Tuesday.'
      }
    ],
    timeline: [
      { id: 't-21', event: 'Application Received', timestamp: '2026-11-24 09:12', type: 'system', detail: 'Received via Employee Referral portal' },
      { id: 't-22', event: 'AI Classification', timestamp: '2026-11-24 09:13', type: 'ai', detail: 'Classified as Strong Match (97% confidence)' },
      { id: 't-23', event: 'Acknowledgment Sent', timestamp: '2026-11-24 09:14', type: 'email', detail: 'Confirmed application submission' },
      { id: 't-24', event: 'Interview Stage Moved', timestamp: '2026-11-25 11:00', type: 'human', detail: 'Moved to technical screening' }
    ]
  },
  {
    id: 'app-003',
    name: 'Elena Rostova',
    email: 'elena.rostova@example.com',
    phone: '+1 (555) 781-9923',
    location: 'Denver, CO',
    position: 'Data Analyst',
    experienceYears: 4,
    source: 'Website',
    applicationDate: '2026-11-27T11:05:00Z',
    status: 'Shortlisted',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'ER',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 91,
      relevantSkills: ['SQL', 'Tableau', 'Python', 'Statistical Modeling', 'ETL Pipelines'],
      extractedExperienceYears: 4,
      extractedRoleHistory: [
        'Data Analyst at Horizon Health (2.5 years)',
        'Junior BI Specialist at Metro Analytics (1.5 years)'
      ],
      missingInformation: [],
      summary: 'Candidate shows verified competence in data visualization and complex SQL querying with health sector telemetry data.',
      generatedDate: '2026-11-27T11:06:20Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-003-1',
        title: 'Elena_Rostova_Resume.pdf',
        type: 'resume',
        fileName: 'Elena_Rostova_Resume.pdf',
        fileSize: '198 KB',
        uploadDate: '2026-11-27',
        contentPreview: 'Elena Rostova | Data Analyst | Strong proficiency in SQL, DBT, Tableau and automated reporting dashboards.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-31', event: 'Application Received', timestamp: '2026-11-27 11:05', type: 'system', detail: 'Received via WordPress form' },
      { id: 't-32', event: 'AI Classified', timestamp: '2026-11-27 11:06', type: 'ai', detail: 'Classified Strong Match (91%)' },
      { id: 't-33', event: 'Shortlisted', timestamp: '2026-11-27 15:30', type: 'human', detail: 'Reviewed and shortlisted for phone screen' }
    ]
  },
  {
    id: 'app-004',
    name: 'Marcus Vance',
    email: 'm.vance@example.org',
    phone: '+1 (555) 304-7762',
    location: 'Chicago, IL',
    position: 'Customer Support Representative',
    experienceYears: 5,
    source: 'Email',
    applicationDate: '2026-11-25T16:40:00Z',
    status: 'Under Review',
    classification: 'Potential Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: false,
    avatar: 'MV',
    aiAssessment: {
      classification: 'Potential Match',
      confidence: 82,
      relevantSkills: ['Zendesk', 'Customer Success', 'Escalation Handling', 'SLA Management'],
      extractedExperienceYears: 5,
      extractedRoleHistory: ['Support Specialist at TierOne Tech (3 years)', 'CSR at RetailFlow (2 years)'],
      missingInformation: ['Technical troubleshooting depth unspecified'],
      summary: 'Strong customer-facing communication background. May require clarification on tier-2 technical support expectations.',
      generatedDate: '2026-11-25T16:42:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-004-1',
        title: 'Resume_Marcus_Vance.pdf',
        type: 'resume',
        fileName: 'Resume_Marcus_Vance.pdf',
        fileSize: '175 KB',
        uploadDate: '2026-11-25',
        contentPreview: 'Marcus Vance | Customer Support Lead with 5 years experience maintaining 98.4% CSAT across omni-channel support.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-41', event: 'Application Received', timestamp: '2026-11-25 16:40', type: 'email', detail: 'Inbound email ingestion via jobs@ inbox' },
      { id: 't-42', event: 'AI Classification', timestamp: '2026-11-25 16:42', type: 'ai', detail: 'Classified Potential Match (82%)' }
    ]
  },
  {
    id: 'app-005',
    name: 'Amira Patel',
    email: 'amira.patel@example.com',
    phone: '+1 (555) 612-4098',
    location: 'Boston, MA',
    position: 'Recruitment Specialist',
    experienceYears: 6,
    source: 'Website',
    applicationDate: '2026-11-23T10:15:00Z',
    status: 'Interview Stage',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'AP',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 96,
      relevantSkills: ['Full-Cycle Recruiting', 'Applicant Tracking Systems', 'Technical Sourcing', 'Interview Coordination'],
      extractedExperienceYears: 6,
      extractedRoleHistory: [
        'Senior Talent Partner at Talento Tech (3 years)',
        'Recruiter at Innovate Labs (3 years)'
      ],
      missingInformation: [],
      summary: 'Direct domain specialist with extensive experience managing high-volume tech hiring funnels and automated communication workflows.',
      generatedDate: '2026-11-23T10:16:30Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-005-1',
        title: 'Amira_Patel_CV.pdf',
        type: 'resume',
        fileName: 'Amira_Patel_CV.pdf',
        fileSize: '290 KB',
        uploadDate: '2026-11-23',
        contentPreview: 'Amira Patel | Recruitment Specialist | 6 years building high-performing engineering and product teams...'
      }
    ],
    notes: [
      {
        id: 'note-005',
        author: 'Administrator',
        date: '2026-11-24T14:00:00Z',
        text: 'Strong culture fit. Passed preliminary phone screen. Team interview scheduled.'
      }
    ],
    timeline: [
      { id: 't-51', event: 'Application Received', timestamp: '2026-11-23 10:15', type: 'system', detail: 'WordPress form submission' },
      { id: 't-52', event: 'AI Classification', timestamp: '2026-11-23 10:16', type: 'ai', detail: 'Strong Match (96%)' },
      { id: 't-53', event: 'First Screen Done', timestamp: '2026-11-24 14:00', type: 'human', detail: 'HR screen completed successfully' }
    ]
  },
  {
    id: 'app-006',
    name: 'Jonathan Hayes',
    email: 'j.hayes@example.net',
    phone: '+1 (555) 890-3321',
    location: 'Atlanta, GA',
    position: 'Operations Manager',
    experienceYears: 8,
    source: 'Website',
    applicationDate: '2026-11-22T08:30:00Z',
    status: 'Under Review',
    classification: 'Potential Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'JH',
    aiAssessment: {
      classification: 'Potential Match',
      confidence: 84,
      relevantSkills: ['Supply Chain Logistics', 'Process Optimization', 'Vendor Negotiation', 'Cross-Functional Leadership'],
      extractedExperienceYears: 8,
      extractedRoleHistory: ['Operations Supervisor at Global Logix (4 years)', 'Process Specialist at Delta Works (4 years)'],
      missingInformation: ['SaaS platform operations experience not specified'],
      summary: 'Extensive physical operations and logistical management background. Needs assessment on software operations suitability.',
      generatedDate: '2026-11-22T08:32:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-006-1',
        title: 'Jonathan_Hayes_Resume.pdf',
        type: 'resume',
        fileName: 'Jonathan_Hayes_Resume.pdf',
        fileSize: '320 KB',
        uploadDate: '2026-11-22',
        contentPreview: 'Jonathan Hayes | 8 years operations leadership improving process throughput and reducing operational overhead.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-61', event: 'Application Received', timestamp: '2026-11-22 08:30', type: 'system', detail: 'WordPress form' },
      { id: 't-62', event: 'AI Classification', timestamp: '2026-11-22 08:32', type: 'ai', detail: 'Potential Match (84%)' }
    ]
  },
  {
    id: 'app-007',
    name: 'Claire Dubois',
    email: 'claire.dubois@example.com',
    phone: '+1 (555) 415-9988',
    location: 'San Francisco, CA',
    position: 'Product Designer',
    experienceYears: 4,
    source: 'Referral',
    applicationDate: '2026-11-26T16:00:00Z',
    status: 'Shortlisted',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'CD',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 93,
      relevantSkills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Accessibility (WCAG)'],
      extractedExperienceYears: 4,
      extractedRoleHistory: ['Senior UI/UX Designer at Lattice Studio (2 years)', 'Product Designer at Wavefront (2 years)'],
      missingInformation: [],
      summary: 'Strong design system architect with clean, understated enterprise product portfolio. Excellent match for internal design standards.',
      generatedDate: '2026-11-26T16:02:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-007-1',
        title: 'Claire_Dubois_Portfolio_CV.pdf',
        type: 'resume',
        fileName: 'Claire_Dubois_Portfolio_CV.pdf',
        fileSize: '512 KB',
        uploadDate: '2026-11-26',
        contentPreview: 'Claire Dubois | Product Designer specializing in complex enterprise systems and accessible design systems.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-71', event: 'Application Received', timestamp: '2026-11-26 16:00', type: 'system', detail: 'Referral submission' },
      { id: 't-72', event: 'AI Classification', timestamp: '2026-11-26 16:02', type: 'ai', detail: 'Strong Match (93%)' }
    ]
  },
  {
    id: 'app-008',
    name: 'Liam Gallagher',
    email: 'liam.g@example.co.uk',
    phone: '+44 20 7946 0912',
    location: 'Remote / London',
    position: 'Software Engineer',
    experienceYears: 3,
    source: 'Website',
    applicationDate: '2026-11-27T09:45:00Z',
    status: 'New',
    classification: 'Potential Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: false,
    avatar: 'LG',
    aiAssessment: {
      classification: 'Potential Match',
      confidence: 79,
      relevantSkills: ['TypeScript', 'Node.js', 'React', 'REST APIs', 'PostgreSQL'],
      extractedExperienceYears: 3,
      extractedRoleHistory: ['Fullstack Engineer at NorthStar Digital (3 years)'],
      missingInformation: ['FastAPI or Python backend experience not evident'],
      summary: 'Solid TypeScript/React frontend skills with Node backend experience. Python stack alignment is moderate.',
      generatedDate: '2026-11-27T09:47:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-008-1',
        title: 'Liam_Gallagher_Resume.pdf',
        type: 'resume',
        fileName: 'Liam_Gallagher_Resume.pdf',
        fileSize: '210 KB',
        uploadDate: '2026-11-27',
        contentPreview: 'Liam Gallagher | Fullstack Developer | Node.js, TypeScript, React and modern web applications.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-81', event: 'Application Received', timestamp: '2026-11-27 09:45', type: 'system', detail: 'WordPress form' },
      { id: 't-82', event: 'AI Classification', timestamp: '2026-11-27 09:47', type: 'ai', detail: 'Potential Match (79%)' }
    ]
  },
  {
    id: 'app-009',
    name: 'Sophia Al-Mansoor',
    email: 'sophia.almansoor@example.com',
    phone: '+1 (555) 723-5519',
    location: 'Dallas, TX',
    position: 'Software Engineer',
    experienceYears: 5,
    source: 'Website',
    applicationDate: '2026-11-25T13:20:00Z',
    status: 'Under Review',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'SA',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 95,
      relevantSkills: ['Python', 'Docker', 'PostgreSQL', 'FastAPI', 'Redis', 'CI/CD Pipelines'],
      extractedExperienceYears: 5,
      extractedRoleHistory: ['Backend Engineer at StreamLine (3 years)', 'Software Engineer at BlueChip (2 years)'],
      missingInformation: [],
      summary: 'Very high alignment with self-hosted containerized architecture. Strong credentials in Docker and PostgreSQL.',
      generatedDate: '2026-11-25T13:22:15Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-009-1',
        title: 'Sophia_AlMansoor_Resume.pdf',
        type: 'resume',
        fileName: 'Sophia_AlMansoor_Resume.pdf',
        fileSize: '280 KB',
        uploadDate: '2026-11-25',
        contentPreview: 'Sophia Al-Mansoor | Backend Developer with expertise in container orchestration, microservices and automated testing.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-91', event: 'Application Received', timestamp: '2026-11-25 13:20', type: 'system', detail: 'WordPress form submission' },
      { id: 't-92', event: 'AI Classification', timestamp: '2026-11-25 13:22', type: 'ai', detail: 'Strong Match (95%)' }
    ]
  },
  {
    id: 'app-010',
    name: 'Alexander Wright',
    email: 'a.wright.writing@example.com',
    phone: '+1 (555) 912-3401',
    location: 'Raleigh, NC',
    position: 'Marketing Coordinator',
    experienceYears: 2,
    source: 'Email',
    applicationDate: '2026-11-24T15:10:00Z',
    status: 'Under Review',
    classification: 'Needs Review',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: false,
    avatar: 'AW',
    aiAssessment: {
      classification: 'Needs Review',
      confidence: 65,
      relevantSkills: ['Copywriting', 'Press Releases', 'Social Media Management'],
      extractedExperienceYears: 2,
      extractedRoleHistory: ['Content Associate at Chronicle Media (2 years)'],
      missingInformation: ['Analytics tooling experience unclear', 'Campaign budget oversight not documented'],
      summary: 'Candidate shows strong written communication skills but lacks clear data-driven marketing coordination evidence. Manual review recommended.',
      generatedDate: '2026-11-24T15:12:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-010-1',
        title: 'Alex_Wright_Portfolio.pdf',
        type: 'resume',
        fileName: 'Alex_Wright_Portfolio.pdf',
        fileSize: '165 KB',
        uploadDate: '2026-11-24',
        contentPreview: 'Alexander Wright | Copywriter and Content Creator with focus on brand voice and digital publications.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-101', event: 'Application Received', timestamp: '2026-11-24 15:10', type: 'email', detail: 'Email intake via jobs@' },
      { id: 't-102', event: 'AI Classification', timestamp: '2026-11-24 15:12', type: 'ai', detail: 'Needs Review (65%)' }
    ]
  },
  {
    id: 'app-011',
    name: 'Zoe Zimmerman',
    email: 'zoe.z@example.com',
    phone: '+1 (555) 601-2993',
    location: 'Portland, OR',
    position: 'Recruitment Specialist',
    experienceYears: 3,
    source: 'Website',
    applicationDate: '2026-11-21T10:00:00Z',
    status: 'Awaiting Information',
    classification: 'Potential Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'ZZ',
    aiAssessment: {
      classification: 'Potential Match',
      confidence: 76,
      relevantSkills: ['HR Coordination', 'Onboarding', 'Greenhouse ATS', 'Employee Relations'],
      extractedExperienceYears: 3,
      extractedRoleHistory: ['HR Coordinator at Summit Growth (3 years)'],
      missingInformation: ['Direct technical sourcing metrics missing'],
      summary: 'Solid HR generalist capabilities. Sourcing experience needs verification before progressing.',
      generatedDate: '2026-11-21T10:02:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-011-1',
        title: 'Zoe_Zimmerman_HR.pdf',
        type: 'resume',
        fileName: 'Zoe_Zimmerman_HR.pdf',
        fileSize: '210 KB',
        uploadDate: '2026-11-21',
        contentPreview: 'Zoe Zimmerman | HR Generalist & Recruitment Coordinator with 3 years supporting fast-paced tech startups.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-111', event: 'Application Received', timestamp: '2026-11-21 10:00', type: 'system', detail: 'WordPress form' },
      { id: 't-112', event: 'Information Requested', timestamp: '2026-11-22 11:30', type: 'system', detail: 'Automated follow-up request for sourcing portfolio' }
    ]
  },
  {
    id: 'app-012',
    name: 'Tyler Brooks',
    email: 'tyler.b.code@example.com',
    phone: '+1 (555) 431-8722',
    location: 'Phoenix, AZ',
    position: 'Software Engineer',
    experienceYears: 1,
    source: 'Website',
    applicationDate: '2026-11-27T14:15:00Z',
    status: 'New',
    classification: 'Insufficient Information',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: false,
    avatar: 'TB',
    aiAssessment: {
      classification: 'Insufficient Information',
      confidence: 45,
      relevantSkills: ['HTML', 'CSS', 'JavaScript'],
      extractedExperienceYears: 1,
      extractedRoleHistory: ['Intern at Local Web Co (1 year)'],
      missingInformation: ['No detailed project list', 'Missing repository links', 'Education timeline not stated'],
      summary: 'Application submission contains minimal detail. Insufficient information to classify alignment accurately with Senior or mid-level criteria.',
      generatedDate: '2026-11-27T14:16:30Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-012-1',
        title: 'Tyler_Brooks_1Page.pdf',
        type: 'resume',
        fileName: 'Tyler_Brooks_1Page.pdf',
        fileSize: '95 KB',
        uploadDate: '2026-11-27',
        contentPreview: 'Tyler Brooks | Aspiring Software Developer | Graduate with introductory web programming experience.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-121', event: 'Application Received', timestamp: '2026-11-27 14:15', type: 'system', detail: 'WordPress form' },
      { id: 't-122', event: 'AI Classified', timestamp: '2026-11-27 14:16', type: 'ai', detail: 'Flagged as Insufficient Information' }
    ]
  },
  {
    id: 'app-013',
    name: 'Priya Sharma',
    email: 'priya.sharma.qa@example.com',
    phone: '+1 (555) 744-9021',
    location: 'Minneapolis, MN',
    position: 'Software Engineer',
    experienceYears: 4,
    source: 'Referral',
    applicationDate: '2026-11-23T11:45:00Z',
    status: 'Interview Stage',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'PS',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 92,
      relevantSkills: ['Test Automation', 'Playwright', 'Python Pytest', 'API Testing', 'Postman', 'CI Integration'],
      extractedExperienceYears: 4,
      extractedRoleHistory: ['Senior QA Engineer at FinLogic (2.5 years)', 'QA Tester at AppVantage (1.5 years)'],
      missingInformation: [],
      summary: 'High caliber quality engineering background with deep Python test suite creation experience and regression automation.',
      generatedDate: '2026-11-23T11:47:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-013-1',
        title: 'Priya_Sharma_QA.pdf',
        type: 'resume',
        fileName: 'Priya_Sharma_QA.pdf',
        fileSize: '235 KB',
        uploadDate: '2026-11-23',
        contentPreview: 'Priya Sharma | Senior QA Automation Engineer | Specialized in end-to-end testing frameworks and API validation.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-131', event: 'Application Received', timestamp: '2026-11-23 11:45', type: 'system', detail: 'Referral submission' },
      { id: 't-132', event: 'AI Classified', timestamp: '2026-11-23 11:47', type: 'ai', detail: 'Strong Match (92%)' }
    ]
  },
  {
    id: 'app-014',
    name: 'Lucas Silva',
    email: 'lucas.silva.sec@example.com',
    phone: '+1 (555) 832-1190',
    location: 'Miami, FL',
    position: 'Operations Manager',
    experienceYears: 6,
    source: 'Website',
    applicationDate: '2026-11-25T14:50:00Z',
    status: 'Under Review',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'LS',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 90,
      relevantSkills: ['SOC2 Compliance', 'Infrastructure Hardening', 'IAM', 'Incident Response', 'Network Security'],
      extractedExperienceYears: 6,
      extractedRoleHistory: ['SecOps Lead at VaultGuard (3 years)', 'Security Analyst at NexaCorp (3 years)'],
      missingInformation: [],
      summary: 'Strong security operations background with direct experience in self-hosted privacy standards and zero-trust tunneling.',
      generatedDate: '2026-11-25T14:52:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-014-1',
        title: 'Lucas_Silva_CV.pdf',
        type: 'resume',
        fileName: 'Lucas_Silva_CV.pdf',
        fileSize: '310 KB',
        uploadDate: '2026-11-25',
        contentPreview: 'Lucas Silva | Security Operations Lead | Dedicated to self-hosted enterprise infrastructure security and compliance.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-141', event: 'Application Received', timestamp: '2026-11-25 14:50', type: 'system', detail: 'WordPress form' },
      { id: 't-142', event: 'AI Classified', timestamp: '2026-11-25 14:52', type: 'ai', detail: 'Strong Match (90%)' }
    ]
  },
  {
    id: 'app-015',
    name: 'Hannah Abbott',
    email: 'hannah.abbott@example.com',
    phone: '+1 (555) 519-8234',
    location: 'Charlotte, NC',
    position: 'Customer Support Representative',
    experienceYears: 4,
    source: 'Website',
    applicationDate: '2026-11-22T15:20:00Z',
    status: 'Shortlisted',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'HA',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 89,
      relevantSkills: ['Ticketing Systems', 'Intercom', 'Customer Retention', 'Crisis Communication', 'Technical Documentation'],
      extractedExperienceYears: 4,
      extractedRoleHistory: ['Senior Support Rep at ZenDesk Partner (2 years)', 'Customer Care Specialist at CloudScale (2 years)'],
      missingInformation: [],
      summary: 'Empathetic and highly organized customer specialist with proven retention metrics and self-service knowledge base writing skills.',
      generatedDate: '2026-11-22T15:21:40Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-015-1',
        title: 'Hannah_Abbott_Resume.pdf',
        type: 'resume',
        fileName: 'Hannah_Abbott_Resume.pdf',
        fileSize: '190 KB',
        uploadDate: '2026-11-22',
        contentPreview: 'Hannah Abbott | Customer Support Specialist | Passionate about customer delight and clear asynchronous communication.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-151', event: 'Application Received', timestamp: '2026-11-22 15:20', type: 'system', detail: 'WordPress form' },
      { id: 't-152', event: 'Shortlisted', timestamp: '2026-11-23 09:00', type: 'human', detail: 'Moved to phone interview' }
    ]
  },
  {
    id: 'app-016',
    name: 'Benjamin Foster',
    email: 'ben.foster.data@example.com',
    phone: '+1 (555) 388-7261',
    location: 'Salt Lake City, UT',
    position: 'Data Analyst',
    experienceYears: 7,
    source: 'Website',
    applicationDate: '2026-11-26T10:10:00Z',
    status: 'Interview Stage',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: true,
    avatar: 'BF',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 95,
      relevantSkills: ['PostgreSQL Administration', 'Replication', 'Query Tuning', 'Docker Compose', 'Backup Automation'],
      extractedExperienceYears: 7,
      extractedRoleHistory: ['Principal DBA at Peak Data (4 years)', 'Database Engineer at SaltLake Tech (3 years)'],
      missingInformation: [],
      summary: 'Deep expertise in PostgreSQL performance optimization, index tuning, and enterprise backup strategies.',
      generatedDate: '2026-11-26T10:12:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-016-1',
        title: 'Ben_Foster_DBA.pdf',
        type: 'resume',
        fileName: 'Ben_Foster_DBA.pdf',
        fileSize: '275 KB',
        uploadDate: '2026-11-26',
        contentPreview: 'Benjamin Foster | Database Architect & PostgreSQL Administrator | 7 years scaling relational data engines.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-161', event: 'Application Received', timestamp: '2026-11-26 10:10', type: 'system', detail: 'WordPress form' },
      { id: 't-162', event: 'AI Classified', timestamp: '2026-11-26 10:12', type: 'ai', detail: 'Strong Match (95%)' }
    ]
  },
  {
    id: 'app-017',
    name: 'Maya Lin',
    email: 'maya.lin.ai@example.com',
    phone: '+1 (555) 901-4432',
    location: 'San Jose, CA',
    position: 'Software Engineer',
    experienceYears: 3,
    source: 'Website',
    applicationDate: '2026-11-27T08:15:00Z',
    status: 'New',
    classification: 'Strong Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: false,
    avatar: 'ML',
    aiAssessment: {
      classification: 'Strong Match',
      confidence: 96,
      relevantSkills: ['Ollama Integration', 'Local LLMs', 'Quantization (GGUF)', 'FastAPI', 'RAG Pipelines'],
      extractedExperienceYears: 3,
      extractedRoleHistory: ['AI Engineer at NeuroByte (2 years)', 'Junior ML Developer at DataMesh (1 year)'],
      missingInformation: [],
      summary: 'Direct hands-on experience running Ollama and Qwen open-weights models locally on enterprise hardware with zero cloud egress.',
      generatedDate: '2026-11-27T08:17:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-017-1',
        title: 'Maya_Lin_AI_Engineer.pdf',
        type: 'resume',
        fileName: 'Maya_Lin_AI_Engineer.pdf',
        fileSize: '340 KB',
        uploadDate: '2026-11-27',
        contentPreview: 'Maya Lin | AI Systems Engineer | Specialized in self-hosted open-source language models, Ollama, and private RAG architectures.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-171', event: 'Application Received', timestamp: '2026-11-27 08:15', type: 'system', detail: 'WordPress form submission' },
      { id: 't-172', event: 'AI Classified', timestamp: '2026-11-27 08:17', type: 'ai', detail: 'Classified Strong Match (96%)' }
    ]
  },
  {
    id: 'app-018',
    name: 'Samuel O\'Connor',
    email: 'sam.oconnor@example.com',
    phone: '+1 (555) 672-8812',
    location: 'Philadelphia, PA',
    position: 'Marketing Coordinator',
    experienceYears: 5,
    source: 'Other',
    applicationDate: '2026-11-20T11:00:00Z',
    status: 'Under Review',
    classification: 'Needs Review',
    communicationOptOut: true, // EXPLICIT OPT OUT SCENARIO
    automationPaused: true,
    humanTakeover: true,
    reviewedByAdmin: true,
    avatar: 'SO',
    aiAssessment: {
      classification: 'Needs Review',
      confidence: 68,
      relevantSkills: ['Event Marketing', 'B2B Field Sales', 'Presentations'],
      extractedExperienceYears: 5,
      extractedRoleHistory: ['Field Marketing Rep at Philly Event Co (5 years)'],
      missingInformation: ['Digital marketing software skills not verified'],
      summary: 'Applicant has extensive field sales and in-person event experience. Digital marketing automation experience is limited.',
      generatedDate: '2026-11-20T11:02:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-018-1',
        title: 'Samuel_OConnor_Resume.pdf',
        type: 'resume',
        fileName: 'Samuel_OConnor_Resume.pdf',
        fileSize: '220 KB',
        uploadDate: '2026-11-20',
        contentPreview: 'Samuel O\'Connor | Field Marketing & B2B Brand Representative.'
      }
    ],
    notes: [
      {
        id: 'note-018',
        author: 'Administrator',
        date: '2026-11-27T09:30:00Z',
        text: 'Applicant opted out of automated emails via direct message. Immediate communication suppression enforced.'
      }
    ],
    timeline: [
      { id: 't-181', event: 'Application Received', timestamp: '2026-11-20 11:00', type: 'system', detail: 'Direct career fair submission' },
      { id: 't-182', event: 'Opt-Out Enforced', timestamp: '2026-11-27 09:30', type: 'system', detail: 'Communication permissions revoked by applicant request' }
    ]
  },
  {
    id: 'app-019',
    name: 'Isabella Rossi',
    email: 'isabella.rossi@example.com',
    phone: '+1 (555) 791-0024',
    location: 'Nashville, TN',
    position: 'Customer Support Representative',
    experienceYears: 4,
    source: 'Email',
    applicationDate: '2026-11-26T17:15:00Z',
    status: 'Under Review',
    classification: 'Potential Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: false,
    avatar: 'IR',
    aiAssessment: {
      classification: 'Potential Match',
      confidence: 81,
      relevantSkills: ['Zendesk', 'Email Triage', 'Customer Onboarding', 'Customer Success'],
      extractedExperienceYears: 4,
      extractedRoleHistory: ['Client Success Rep at SoundWave Music (4 years)'],
      missingInformation: ['Technical SaaS troubleshooting documentation pending'],
      summary: 'Solid client communication background in media and entertainment. Adaptable to software service workflows.',
      generatedDate: '2026-11-26T17:17:00Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-019-1',
        title: 'Isabella_Rossi_CV.pdf',
        type: 'resume',
        fileName: 'Isabella_Rossi_CV.pdf',
        fileSize: '185 KB',
        uploadDate: '2026-11-26',
        contentPreview: 'Isabella Rossi | Dedicated Client Advocate with 4 years experience providing swift, friendly support.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-191', event: 'Application Received', timestamp: '2026-11-26 17:15', type: 'email', detail: 'Email inquiry received' },
      { id: 't-192', event: 'AI Classified', timestamp: '2026-11-26 17:17', type: 'ai', detail: 'Potential Match (81%)' }
    ]
  },
  {
    id: 'app-020',
    name: 'Ethan Cole',
    email: 'ethan.cole@example.com',
    phone: '+1 (555) 312-6655',
    location: 'Austin, TX',
    position: 'Software Engineer',
    experienceYears: 2,
    source: 'Website',
    applicationDate: '2026-11-28T04:10:00Z',
    status: 'New',
    classification: 'Potential Match',
    communicationOptOut: false,
    automationPaused: false,
    humanTakeover: false,
    reviewedByAdmin: false,
    avatar: 'EC',
    aiAssessment: {
      classification: 'Potential Match',
      confidence: 78,
      relevantSkills: ['React', 'JavaScript', 'Tailwind CSS', 'Git', 'Vite'],
      extractedExperienceYears: 2,
      extractedRoleHistory: ['Junior Frontend Developer at CodeStudio (2 years)'],
      missingInformation: ['Python / backend familiarity limited'],
      summary: 'Good modern frontend engineering baseline with responsive design focus. Good junior to mid candidate for UI work.',
      generatedDate: '2026-11-28T04:11:30Z',
      modelUsed: 'Qwen3 8B (Local Ollama)'
    },
    documents: [
      {
        id: 'doc-020-1',
        title: 'Ethan_Cole_Frontend.pdf',
        type: 'resume',
        fileName: 'Ethan_Cole_Frontend.pdf',
        fileSize: '215 KB',
        uploadDate: '2026-11-28',
        contentPreview: 'Ethan Cole | Frontend Software Developer | Clean, accessible web apps built with React and Tailwind.'
      }
    ],
    notes: [],
    timeline: [
      { id: 't-201', event: 'Application Received', timestamp: '2026-11-28 04:10', type: 'system', detail: 'WordPress form' },
      { id: 't-202', event: 'AI Classified', timestamp: '2026-11-28 04:11', type: 'ai', detail: 'Potential Match (78%)' },
      { id: 't-203', event: 'Acknowledgment Sent', timestamp: '2026-11-28 04:12', type: 'email', detail: 'Confirmation receipt sent' }
    ]
  }
];

export const initialApplications: ApplicationSubmission[] = [
  {
    id: 'sub-101',
    applicantId: 'app-001',
    applicantName: 'Sarah Mitchell',
    email: 'sarah.mitchell@example.com',
    phone: '+1 (555) 234-8901',
    position: 'Marketing Coordinator',
    experienceYears: 3,
    coverMessage: 'I would love to contribute to your growth initiatives and bring my digital marketing expertise to the team.',
    receivedAt: '2026-11-26 14:32',
    source: 'Website',
    stage: 'completed',
    classification: 'Strong Match',
    acknowledgmentSent: true,
    logs: [
      { timestamp: '14:32:01', stage: 'Input Validation', status: 'success', message: 'All mandatory fields and email format verified' },
      { timestamp: '14:32:04', stage: 'Duplicate Detection', status: 'success', message: '0 matches found in PostgreSQL applicant index' },
      { timestamp: '14:32:08', stage: 'Record Creation', status: 'success', message: 'Created applicant ID app-001' },
      { timestamp: '14:33:12', stage: 'AI Classification', status: 'success', message: 'Local Ollama Qwen3 8B inference classified Strong Match (94%)' },
      { timestamp: '14:33:15', stage: 'Acknowledgment', status: 'success', message: 'Automated acknowledgment email queued and delivered' }
    ]
  },
  {
    id: 'sub-102',
    applicantId: 'app-002',
    applicantName: 'David Chen',
    email: 'david.chen.dev@example.com',
    phone: '+1 (555) 492-1044',
    position: 'Senior Software Engineer',
    experienceYears: 7,
    coverMessage: 'Referred by Mark Davies. Excited about your self-hosted backend architecture and Python stack.',
    receivedAt: '2026-11-24 09:12',
    source: 'Referral',
    stage: 'completed',
    classification: 'Strong Match',
    acknowledgmentSent: true,
    logs: [
      { timestamp: '09:12:02', stage: 'Input Validation', status: 'success', message: 'Payload valid' },
      { timestamp: '09:12:05', stage: 'Duplicate Detection', status: 'success', message: 'Unique applicant confirmed' },
      { timestamp: '09:13:45', stage: 'AI Classification', status: 'success', message: 'Classified Strong Match (97%)' },
      { timestamp: '09:14:00', stage: 'Acknowledgment', status: 'success', message: 'Receipt dispatched' }
    ]
  },
  {
    id: 'sub-103',
    applicantId: 'app-003',
    applicantName: 'Elena Rostova',
    email: 'elena.rostova@example.com',
    phone: '+1 (555) 781-9923',
    position: 'Data Analyst',
    experienceYears: 4,
    coverMessage: 'Attaching my resume with detailed SQL and Tableau portfolio projects for your review.',
    receivedAt: '2026-11-27 11:05',
    source: 'Website',
    stage: 'completed',
    classification: 'Strong Match',
    acknowledgmentSent: true,
    logs: [
      { timestamp: '11:05:01', stage: 'Validation', status: 'success', message: 'Valid submission' },
      { timestamp: '11:06:20', stage: 'AI Classification', status: 'success', message: 'Strong Match (91%)' }
    ]
  },
  {
    id: 'sub-104',
    applicantId: 'app-012',
    applicantName: 'Tyler Brooks',
    email: 'tyler.b.code@example.com',
    phone: '+1 (555) 431-8722',
    position: 'Software Engineer',
    experienceYears: 1,
    coverMessage: 'Recent graduate eager to learn.',
    receivedAt: '2026-11-27 14:15',
    source: 'Website',
    stage: 'completed',
    classification: 'Insufficient Information',
    acknowledgmentSent: true,
    logs: [
      { timestamp: '14:15:02', stage: 'Validation', status: 'info', message: 'Minimal profile details provided' },
      { timestamp: '14:16:30', stage: 'AI Classification', status: 'warning', message: 'Flagged Insufficient Information (45% confidence)' }
    ]
  },
  {
    id: 'sub-105',
    applicantId: 'app-020',
    applicantName: 'Ethan Cole',
    email: 'ethan.cole@example.com',
    phone: '+1 (555) 312-6655',
    position: 'Software Engineer',
    experienceYears: 2,
    coverMessage: 'Looking forward to discussing frontend role opportunities.',
    receivedAt: '2026-11-28 04:10',
    source: 'Website',
    stage: 'completed',
    classification: 'Potential Match',
    acknowledgmentSent: true,
    logs: [
      { timestamp: '04:10:02', stage: 'Validation', status: 'success', message: 'All inputs verified' },
      { timestamp: '04:11:30', stage: 'AI Classification', status: 'success', message: 'Potential Match (78%)' }
    ]
  }
];

export const initialConversations: Conversation[] = [
  {
    id: 'conv-001',
    applicantId: 'app-001',
    applicantName: 'Sarah Mitchell',
    applicantEmail: 'sarah.mitchell@example.com',
    applicantPosition: 'Marketing Coordinator',
    unreadCount: 0,
    lastMessageTime: '2026-11-26 15:40',
    lastMessagePreview: 'Thank you for reaching out. Your application has been successfully received...',
    channel: 'email',
    mode: 'ai_managed',
    isOptedOut: false,
    messages: [
      {
        id: 'm-101',
        conversationId: 'conv-001',
        sender: 'applicant',
        senderName: 'Sarah Mitchell',
        content: 'Thank you for receiving my application. Could you please confirm whether it has been submitted successfully?',
        timestamp: '2026-11-26 15:38',
        channel: 'email'
      },
      {
        id: 'm-102',
        conversationId: 'conv-001',
        sender: 'ai',
        senderName: 'Recruitment AI Assistant',
        content: 'Thank you for reaching out. Your application has been successfully received and is currently being processed. Our recruitment team will review your information and contact you regarding any next steps.',
        timestamp: '2026-11-26 15:40',
        channel: 'email',
        isAIGenerated: true,
        aiApprovedByAdmin: true,
        modelIdentifier: 'Qwen3 8B (Local Ollama)',
        status: 'delivered'
      }
    ]
  },
  {
    id: 'conv-002',
    applicantId: 'app-002',
    applicantName: 'David Chen',
    applicantEmail: 'david.chen.dev@example.com',
    applicantPosition: 'Senior Software Engineer',
    unreadCount: 1,
    lastMessageTime: '2026-11-27 10:15',
    lastMessagePreview: 'I wanted to check whether there is an update regarding the interview process.',
    channel: 'email',
    mode: 'ai_managed',
    isOptedOut: false,
    messages: [
      {
        id: 'm-201',
        conversationId: 'conv-002',
        sender: 'applicant',
        senderName: 'David Chen',
        content: 'I wanted to check whether there is an update regarding the interview process.',
        timestamp: '2026-11-27 10:15',
        channel: 'email'
      },
      {
        id: 'm-202',
        conversationId: 'conv-002',
        sender: 'ai',
        senderName: 'Recruitment AI (Draft)',
        content: 'Hello David, thank you for checking in. Your technical profile has been shortlisted by our engineering lead, and our recruitment team is finalizing interview slots for the upcoming week. You will receive a calendar invitation shortly.',
        timestamp: '2026-11-27 10:16',
        channel: 'email',
        isAIGenerated: true,
        aiApprovedByAdmin: false,
        modelIdentifier: 'Qwen3 8B (Local Ollama)',
        status: 'pending_approval'
      }
    ]
  },
  {
    id: 'conv-003',
    applicantId: 'app-006',
    applicantName: 'Jonathan Hayes',
    applicantEmail: 'j.hayes@example.net',
    applicantPosition: 'Operations Manager',
    unreadCount: 0,
    lastMessageTime: '2026-11-25 14:20',
    lastMessagePreview: 'I previously applied last year for the Logistics lead role and wanted to confirm...',
    channel: 'web_form',
    mode: 'ai_managed',
    isOptedOut: false,
    messages: [
      {
        id: 'm-301',
        conversationId: 'conv-003',
        sender: 'applicant',
        senderName: 'Jonathan Hayes',
        content: 'I previously applied last year for the Logistics lead role and wanted to confirm if my past records are already in your system or if I should submit new references.',
        timestamp: '2026-11-25 14:15',
        channel: 'web_form'
      },
      {
        id: 'm-302',
        conversationId: 'conv-003',
        sender: 'ai',
        senderName: 'Recruitment AI Assistant',
        content: 'Hello Jonathan, thank you for connecting with us again. Our system maintains existing application histories in our self-hosted database while linking your new submission for Operations Manager. You do not need to re-upload past references at this stage.',
        timestamp: '2026-11-25 14:20',
        channel: 'web_form',
        isAIGenerated: true,
        aiApprovedByAdmin: true,
        modelIdentifier: 'Qwen3 8B (Local Ollama)',
        status: 'delivered'
      }
    ]
  },
  {
    id: 'conv-004',
    applicantId: 'app-018',
    applicantName: 'Samuel O\'Connor',
    applicantEmail: 'sam.oconnor@example.com',
    applicantPosition: 'Marketing Coordinator',
    unreadCount: 0,
    lastMessageTime: '2026-11-27 09:30',
    lastMessagePreview: 'Please stop sending me automated follow-up emails.',
    channel: 'email',
    mode: 'human_managed',
    isOptedOut: true,
    messages: [
      {
        id: 'm-401',
        conversationId: 'conv-004',
        sender: 'applicant',
        senderName: 'Samuel O\'Connor',
        content: 'Please stop sending me automated follow-up emails.',
        timestamp: '2026-11-27 09:28',
        channel: 'email'
      },
      {
        id: 'm-402',
        conversationId: 'conv-004',
        sender: 'admin',
        senderName: 'Administrator (Human Takeover)',
        content: 'Hello Samuel, we have immediately honored your opt-out request. All automated notifications and follow-ups have been permanently suppressed in our system. You will only receive direct manual communication if explicitly necessary.',
        timestamp: '2026-11-27 09:30',
        channel: 'email',
        status: 'delivered'
      }
    ]
  },
  {
    id: 'conv-005',
    applicantId: 'app-005',
    applicantName: 'Amira Patel',
    applicantEmail: 'amira.patel@example.com',
    applicantPosition: 'Recruitment Specialist',
    unreadCount: 0,
    lastMessageTime: '2026-11-24 16:30',
    lastMessagePreview: 'I have attached my updated availability for the second round interview.',
    channel: 'email',
    mode: 'human_managed',
    isOptedOut: false,
    messages: [
      {
        id: 'm-501',
        conversationId: 'conv-005',
        sender: 'applicant',
        senderName: 'Amira Patel',
        content: 'I have attached my updated availability for the second round interview on Thursday or Friday afternoon.',
        timestamp: '2026-11-24 16:25',
        channel: 'email'
      },
      {
        id: 'm-502',
        conversationId: 'conv-005',
        sender: 'admin',
        senderName: 'Recruitment Lead',
        content: 'Thank you Amira! We will book Thursday at 2:00 PM EST with our VP of People. Looking forward to speaking.',
        timestamp: '2026-11-24 16:30',
        channel: 'email',
        status: 'delivered'
      }
    ]
  },
  {
    id: 'conv-006',
    applicantId: 'app-004',
    applicantName: 'Marcus Vance',
    applicantEmail: 'm.vance@example.org',
    applicantPosition: 'Customer Support Representative',
    unreadCount: 1,
    lastMessageTime: '2026-11-27 14:00',
    lastMessagePreview: 'Could you share what shifts are currently available for this position?',
    channel: 'email',
    mode: 'ai_managed',
    isOptedOut: false,
    messages: [
      {
        id: 'm-601',
        conversationId: 'conv-006',
        sender: 'applicant',
        senderName: 'Marcus Vance',
        content: 'Could you share what shifts are currently available for this position? I have flexibility across EST daytime hours.',
        timestamp: '2026-11-27 14:00',
        channel: 'email'
      }
    ]
  }
];

export const initialWorkflows: Workflow[] = [
  {
    id: 'wf-001',
    name: 'Workflow 01: Application Acknowledgment',
    code: 'WF_APP_ACK',
    description: 'Triggered when a new valid application is received via WordPress or email intake.',
    trigger: 'New valid application received',
    active: true,
    executionCount: 1284,
    lastExecuted: '12 minutes ago',
    delayMinutes: 0,
    conditions: [
      { id: 'c-1', field: 'email', operator: 'not_equals', value: '' },
      { id: 'c-2', field: 'communicationOptOut', operator: 'equals', value: 'false' },
      { id: 'c-3', field: 'isDuplicate', operator: 'equals', value: 'false' }
    ],
    actions: [
      { id: 'a-1', type: 'validate', label: 'Validate Application Payload', description: 'Check required contact fields and attachment validity', config: {} },
      { id: 'a-2', type: 'create_record', label: 'Create PostgreSQL Record', description: 'Store applicant in local PostgreSQL database', config: {} },
      { id: 'a-3', type: 'classify_ai', label: 'Run Local Ollama Inference', description: 'Execute Qwen3 8B classification against job criteria', config: { model: 'Qwen3 8B' } },
      { id: 'a-4', type: 'generate_acknowledgment', label: 'Generate Acknowledgment', description: 'Compose customized confirmation email', config: {} },
      { id: 'a-5', type: 'send_email', label: 'Dispatch Email Confirmation', description: 'Send via local SMTP service', config: {} }
    ]
  },
  {
    id: 'wf-002',
    name: 'Workflow 02: Incomplete Application Follow-up',
    code: 'WF_INCOMPLETE_FOLLOWUP',
    description: 'Triggered when an application is classified as Insufficient Information or missing crucial data.',
    trigger: 'Application classified as Insufficient Information',
    active: true,
    executionCount: 142,
    lastExecuted: '3 hours ago',
    delayMinutes: 1440, // 24 hours
    conditions: [
      { id: 'c-201', field: 'classification', operator: 'equals', value: 'Insufficient Information' },
      { id: 'c-202', field: 'communicationOptOut', operator: 'equals', value: 'false' },
      { id: 'c-203', field: 'automationPaused', operator: 'equals', value: 'false' }
    ],
    actions: [
      { id: 'a-201', type: 'wait_delay', label: 'Grace Period Delay', description: 'Wait 24 hours before sending reminder', config: { hours: 24 } },
      { id: 'a-202', type: 'generate_acknowledgment', label: 'Generate Friendly Request', description: 'Draft specific request for missing documents', config: {} },
      { id: 'a-203', type: 'notify_admin', label: 'Queue for Admin Approval', description: 'Hold message until recruiter reviews missing items', config: {} }
    ]
  },
  {
    id: 'wf-003',
    name: 'Workflow 03: Applicant Follow-up',
    code: 'WF_STATUS_FOLLOWUP',
    description: 'Triggered when an application has been awaiting an update for longer than configured threshold.',
    trigger: 'Application awaiting update > 5 business days',
    active: true,
    executionCount: 318,
    lastExecuted: 'Yesterday at 17:00',
    delayMinutes: 7200,
    conditions: [
      { id: 'c-301', field: 'status', operator: 'equals', value: 'Under Review' },
      { id: 'c-302', field: 'communicationOptOut', operator: 'equals', value: 'false' }
    ],
    actions: [
      { id: 'a-301', type: 'generate_acknowledgment', label: 'Generate In-Review Status Note', description: 'Provide reassurance that review is ongoing', config: {} },
      { id: 'a-302', type: 'send_email', label: 'Send Courtesy Update', description: 'Send update if applicant permissions allow', config: {} }
    ]
  },
  {
    id: 'wf-004',
    name: 'Workflow 04: Incoming Email Classification',
    code: 'WF_INBOUND_EMAIL',
    description: 'Triggered when a new email is received on the monitoring IMAP mailbox.',
    trigger: 'New incoming email on recruitment mailbox',
    active: true,
    executionCount: 890,
    lastExecuted: '24 minutes ago',
    delayMinutes: 0,
    conditions: [
      { id: 'c-401', field: 'sender', operator: 'not_equals', value: '' }
    ],
    actions: [
      { id: 'a-401', type: 'validate', label: 'Sender Identification', description: 'Match sender email with applicant PostgreSQL database', config: {} },
      { id: 'a-402', type: 'classify_ai', label: 'Intent & Sentiment Classification', description: 'Classify inquiry type: status check, scheduling, or opt-out', config: {} },
      { id: 'a-403', type: 'generate_acknowledgment', label: 'Generate Suggested AI Response', description: 'Draft contextual reply using company knowledge base', config: {} },
      { id: 'a-404', type: 'notify_admin', label: 'Notify Recruiter In-App', description: 'Add conversation item to Needs Attention queue', config: {} }
    ]
  }
];

export const initialExecutionLogs: AutomationExecutionLog[] = [
  { id: 'log-001', workflowId: 'wf-001', workflowName: 'Application Acknowledgment', applicantId: 'app-020', applicantName: 'Ethan Cole', trigger: 'WordPress Webhook Intake', action: 'Classified & Sent Acknowledgment', executionTime: '2026-11-28 04:12', result: 'Completed (Ollama 1.2s)', status: 'success' },
  { id: 'log-002', workflowId: 'wf-004', workflowName: 'Incoming Email Classification', applicantId: 'app-004', applicantName: 'Marcus Vance', trigger: 'IMAP Inbound Message', action: 'Matched Applicant & Drafted Suggestion', executionTime: '2026-11-27 14:01', result: 'Awaiting Admin Review', status: 'pending' },
  { id: 'log-003', workflowId: 'wf-001', workflowName: 'Application Acknowledgment', applicantId: 'app-003', applicantName: 'Elena Rostova', trigger: 'WordPress Webhook Intake', action: 'Classified & Sent Acknowledgment', executionTime: '2026-11-27 11:06', result: 'Completed (Ollama 0.9s)', status: 'success' },
  { id: 'log-004', workflowId: 'wf-004', workflowName: 'Incoming Email Classification', applicantId: 'app-018', applicantName: 'Samuel O\'Connor', trigger: 'Opt-Out Request Inbound', action: 'Suppressed All Future Automation', executionTime: '2026-11-27 09:29', result: 'Immediate Opt-Out Enforced', status: 'success' },
  { id: 'log-005', workflowId: 'wf-002', workflowName: 'Incomplete Application Follow-up', applicantId: 'app-012', applicantName: 'Tyler Brooks', trigger: 'Missing Information Detected', action: 'Scheduled 24h Reminder', executionTime: '2026-11-27 14:17', result: 'Timer Active', status: 'pending' },
  { id: 'log-006', workflowId: 'wf-001', workflowName: 'Application Acknowledgment', applicantId: 'app-001', applicantName: 'Sarah Mitchell', trigger: 'WordPress Webhook Intake', action: 'Classified & Sent Acknowledgment', executionTime: '2026-11-26 14:33', result: 'Completed', status: 'success' },
  { id: 'log-007', workflowId: 'wf-003', workflowName: 'Applicant Follow-up', applicantId: 'app-009', applicantName: 'Sophia Al-Mansoor', trigger: 'Scheduled Interval', action: 'Follow-up Email Skipped (Human Takeover)', executionTime: '2026-11-26 12:00', result: 'Suppressed (Rule 104)', status: 'paused' },
  { id: 'log-008', workflowId: 'wf-001', workflowName: 'Application Acknowledgment', applicantId: 'app-002', applicantName: 'David Chen', trigger: 'Referral Portal Submission', action: 'Classified & Sent Acknowledgment', executionTime: '2026-11-24 09:14', result: 'Completed', status: 'success' }
];

export const initialKnowledgeDocuments: KnowledgeDocument[] = [
  {
    id: 'kb-001',
    title: 'Company Culture & Working Environment',
    category: 'Company Information',
    lastUpdated: '2026-11-20',
    active: true,
    visibility: 'Public AI',
    tokenCount: 1420,
    summary: 'Core organizational values, hybrid work arrangements, equipment provisions, and wellness policies.',
    content: `Overview:
We are a technology company focused on resilient, privacy-first software architectures.
Work Environment:
- Hybrid work policy: 2 days in office (Austin, Seattle, or local hubs) or fully approved remote.
- Equipment: Modern Linux/macOS developer workstations, \$1,000 home office stipend.
- Hours: Flexible core hours between 10:00 AM and 3:00 PM local time.`
  },
  {
    id: 'kb-002',
    title: 'Applicant Communication Standard Operating Procedures',
    category: 'Recruitment Policies',
    lastUpdated: '2026-11-22',
    active: true,
    visibility: 'Internal Only',
    tokenCount: 980,
    summary: 'Mandatory guidelines for tone, response timelines, human review gates, and immediate opt-out compliance.',
    content: `Policies:
1. Every new applicant receives an acknowledgment within 15 minutes of intake.
2. AI-generated communications must maintain a polite, helpful, and non-committal tone.
3. No automated message should promise employment or indicate salary ranges unless explicitly configured.
4. Any applicant who expresses a desire to stop receiving automated messages must be marked as opted-out immediately without exception.`
  },
  {
    id: 'kb-003',
    title: 'Job Description: Software Engineer (Backend / Python)',
    category: 'Job Descriptions',
    lastUpdated: '2026-11-15',
    active: true,
    visibility: 'Public AI',
    tokenCount: 1850,
    summary: 'Detailed requirements, responsibilities, tech stack (FastAPI, PostgreSQL, Docker, Ollama), and compensation guidelines.',
    content: `Role: Software Engineer (Backend)
Requirements:
- 3+ years experience with Python and FastAPI or async web frameworks.
- Production PostgreSQL experience including query optimization and schema design.
- Practical experience with Docker, container networking, and Linux server environments.
- Familiarity with local AI inference (Ollama, vLLM) is an advantage.`
  },
  {
    id: 'kb-004',
    title: 'Job Description: Marketing Coordinator',
    category: 'Job Descriptions',
    lastUpdated: '2026-11-18',
    active: true,
    visibility: 'Public AI',
    tokenCount: 1240,
    summary: 'Responsibilities for multi-channel growth campaigns, content scheduling, CRM orchestration, and lead analytics.',
    content: `Role: Marketing Coordinator
Requirements:
- 2-4 years experience in digital marketing or B2B SaaS growth.
- Proven experience with CRM systems, marketing automation, and social media scheduling.
- Analytical mindset with ability to interpret campaign conversion metrics.`
  },
  {
    id: 'kb-005',
    title: 'Application Submission & Duplicate Detection Guidelines',
    category: 'Application Guidelines',
    lastUpdated: '2026-11-10',
    active: true,
    visibility: 'Public AI',
    tokenCount: 760,
    summary: 'How applicants can apply, accepted file types (.pdf, .docx up to 10MB), and how duplicates are matched by email/phone.',
    content: `Guidelines:
- Accepted file formats: PDF, DOCX, maximum 10MB per attachment.
- Duplicate detection: Any application matching an existing applicant email within 180 days is linked to the primary applicant profile rather than creating a duplicate contact.`
  },
  {
    id: 'kb-006',
    title: 'Standard Multi-Stage Interview Process',
    category: 'Interview Process',
    lastUpdated: '2026-11-12',
    active: true,
    visibility: 'Public AI',
    tokenCount: 1100,
    summary: 'Overview of the four interview rounds: Recruiter Screen (30m), Technical Deep Dive (60m), Architecture Review (45m), and Leadership Alignment (30m).',
    content: `Process:
Stage 1: Initial Recruiter Phone Screen (20-30 minutes).
Stage 2: Technical / Functional Assessment with Senior Team Member (45-60 minutes).
Stage 3: Systems & Architecture Review (45 minutes).
Stage 4: Executive / Leadership Values Alignment (30 minutes).`
  },
  {
    id: 'kb-007',
    title: 'Frequently Asked Questions (Applicant Inquiries)',
    category: 'Frequently Asked Questions',
    lastUpdated: '2026-11-24',
    active: true,
    visibility: 'Public AI',
    tokenCount: 1650,
    summary: 'Canned factual responses regarding timeline, remote work, visa sponsorship, and benefits.',
    content: `FAQ:
Q: How long does the review process take?
A: Initial reviews are completed within 3 to 5 business days.

Q: Do you offer remote positions?
A: Yes, select roles support remote work across approved jurisdictions.

Q: Is visa sponsorship provided?
A: We currently consider sponsorship on a case-by-case basis for senior engineering positions.`
  },
  {
    id: 'kb-008',
    title: 'Approved Email Templates (Automated & Recruiter)',
    category: 'Communication Templates',
    lastUpdated: '2026-11-19',
    active: true,
    visibility: 'Internal Only',
    tokenCount: 1300,
    summary: 'Standard copy for Acknowledgment, Shortlist Notification, Missing Info Request, and Rejection with dignity.',
    content: `Templates:
[Template: Standard Acknowledgment]
"Thank you for submitting your application for the {{position}} role. Our team is reviewing your profile and will update you within 3-5 business days."`
  }
];

export const initialServicesHealth: ServiceHealth[] = [
  {
    id: 'srv-001',
    name: 'Ubuntu 24.04 LTS Host',
    type: 'host',
    status: 'Operational',
    uptime: '48 days, 14 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Primary bare-metal / virtual private server running existing customer workloads and Docker engine.',
    metrics: { cpuPercent: 18.4, memoryMb: 8420, responseTimeMs: 2 },
    details: 'Kernel 6.8.0-45-generic. Load average: 0.42, 0.38, 0.31. UFW firewall active with Cloudflare Tunnel ingress.'
  },
  {
    id: 'srv-002',
    name: 'Docker Engine',
    type: 'container',
    status: 'Operational',
    uptime: '48 days, 14 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Container daemon managing both existing containers (WordPress, MariaDB) and new recruitment services.',
    metrics: { cpuPercent: 4.2, memoryMb: 1200 },
    details: 'Docker version 27.3.1. 8 running containers, 0 restarting, 0 stopped. Storage driver: overlay2.'
  },
  {
    id: 'srv-003',
    name: 'FastAPI Backend Service',
    type: 'service',
    status: 'Operational',
    uptime: '14 days, 6 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Asynchronous Python application handling webhook ingestion, duplicate detection, and Ollama orchestration.',
    metrics: { cpuPercent: 3.1, memoryMb: 380, responseTimeMs: 14 },
    details: 'Uvicorn ASGI server with 4 worker processes. Listening on internal Docker network port 8000.'
  },
  {
    id: 'srv-004',
    name: 'PostgreSQL 16 Database',
    type: 'service',
    status: 'Operational',
    uptime: '14 days, 6 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Isolated relational database housing applicant records, conversations, audit trails, and vector embeddings.',
    metrics: { cpuPercent: 2.8, memoryMb: 1450, responseTimeMs: 4 },
    details: 'Preserves existing MariaDB completely isolated. WAL level replica. 14 tables, 1,284 applicant records, 4.2 GB data volume.'
  },
  {
    id: 'srv-005',
    name: 'Ollama Inference Engine (Qwen3 8B)',
    type: 'service',
    status: 'Operational',
    uptime: '14 days, 6 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Self-hosted inference service running local open-weights Qwen3 8B model with zero cloud data egress.',
    metrics: { cpuPercent: 8.5, memoryMb: 5800, responseTimeMs: 380, queueLength: 0 },
    details: 'Model: qwen3:8b-instruct-q4_K_M. Serving locally on 127.0.0.1:11434. Average inference speed: 42 tokens/sec.'
  },
  {
    id: 'srv-006',
    name: 'Open WebUI Portal',
    type: 'service',
    status: 'Operational',
    uptime: '14 days, 5 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Direct interactive web interface connected to local Ollama for ad-hoc recruiter exploration and testing.',
    metrics: { cpuPercent: 1.2, memoryMb: 420, responseTimeMs: 18 },
    details: 'Serving on port 8080. Authenticated administrator session connected to Ollama backend socket.'
  },
  {
    id: 'srv-007',
    name: 'WordPress Webhook Integration',
    type: 'integration',
    status: 'Operational',
    uptime: '14 days, 6 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Inbound application submission hook connected to existing WordPress careers form without plugin overhead.',
    metrics: { responseTimeMs: 8 },
    details: 'Endpoint: /api/v1/integrations/wordpress/submit. HMAC-SHA256 signature verification enabled. Last payload received 24m ago.'
  },
  {
    id: 'srv-008',
    name: 'Email Integration (IMAP/SMTP)',
    type: 'integration',
    status: 'Operational',
    uptime: '14 days, 6 hours',
    lastHealthCheck: 'Just now (12s ago)',
    description: 'Secure TLS email gateway monitoring recruitment mailbox and dispatching authorized applicant notifications.',
    metrics: { responseTimeMs: 45 },
    details: 'IMAP idle listener active on jobs@company.com. Outbound SMTP authenticated via local mail gateway.'
  }
];

export const initialAuditLogs: AuditLogEvent[] = [
  { id: 'aud-001', timestamp: '2026-11-28 05:45:10', user: 'admin@company.com', action: 'Administrator Login', resource: 'Dashboard Session', category: 'auth', details: 'Successful session establishment from IP 192.168.1.104' },
  { id: 'aud-002', timestamp: '2026-11-28 04:12:05', user: 'System (Workflow 01)', action: 'Sent Automated Acknowledgment', resource: 'Applicant Ethan Cole (app-020)', category: 'automation', details: 'Delivered application receipt confirmation to ethan.cole@example.com' },
  { id: 'aud-003', timestamp: '2026-11-28 04:11:30', user: 'Ollama (Qwen3 8B)', action: 'AI Classification Completed', resource: 'Applicant Ethan Cole (app-020)', category: 'ai', details: 'Assessed classification Potential Match (78% confidence)' },
  { id: 'aud-004', timestamp: '2026-11-27 15:30:22', user: 'admin@company.com', action: 'Applicant Status Changed', resource: 'Applicant Elena Rostova (app-003)', category: 'applicant', details: 'Status transitioned from Under Review to Shortlisted' },
  { id: 'aud-005', timestamp: '2026-11-27 09:30:00', user: 'System (Compliance Engine)', action: 'Immediate Opt-Out Enforced', resource: 'Applicant Samuel O\'Connor (app-018)', category: 'compliance', details: 'Applicant requested communication stop. Suppressed all automated messages.' },
  { id: 'aud-006', timestamp: '2026-11-27 09:29:45', user: 'admin@company.com', action: 'Human Takeover Activated', resource: 'Conversation conv-004', category: 'automation', details: 'Recruiter engaged manual mode; AI auto-reply disabled for thread' },
  { id: 'aud-007', timestamp: '2026-11-26 16:15:00', user: 'admin@company.com', action: 'Internal Note Added', resource: 'Applicant Sarah Mitchell (app-001)', category: 'applicant', details: 'Admin attached preliminary interview screening note' },
  { id: 'aud-008', timestamp: '2026-11-26 14:33:12', user: 'Ollama (Qwen3 8B)', action: 'AI Classification Completed', resource: 'Applicant Sarah Mitchell (app-001)', category: 'ai', details: 'Assessed classification Strong Match (94% confidence)' },
  { id: 'aud-009', timestamp: '2026-11-25 11:00:00', user: 'admin@company.com', action: 'Applicant Stage Updated', resource: 'Applicant David Chen (app-002)', category: 'applicant', details: 'Moved to Technical Interview stage' },
  { id: 'aud-010', timestamp: '2026-11-24 10:15:00', user: 'admin@company.com', action: 'Knowledge Document Updated', resource: 'Document kb-007 (FAQs)', category: 'compliance', details: 'Updated interview timeline guidance' },
  { id: 'aud-011', timestamp: '2026-11-23 14:00:00', user: 'System (Backup Daemon)', action: 'Scheduled Database Backup', resource: 'PostgreSQL Database', category: 'security', details: 'Snapshot pg_dump_recruitment_20261123.sql.gz completed (420 MB)' },
  { id: 'aud-012', timestamp: '2026-11-22 08:32:00', user: 'Ollama (Qwen3 8B)', action: 'AI Classification Completed', resource: 'Applicant Jonathan Hayes (app-006)', category: 'ai', details: 'Assessed classification Potential Match (84% confidence)' }
];

export const initialAdminAccounts: AdminAccount[] = [
  {
    id: 'adm-001',
    name: 'Administrator',
    email: 'admin@company.com',
    role: 'Super Administrator',
    status: 'Active',
    lastLogin: 'Today, 05:45 AM',
    avatar: 'AD'
  },
  {
    id: 'adm-002',
    name: 'Rachel Kim',
    email: 'rachel.kim@company.com',
    role: 'Recruitment Manager',
    status: 'Active',
    lastLogin: 'Yesterday, 04:20 PM',
    avatar: 'RK'
  },
  {
    id: 'adm-003',
    name: 'Jordan Miller',
    email: 'jordan.m@company.com',
    role: 'Administrator',
    status: 'Active',
    lastLogin: 'Nov 26, 02:15 PM',
    avatar: 'JM'
  },
  {
    id: 'adm-004',
    name: 'Security Auditor (Internal)',
    email: 'compliance@company.com',
    role: 'Read Only',
    status: 'Active',
    lastLogin: 'Nov 24, 09:00 AM',
    avatar: 'SA'
  }
];

export const initialAIConfig: AIConfiguration = {
  provider: 'Ollama',
  model: 'Qwen3 8B',
  endpoint: 'http://127.0.0.1:11434',
  temperature: 0.3,
  maxTokens: 1024,
  contextLength: 8192,
  responseTimeoutSec: 15,
  defaultTone: 'Professional & Welcoming',
  classificationBehavior: 'Balanced Match',
  uncertaintyThreshold: 0.70,
  requireHumanApprovalForReplies: true,
  autoSendAcknowledgment: true,
  simulateOutage: false
};

export const demoScenarios: DemoScenario[] = [
  {
    id: 'scenario-1',
    title: 'Scenario 1: WordPress Application Intake & Pipeline',
    badge: 'Core Pipeline',
    description: 'Demonstrates realistic WordPress application intake, instant input validation, duplicate detection in PostgreSQL, Ollama AI classification, and automated acknowledgment delivery.',
    objective: 'Show client how their existing WordPress website communicates with the new local recruitment platform seamlessly.',
    steps: [
      'Fill and submit a realistic WordPress application form',
      'Execute multi-stage processing pipeline (Validation -> Duplicate Check -> Record Creation -> AI Inference)',
      'Inspect generated Qwen3 8B assessment & confidence score',
      'Verify new record in Applicants and Dashboard metrics'
    ]
  },
  {
    id: 'scenario-2',
    title: 'Scenario 2: Incoming Email & AI Response Suggestion',
    badge: 'Communication',
    description: 'Simulates an applicant sending an email inquiry regarding their interview status. Demonstrates local AI contextual drafting awaiting human review.',
    objective: 'Show how centralized email communication works with human-in-the-loop oversight.',
    steps: [
      'Open applicant conversation with new incoming message',
      'Click "Generate AI Response" using local Ollama knowledge context',
      'Review, edit, and approve the generated response before dispatch',
      'Observe audit logging and status updates'
    ]
  },
  {
    id: 'scenario-3',
    title: 'Scenario 3: Human Takeover Mode',
    badge: 'Control',
    description: 'Demonstrates immediate transfer of an AI-assisted conversation to exclusive manual recruiter control, pausing all automated triggers.',
    objective: 'Prove that administrators maintain complete control over sensitive communications.',
    steps: [
      'Navigate to active conversation',
      'Click "Take Over Conversation" toggle',
      'Verify AI automation is paused and human-managed badge appears',
      'Send direct human message and verify audit log'
    ]
  },
  {
    id: 'scenario-4',
    title: 'Scenario 4: Immediate Opt-Out Enforcement',
    badge: 'Compliance',
    description: 'Demonstrates client requirement for instant opt-out compliance. When an applicant asks to stop emails, all automations are suppressed immediately across all systems.',
    objective: 'Demonstrate strict compliance and immediate suppression of outgoing communications.',
    steps: [
      'Simulate applicant sending "Please stop sending me automated follow-ups"',
      'System detects opt-out request and updates permissions in real time',
      'Automated outbound emails are blocked and warning banners are displayed',
      'Permanent compliance audit event recorded'
    ]
  },
  {
    id: 'scenario-5',
    title: 'Scenario 5: Local AI Service Outage & Queue Recovery',
    badge: 'Reliability',
    description: 'Simulates Ollama inference service outage. Demonstrates that application intake, PostgreSQL recording, and email reception continue functioning, queueing AI tasks until Ollama recovers.',
    objective: 'Prove enterprise resilience: system never loses applicant data even if the AI model restarts.',
    steps: [
      'Click "Simulate AI Service Outage" to toggle Ollama Offline',
      'Submit an application to verify intake remains operational',
      'Observe jobs queued safely in pending state without data loss',
      'Click "Restore AI Service" to process all pending jobs automatically'
    ]
  },
  {
    id: 'scenario-6',
    title: 'Scenario 6: Open WebUI Workspace & Prompt Lab',
    badge: 'AI Studio',
    description: 'Demonstrates the embedded Open WebUI experience connected to local Ollama with Qwen3 8B, allowing recruiters to summarize applicants and test prompts.',
    objective: 'Show client how Open WebUI fits into the ecosystem without cloud dependencies.',
    steps: [
      'Open AI Workspace with Open WebUI aesthetic and model telemetry',
      'Run simulated Qwen3 8B queries against company knowledge base',
      'Test and compare prompt variations in the Prompt Playground',
      'Inspect local inference latency and token metrics'
    ]
  }
];
