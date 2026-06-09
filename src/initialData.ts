/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Job, Employee, VisaRecord, JobApplication, Notification } from './types';

// Let's seed initial jobs with realistic LMIA support details
export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Long-Haul Truck Driver (Class 1)',
    department: 'Transportation & Logistics',
    category: 'Logistics',
    location: 'Calgary, AB',
    salary: '$28.50 - $32.00 / hour',
    type: 'Full-time',
    description: 'We are seeking experienced Class 1 Long-Haul Truck Drivers to operate commercial vehicles transporting dry vans and refrigerated units across Western Canada and international US routes. This position offers full LMIA support for eligible foreign candidates.',
    requirements: [
      'Valid Class 1 Commercial Driver License (or equivalent international license with clean transcript)',
      'Minimum of 2 years verifiable commercial truck driving experience',
      'Clean driving record / abstract',
      'Ability to pass a DOT medical examination and drug screening',
      'Basic English proficiency (CLB Level 4 minimum)'
    ],
    benefits: [
      'Full LMIA (Labour Market Impact Assessment) support for Canadian Work Permit',
      'Comprehensive dental, vision, and health insurance package',
      'Paid border-crossing delay time and stop-overs',
      'Modern, well-maintained fleet (2023-2025 tractor units)',
      'Subsidized temporary accommodation upon arrival'
    ],
    postedDate: '2026-06-01',
    isActive: true
  },
  {
    id: 'job-2',
    title: 'Agricultural Farm Worker',
    department: 'Field Operations',
    category: 'Agriculture',
    location: 'Niagara-on-the-Lake, ON',
    salary: '$16.55 - $18.50 / hour',
    type: 'Seasonal',
    description: 'Join our premium fruit and vineyard operations in the scenic Niagara region. Candidates will perform agricultural tasks including planting, cultivating, pruning, harvesting, and sorting various fruit varieties. Perfect for Seasonal Agricultural Worker Program candidates.',
    requirements: [
      'Previous experience in farming, harvesting, or physical labor is highly preferred',
      'Ability to work in various outdoor weather conditions (heat, light rain, wind)',
      'Heavy physical lifting capability up to 50 lbs',
      'Strong team work ethic and ability to follow manual instructions',
      'No formal educational requirements'
    ],
    benefits: [
      'Seasonal Work Permit support via SAWP/LMIA programs',
      'On-site shared furnished housing provided at minimal government-approved rates',
      'Round-trip airfare contribution according to government guidelines',
      'Overtime premium pay after 44 hours/week',
      'Complimentary fresh local produce allotments'
    ],
    postedDate: '2026-06-03',
    isActive: true
  },
  {
    id: 'job-3',
    title: 'General Construction Carpenter / Assistant',
    department: 'Residential Infrastructure',
    category: 'Construction',
    location: 'Toronto, ON',
    salary: '$26.00 - $31.00 / hour',
    type: 'Full-time',
    description: 'We are looking for semi-skilled and skilled General Carpenters to join our residential housing project squads. Work involves framing, installing drywall, erecting wood frameworks, and general site readiness. High possibility of permanent residency pathways via Express Entry.',
    requirements: [
      'Minimum 3 years of carpentry or general construction experience',
      'Proficiency in utilizing woodworking power tools and reading basic blueprint schematics',
      'Valid provincial safety certifications (e.g. Working at Heights) or willingness to obtain',
      'Excellent physically active stance, motor coordination, and stamina',
      'High school diploma or vocational training is an asset'
    ],
    benefits: [
      'LMIA-backed 2-year employer-specific work permit processes',
      'Company-supplied high-grade power tools and complete safety gear (PPE)',
      'Overtime availability at 1.5x wage during peak seasons',
      'Active assistance with Provincial Nominee Program (OINP) documentation',
      'Relocation travel expense reimbursement up to $1,000 CAD'
    ],
    postedDate: '2026-06-04',
    isActive: true
  },
  {
    id: 'job-4',
    title: 'Food Service Cook',
    department: 'Kitchen Operations',
    category: 'Hospitality',
    location: 'Vancouver, BC',
    salary: '$19.00 - $22.50 / hour',
    type: 'Full-time',
    description: 'A bustling multi-cuisine family restaurant chain is hiring dedicated Cooks to prepare high-quality dishes, manage food preparations, ensure kitchen hygiene guidelines, and assist with inventory management. Experience in prep lines and fast-paced menus is crucial.',
    requirements: [
      'Minimum 2 years of professional commercial kitchen cook experience',
      'Completion of culinary arts program or secondary education equivalence',
      'FoodSafe Level 1 certificate (or international equivalent)',
      'Availability to work flexible evening, weekend, and holiday shifts',
      'Intermediate English fluency (CLB Level 5 minimum)'
    ],
    benefits: [
      'LMIA approval pre-obtained for selected candidates',
      'Complimentary high-quality duty meals and uniforms',
      'Equal split of staff tips pool ($3 - $5 extra per hour average)',
      'Sponsorship for British Columbia PNP skills immigration track',
      'Extended health care inclusions after 3 months of active duty'
    ],
    postedDate: '2026-06-05',
    isActive: true
  },
  {
    id: 'job-5',
    title: 'Senior Full-Stack Node/React Developer',
    department: 'Digital Systems & Tech',
    category: 'IT & Tech',
    location: 'Montreal, QC',
    salary: '$95,000 - $120,000 / year',
    type: 'Full-time',
    description: 'Our software subsidiary requires a Full-Stack developer proficient in React, Node.js, and PostgreSQL to expand our automated visa portal. This job qualifies for Global Talent Stream (GTS) fast-track processing (work-permit issuance in under 4 weeks).',
    requirements: [
      'Bachelor’s degree in Computer Science, Software Engineering, or equivalent experience',
      '5+ years of active software creation utilizing React, Node.js/TypeScript, and SQL database engines',
      'Strong architecture skills, RESTful and GraphQL API layout design, and Cloud exposure (GCP/AWS)',
      'Excellent remote communication and product ownership skills',
      'Bilingual proficiency in English and French is an incredible asset'
    ],
    benefits: [
      'Global Talent Stream LMIA (Express 10-day processing)',
      'Flexible hybrid work options (2 days work-from-home)',
      'Annual technical education index allowance and conference tickets',
      'Unlimited mental health professional allowances',
      'Shares option eligibility'
    ],
    postedDate: '2026-06-06',
    isActive: true
  }
];

// Seed initial employees
export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'emp-1',
    employeeId: 'WOW-CAN-031',
    fullName: 'Alejandro Gomez',
    fatherName: 'Roberto Gomez',
    motherName: 'Isabella Gomez',
    dateOfBirth: '1992-04-12',
    passportNumber: 'MX9821364',
    email: 'worker@wowmobile.ca', // Dedicated default worker log-in credentials
    phone: '+1 (587) 987-1234',
    address: '450 6 Ave SW, Calgary, AB T2P 0S2, Canada',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80',
    role: 'employee',
    createdAt: '2026-05-10',
    designation: 'Class 1 Driver',
    department: 'Transportation & Logistics'
  },
  {
    id: 'emp-2',
    employeeId: 'WOW-HR-001',
    fullName: 'Sarah Jenkins',
    fatherName: 'Arthur Jenkins',
    motherName: 'Eleanor Jenkins',
    dateOfBirth: '1985-09-24',
    passportNumber: 'CA1028374',
    email: 'admin@wowmobile.ca', // Dedicated default HR log-in credentials
    phone: '+1 (416) 555-0199',
    address: '80 Spadina Ave Suite 204, Toronto, ON M5V 2J4, Canada',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&q=80',
    role: 'hr',
    createdAt: '2026-01-15',
    designation: 'Senior HR Immigration Specialist',
    department: 'Human Resources'
  },
  {
    id: 'emp-3',
    employeeId: 'WOW-CAN-045',
    fullName: 'Yuki Tanaka',
    fatherName: 'Kenji Tanaka',
    motherName: 'Haru Tanaka',
    dateOfBirth: '1995-11-03',
    passportNumber: 'JP8872651',
    email: 'yuki.tanaka@wowmobile.ca',
    phone: '+1 (604) 333-0144',
    address: '1055 W Georgia St, Vancouver, BC V6E 3P3, Canada',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&q=80',
    role: 'employee',
    createdAt: '2026-05-20',
    designation: 'Food Service Cook',
    department: 'Kitchen Operations'
  }
];

// Seed initial visa records
export const INITIAL_VISA_RECORDS: VisaRecord[] = [
  {
    id: 'visa-rec-1',
    employeeId: 'WOW-CAN-031',
    employeeName: 'Alejandro Gomez',
    visaNumber: 'W871239611',
    country: 'Canada',
    issueDate: '2026-05-15',
    expiryDate: '2028-05-15',
    status: 'Approved',
    documents: [
      {
        id: 'doc-1',
        name: 'Passport Copy (Alejandro)',
        type: 'passport',
        fileName: 'Passport_Gomez_Alejandro.pdf',
        uploadedAt: '2026-05-11',
        fileSize: '2.4 MB',
        fileUrl: '#'
      },
      {
        id: 'doc-2',
        name: 'Canadian Work Visa (W871239611)',
        type: 'visa',
        fileName: 'Work_Permit_Visa_Alejandro_Gomez.pdf',
        uploadedAt: '2026-05-16',
        fileSize: '1.8 MB',
        fileUrl: '#'
      },
      {
        id: 'doc-3',
        name: 'Labour Market Impact Assessment (LMIA)',
        type: 'lmia',
        fileName: 'LMIA_Approved_TSD_2026.pdf',
        uploadedAt: '2026-05-12',
        fileSize: '3.1 MB',
        fileUrl: '#'
      },
      {
        id: 'doc-4',
        name: 'Validated Employment Contract',
        type: 'contract',
        fileName: 'Employment_Contract_WowMobile_Gomez.pdf',
        uploadedAt: '2026-05-12',
        fileSize: '1.2 MB',
        fileUrl: '#'
      }
    ]
  },
  {
    id: 'visa-rec-2',
    employeeId: 'WOW-CAN-045',
    employeeName: 'Yuki Tanaka',
    visaNumber: 'Pending',
    country: 'Canada',
    issueDate: 'Pending',
    expiryDate: 'Pending',
    status: 'Processing',
    documents: [
      {
        id: 'doc-5',
        name: 'Passport Scan (Yuki)',
        type: 'passport',
        fileName: 'Passport_Scan_Yuki_Tanaka.pdf',
        uploadedAt: '2026-05-21',
        fileSize: '1.9 MB',
        fileUrl: '#'
      },
      {
        id: 'doc-6',
        name: 'E-Medical Assessment Receipt',
        type: 'medical',
        fileName: 'EMED_Receipt_98823_Yuki_Tanaka.pdf',
        uploadedAt: '2026-05-25',
        fileSize: '950 KB',
        fileUrl: '#'
      },
      {
        id: 'doc-7',
        name: 'LMIA Approval Letter',
        type: 'lmia',
        fileName: 'LMIA_Approval_Chef_Yuki.pdf',
        uploadedAt: '2026-05-22',
        fileSize: '1.4 MB',
        fileUrl: '#'
      }
    ]
  }
];

// Seed initial job applications
export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Long-Haul Truck Driver (Class 1)',
    fullName: 'Andriy Kovalenko',
    email: 'andriy.k@gmail.com',
    phone: '+380 67 123 4567',
    passportNumber: 'UKR982713',
    country: 'Ukraine',
    resumeName: 'Andriy_Kovalenko_CDL_Resume.pdf',
    resumeSize: '340 KB',
    coverLetter: 'Dear Wow Mobile Team, I am writing to express my strong interest in the Class 1 Long-Haul Truck Driver position. I have over 6 years of experience driving heavy trailers across Western Europe. I hold a clean commercial driver abstract and am very keen on relocating and starting a career in beautiful Calgary, Canada. Thank you for considering my application.',
    status: 'Interview',
    appliedDate: '2026-06-05',
    notes: 'Speaks perfect functional English. Excellent commercial license score. Initial video interview scheduled for next Tuesday.'
  },
  {
    id: 'app-2',
    jobId: 'job-4',
    jobTitle: 'Food Service Cook',
    fullName: 'Siddharth Sharma',
    email: 'sid.cooks@yahoo.com',
    phone: '+91 98765 43210',
    passportNumber: 'IND102938',
    country: 'India',
    resumeName: 'Siddharth_Sharma_Culinary_CV.pdf',
    resumeSize: '412 KB',
    coverLetter: 'Hello HR Team, as an experienced tandoor and grill cook with a hospitality diploma from Delhi, I would be proud to serve customers in Vancouver. I am familiar with high-capacity restaurants and possess a valid FoodSafe equivalent certification.',
    status: 'Applied',
    appliedDate: '2026-06-07',
    notes: 'Resume under preliminary grading. Experience confirms tandoor expertise.'
  },
  {
    id: 'app-3',
    jobId: 'job-5',
    jobTitle: 'Senior Full-Stack Node/React Developer',
    fullName: 'Elena Rostova',
    email: 'elena.rostova@techy.net',
    phone: '+371 29 876 543',
    passportNumber: 'LV7132960',
    country: 'Latvia',
    resumeName: 'Elena_Rostova_FullStack_2026.pdf',
    resumeSize: '210 KB',
    coverLetter: 'I am excited about your Global Talent Stream role. I am a tech Lead with extensive expertise scaling Express, Node and React backends. I would love to build tools on the immigration and recruitment platform for Wow Mobile.',
    status: 'Offered',
    appliedDate: '2026-06-06',
    notes: 'Offered sent out under GTS fast track. Candidate accepted the salary bracket.'
  }
];

// Seed initial system notifications
export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    title: 'Work Visa Approved!',
    content: 'Fantastic news! Your Canadian Work Visa (W871239611) has been approved by IRCC. Documents are available in your portal.',
    type: 'success',
    date: '2026-05-16 10:00',
    isRead: false,
    userId: 'worker@wowmobile.ca'
  },
  {
    id: 'notif-2',
    title: 'Employment Contract Issued',
    content: 'Your employment contract has been issued. Please review, sign and re-upload the signed copy.',
    type: 'info',
    date: '2026-05-12 14:00',
    isRead: true,
    userId: 'worker@wowmobile.ca'
  },
  {
    id: 'notif-3',
    title: 'New Application Received',
    content: 'Andriy Kovalenko has applied for the Long-Haul Truck Driver (Class 1) position.',
    type: 'info',
    date: '2026-06-05 09:12',
    isRead: false,
    userId: 'admin@wowmobile.ca'
  },
  {
    id: 'notif-4',
    title: 'Urgent Action: Medical Review',
    content: 'Yuki Tanaka has uploaded medical documentation that requires HR authentication before LMIA submission.',
    type: 'warning',
    date: '2026-05-25 11:30',
    isRead: false,
    userId: 'admin@wowmobile.ca'
  }
];
