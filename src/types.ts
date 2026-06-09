/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EmployeeRole = 'employee' | 'hr';

export interface Employee {
  id: string; // matches auth user email/id
  employeeId: string; // e.g., WOW-2026-042
  fullName: string;
  fatherName: string;
  motherName: string;
  dateOfBirth: string;
  passportNumber: string;
  email: string;
  phone: string;
  address: string;
  photo: string; // Base64 or placeholder avatar
  role: EmployeeRole;
  createdAt: string;
  designation?: string;
  department?: string;
}

export interface VisaDocument {
  id: string;
  name: string;
  type: 'passport' | 'visa' | 'contract' | 'medical' | 'lmia' | 'other';
  fileName: string;
  uploadedAt: string;
  fileSize: string;
  fileUrl: string; // simulated data url
}

export interface VisaRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  visaNumber: string;
  country: string; // usually "Canada"
  issueDate: string;
  expiryDate: string;
  status: 'Applied' | 'Processing' | 'Approved' | 'Rejected' | 'Expired' | 'LMIA Issued' | 'Work Permit Draft' | 'Biometrics';
  documents: VisaDocument[];
}

export type JobCategory = 'Construction' | 'Hospitality' | 'IT & Tech' | 'Agriculture' | 'Healthcare' | 'Logistics' | 'Engineering';

export interface Job {
  id: string;
  title: string;
  department: string;
  category: JobCategory;
  location: string;
  salary: string;
  type: 'Full-time' | 'Contract' | 'Seasonal' | 'Temporary';
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
  isActive: boolean;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  passportNumber: string;
  country: string;
  resumeName: string;
  resumeContent?: string; // base64 simulated
  resumeSize: string;
  coverLetter: string;
  status: 'Applied' | 'Reviewing' | 'Interview' | 'Offered' | 'Visa Processing' | 'Hired' | 'Rejected';
  appliedDate: string;
  notes?: string;
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'success' | 'warning' | 'error';
  date: string;
  isRead: boolean;
  userId: string; // to whom it belongs
}
