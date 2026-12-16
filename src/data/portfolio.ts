export interface Kpi {
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}

export const KPIS: Kpi[] = [
  { prefix: '$', value: 40, suffix: 'K+', label: 'Weekly Gross Revenue Managed' },
  { prefix: '$', value: 100, suffix: 'K+', label: 'Monthly Transactions Processed · 100% Accuracy' },
  { value: 99.9, decimals: 1, suffix: '%', label: 'Critical Dispatch Uptime' },
  { value: 0, suffix: '', label: 'Missed Trips Over 6 Months' },
];

export interface Competency {
  title: string;
  description: string;
  icon: string;
  skills: string[];
}

export const COMPETENCIES: Competency[] = [
  {
    title: 'Operations & Logistics',
    description:
      'Running high-volume fleets with real-time visibility, tight routes, and disciplined billing operations.',
    icon: 'truck',
    skills: [
      'Fleet Management (Motive Telematics)',
      'Route Optimization',
      'Supply Chain Workflows',
      'Commercial Billing Operations',
      'Fleet Logistics',
    ],
  },
  {
    title: 'Systems & Automation',
    description:
      'Automating the operations layer — from Linux administration to scripted data pipelines and recovery plans.',
    icon: 'server',
    skills: [
      'Linux / Windows Administration',
      'Python Scripting',
      'Database Operations (SQL)',
      'Docker',
      'IAM',
      'Backup & Recovery',
    ],
  },
  {
    title: 'CRM & Platforms',
    description:
      'Connecting commercial tooling into daily logistics workflows, from pipeline analysis to support desks.',
    icon: 'workflow',
    skills: [
      'Salesforce',
      'Zoho CRM',
      'HubSpot',
      'Jira',
      'Zendesk',
      'Git & GitHub',
      'Wireshark',
      'Networking (TCP/IP)',
    ],
  },
];

export interface Role {
  title: string;
  company: string;
  location: string;
  remote?: boolean;
  period: string;
  start: string;
  current?: boolean;
  highlights: string[];
}

export const ROLES: Role[] = [
  {
    title: 'Truck Dispatcher',
    company: 'KA Logistics',
    location: 'Tiranë',
    period: 'Nov 2025 – Present',
    start: '2025-11',
    current: true,
    highlights: [
      'Generated **$40,000** in average weekly gross revenue and reduced fleet wait times by **15%** by executing real-time route optimization for 6 simultaneous truck routes.',
      'Achieved **zero missed trips** over a 6-month period by actively tracking live fleet operations utilizing Motive telematics software.',
      'Resolved **50+ high-priority escalations** per shift by implementing emergency dispatch protocols and direct driver coordination.',
    ],
  },
  {
    title: 'Moving Operations Coordinator',
    company: 'JK Moving Services',
    location: 'Tiranë',
    period: 'Dec 2024 – Dec 2025',
    start: '2024-12',
    highlights: [
      'Processed over **$100,000** in monthly logistics transactions with **100% accuracy** by implementing and managing automated database billing systems.',
      'Maintained **99.9% uptime** for critical dispatch and moving operations by designing Identity & Access Management (IAM) controls across multi-platform IT infrastructures.',
    ],
  },
  {
    title: 'Project Manager',
    company: 'JQL CARGO',
    location: 'Tiranë',
    period: 'Dec 2023 – Oct 2024',
    start: '2023-12',
    highlights: [
      'Cut cargo delivery turnaround times by **10%** by structuring supply chain workflows and automating processing architectures within Zoho CRM.',
      'Increased operational conversion rates by **15%** by leading a cross-functional logistics team to integrate digital lead generation tools into daily workflows.',
    ],
  },
  {
    title: 'Business Development Manager',
    company: 'Interlane Logistics Inc',
    location: 'Remote',
    remote: true,
    period: 'May 2022 – Oct 2023',
    start: '2022-05',
    highlights: [
      'Boosted B2B logistics customer acquisitions by **20%** by analyzing Salesforce and HubSpot CRM data pipelines to target high-potential shipping accounts.',
      'Generated **$10,000** in new recurring revenue and increased onboarding conversions by **5%** by engineering automated customer outreach sequences.',
    ],
  },
];

export interface Certification {
  name: string;
  provider: string;
  issued: string;
  credentialId?: string;
}

export const CERTIFICATIONS: Certification[] = [
  { name: 'Project Management Essentials', provider: 'Management & Strategy Institute', issued: 'Oct 2026', credentialId: '356899470' },
  { name: 'Lean Six Sigma White Belt Certification', provider: 'Management & Strategy Institute', issued: 'Oct 2026' },
  { name: 'Network Technician Career Path', provider: 'Cisco', issued: 'Dec 2025' },
  { name: 'Security and Connectivity Support', provider: 'Cisco', issued: 'Nov 2025' },
  { name: 'Operating Systems Support', provider: 'Cisco', issued: 'Nov 2025' },
  { name: 'IT Customer Support Basics', provider: 'Cisco', issued: 'Nov 2025' },
  { name: 'Linux Essentials', provider: 'Cisco', issued: 'Oct 2025' },
  { name: 'Hardware and Upgrade Support', provider: 'Cisco', issued: 'Oct 2025' },
  { name: 'Junior Cybersecurity Analyst Career Path', provider: 'Cisco', issued: 'Oct 2025' },
  { name: "CS50's Introduction to Computer Science", provider: 'Harvard University', issued: 'Oct 2025' },
  { name: 'DevOps Foundations: The Core Principles and Practices', provider: 'Microsoft', issued: 'Oct 2025' },
  { name: 'Introduction to DevOps', provider: 'Microsoft', issued: 'Oct 2025' },
  { name: 'Python Essentials 1', provider: 'Cisco', issued: 'Sep 2025' },
  { name: 'Ethical Hacker', provider: 'Cisco', issued: 'Sep 2025' },
  { name: 'Operating Systems Basics', provider: 'Cisco', issued: 'Sep 2025' },
  { name: 'Introduction to Cybersecurity', provider: 'Cisco', issued: 'Sep 2025' },
  { name: 'Computer Hardware Basics', provider: 'Cisco', issued: 'Sep 2025' },
  { name: 'Data Fundamentals', provider: 'IBM', issued: 'Oct 2024' },
  { name: 'Google Analytics for Beginners', provider: 'Google', issued: 'Jul 2024 · Expires Jul 2027' },
  { name: 'Cisco Certified Network Associate - Networking', provider: 'Cisco', issued: 'Nov 2017' },
];

export const EDUCATION = {
  degree: 'Bachelor in Information Technology',
  school: 'Mediterranean University of Albania',
  status: 'Graduation or expected year not listed',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'impact', label: 'Impact' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const LINKEDIN_URL = 'https://linkedin.com/in/kfrroku/';
export const EMAIL = 'frrokuk2@gmail.com';
export const PHONE = '+355 68 407 3212';
export const FORMSPREE_URL = 'https://formspree.io/f/movlggzg';
