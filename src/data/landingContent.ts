export interface WorkflowSample {
  id: string;
  mailboxLabel: string;
  harnessLabel: string;
  prompt: string;
  command: string;
  fetchLog: string;
  summary: {
    intro: string;
    topic: string;
    from: string;
    status: string;
    openQuestions: string[];
    actionItem: string;
    noiseNote: string;
  };
}

export const WORKFLOW_SAMPLES: WorkflowSample[] = [
  {
    id: 'gmx',
    mailboxLabel: 'GMX.de',
    harnessLabel: 'Claude Work',
    prompt: 'any noteworthy mail in my gmx.de mailbox?',
    command: './run.command conversations list',
    fetchLog: './run.command status',
    summary: {
      intro: "Here's the noteworthy thread in your GMX mailbox:",
      topic: 'Business idea + coffee',
      from: 'DKLAB CO / Khang Dinh',
      status: 'Open, no reply saved yet',
      openQuestions: [
        'Are you available to discuss a business idea?',
        'Can you meet this weekend at 10am, presumably the usual place?',
      ],
      actionItem: 'Confirm the timing and meeting location.',
      noiseNote: '12 marketing newsletters and automated notices were filtered out.',
    },
  },
  {
    id: 'lark',
    mailboxLabel: 'Lark Mail',
    harnessLabel: 'Mistral Vibe',
    prompt: 'did our logistics partner confirm Friday freight pickup?',
    command: './run.command conversations list',
    fetchLog: './run.command status',
    summary: {
      intro: 'Latest update from your Lark Mail inbox:',
      topic: 'Re: Warehouse Dock 4 — Friday Pickup Window',
      from: 'Minh Tran · Pacific Freight Dispatch',
      status: 'Confirmed with pending customs form',
      openQuestions: [
        'Do you want the driver at 08:30 or 10:00?',
        'Can your team attach the revised packing manifest before 17:00?',
      ],
      actionItem: 'Reply with your preferred dock slot and attach the signed manifest.',
      noiseNote: '19 system notifications and CC digests were collapsed out of view.',
    },
  },
  {
    id: 'gmail',
    mailboxLabel: 'Gmail',
    harnessLabel: 'Local LLM (Ollama)',
    prompt: 'summarize any vendor invoices or renewals due this month',
    command: './run.command fetch-smart',
    fetchLog: './run.command status',
    summary: {
      intro: 'Two billing threads need attention in Gmail:',
      topic: 'Annual DNS & Cloud Storage Renewal (#INV-4092)',
      from: 'Accounts Receivable · Northstar Infra',
      status: 'Due in 5 days ($240.00)',
      openQuestions: [
        'Keep the current 3-seat plan or consolidate before auto-renewal?',
      ],
      actionItem: 'Approve invoice #INV-4092 or downgrade seats before December 22.',
      noiseNote: '34 retail promos and SaaS changelogs were filtered automatically.',
    },
  },
];

export interface InboxMessagePreview {
  id: string;
  sender: string;
  subject: string;
  preview: string;
  mailbox: string;
  time: string;
  classification: 'important' | 'junk';
  reason: string;
  threadCount?: number;
}

export const INBOX_FILTER_MESSAGES: InboxMessagePreview[] = [
  {
    id: 'm1',
    sender: 'Khang Dinh',
    subject: 'Business idea + coffee',
    preview: 'Are you free this Saturday at 10am at the usual place to sketch out the rollout?',
    mailbox: 'GMX.de',
    time: '09:14',
    classification: 'important',
    reason: 'Direct human reply awaiting decision',
    threadCount: 3,
  },
  {
    id: 'm2',
    sender: 'Flash Deal Weekly',
    subject: '48-HOUR CLEARANCE: 60% OFF EVERYTHING',
    preview: 'Use code WINTER60 at checkout before midnight. Unsubscribe anytime...',
    mailbox: 'Gmail',
    time: '09:02',
    classification: 'junk',
    reason: 'Promotional blast',
  },
  {
    id: 'm3',
    sender: 'Minh Tran · Pacific Freight',
    subject: 'Friday Pickup Window — Dock 4',
    preview: 'Carrier assigned. Please confirm 08:30 vs 10:00 slot and send packing manifest.',
    mailbox: 'Lark Mail',
    time: '08:47',
    classification: 'important',
    reason: 'Logistics schedule & action item',
    threadCount: 5,
  },
  {
    id: 'm4',
    sender: 'CloudMart Updates',
    subject: 'Your weekly activity digest is ready',
    preview: 'No action needed — 12 workspace notifications occurred while you were away.',
    mailbox: 'Lark Mail',
    time: '08:15',
    classification: 'junk',
    reason: 'Automated digest noise',
  },
  {
    id: 'm5',
    sender: 'Elena Rostova · Legal',
    subject: 'Redlines on Partner MSA v2',
    preview: 'Updated Section 4 indemnity language. Need your sign-off before noon tomorrow.',
    mailbox: 'Gmail',
    time: 'Yesterday',
    classification: 'important',
    reason: 'Contract review deadline',
    threadCount: 4,
  },
  {
    id: 'm6',
    sender: 'Newsletter Studio',
    subject: '15 productivity hacks you missed in 2026',
    preview: 'Read the full issue in your browser or share with a colleague...',
    mailbox: 'GMX.de',
    time: 'Yesterday',
    classification: 'junk',
    reason: 'Newsletter subscription',
  },
  {
    id: 'm7',
    sender: 'Northstar Billing',
    subject: 'Invoice #INV-4092 due Dec 22',
    preview: 'Annual workspace renewal ($240.00) scheduled for auto-pay unless modified.',
    mailbox: 'Gmail',
    time: 'Yesterday',
    classification: 'important',
    reason: 'Actionable billing thread',
    threadCount: 2,
  },
];

export interface HarnessOption {
  id: string;
  name: string;
  category: string;
  description: string;
  modelNote: string;
}

export interface MailboxOption {
  id: string;
  name: string;
  hostPreview: string;
  description: string;
}

export const HARNESS_OPTIONS: HarnessOption[] = [
  {
    id: 'claude-work',
    name: 'Claude Work',
    category: 'Desktop & Agent Harness',
    description: 'Ask follow-up questions directly inside your workspace tasks while Mail Assistant Pro supplies clean thread context.',
    modelNote: 'Uses your Claude Work model',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'Desktop & Web Connector',
    description: 'Surface urgent threads, open questions, and draft-ready context straight into your everyday conversations.',
    modelNote: 'Uses your active GPT model',
  },
  {
    id: 'mistral-vibe',
    name: 'Mistral Vibe',
    category: 'Developer & CLI Harness',
    description: 'Pair rapid terminal queries with structured IMAP parsing without leaving your editor or shell.',
    modelNote: 'Uses Mistral models in Vibe',
  },
  {
    id: 'local-llm',
    name: 'Local Models',
    category: 'Ollama · llama.cpp · LM Studio',
    description: 'Keep every email body and summary 100% on your own hardware using your local open-weights model.',
    modelNote: 'Runs entirely on your machine',
  },
];

export const MAILBOX_OPTIONS: MailboxOption[] = [
  {
    id: 'lark',
    name: 'Lark Mail',
    hostPreview: 'imap.larksuite.com:993',
    description: 'Separates real customer and supplier threads from high-volume team notification digests.',
  },
  {
    id: 'gmx',
    name: 'GMX.de',
    hostPreview: 'imap.gmx.net:993',
    description: 'Strips out portal promos and newsletters so personal and business correspondence surfaces cleanly.',
  },
  {
    id: 'gmail',
    name: 'Gmail',
    hostPreview: 'imap.gmail.com:993',
    description: 'Connects via standard IMAP app password—no sprawling third-party OAuth cloud permissions required.',
  },
  {
    id: 'any-imap',
    name: 'Any IMAP Mailbox',
    hostPreview: 'mail.yourdomain.com:993',
    description: 'Fastmail, Proton Bridge, Roundcube, Zoho, or self-hosted Dovecot—if it speaks IMAP, it works.',
  },
];
