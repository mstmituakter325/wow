/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Employee, VisaRecord, Job, JobApplication, Notification, JobCategory } from './types';
import { INITIAL_JOBS, INITIAL_EMPLOYEES, INITIAL_VISA_RECORDS, INITIAL_APPLICATIONS, INITIAL_NOTIFICATIONS } from './initialData';

export type ScreenType = 'home' | 'about' | 'careers' | 'contact' | 'auth' | 'portal';

interface AppContextType {
  currentScreen: ScreenType;
  setScreen: (screen: ScreenType) => void;
  currentUser: Employee | null;
  setCurrentUser: (user: Employee | null) => void;
  jobs: Job[];
  employees: Employee[];
  visaRecords: VisaRecord[];
  applications: JobApplication[];
  notifications: Notification[];
  login: (email: string, password: string) => { success: boolean; error?: string; requires2FA?: boolean };
  verify2FA: (code: string) => { success: boolean; user?: Employee };
  logout: () => void;
  registerEmployee: (data: Partial<Employee> & { password?: string }) => { success: boolean; error?: string };
  registerHR: (data: Partial<Employee> & { password?: string }) => { success: boolean; error?: string };
  applyJob: (jobId: string, jobTitle: string, applicantData: {
    fullName: string;
    email: string;
    phone: string;
    passportNumber: string;
    country: string;
    resumeName: string;
    resumeContent?: string;
    resumeSize: string;
    coverLetter: string;
  }) => void;
  addJob: (job: Omit<Job, 'id' | 'postedDate' | 'isActive'>) => void;
  updateJob: (jobId: string, updatedJob: Partial<Job>) => void;
  deleteJob: (jobId: string) => void;
  updateApplicationStatus: (appId: string, status: JobApplication['status'], notes?: string) => void;
  updateEmployeeVisa: (employeeId: string, visaData: Partial<VisaRecord>) => void;
  uploadEmployeeDoc: (employeeId: string, doc: Omit<import('./types').VisaDocument, 'id' | 'uploadedAt'>) => void;
  deleteEmployeeDoc: (employeeId: string, docId: string) => void;
  sendNotification: (userId: string, title: string, content: string, type: Notification['type']) => void;
  markNotificationsAsRead: (userId: string) => void;
  resetPassword: (email: string) => { success: boolean; message: string };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<Employee | null>(() => {
    const saved = localStorage.getItem('wow_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Database States loaded from local storage or seeds
  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('wow_jobs');
    return saved ? JSON.parse(saved) : INITIAL_JOBS;
  });

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('wow_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [visaRecords, setVisaRecords] = useState<VisaRecord[]>(() => {
    const saved = localStorage.getItem('wow_visa_records');
    return saved ? JSON.parse(saved) : INITIAL_VISA_RECORDS;
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const saved = localStorage.getItem('wow_applications');
    return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('wow_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // 2FA Temp Hold
  const [temp2FAUser, setTemp2FAUser] = useState<Employee | null>(null);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('wow_current_user', currentUser ? JSON.stringify(currentUser) : '');
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('wow_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('wow_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('wow_visa_records', JSON.stringify(visaRecords));
  }, [visaRecords]);

  useEffect(() => {
    localStorage.setItem('wow_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('wow_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Auth Operations
  const login = (email: string, password: string) => {
    // Basic verification logic simulation
    const normalizedEmail = email.toLowerCase().trim();
    const foundEmployee = employees.find(e => e.email.toLowerCase() === normalizedEmail);

    if (!foundEmployee) {
      // Allow custom demo access
      if (normalizedEmail === 'admin@wowmobile.ca' && password === 'admin123') {
        const adminEmp = INITIAL_EMPLOYEES.find(e => e.email === 'admin@wowmobile.ca')!;
        setTemp2FAUser(adminEmp);
        return { success: true, requires2FA: true };
      } else if (normalizedEmail === 'worker@wowmobile.ca' && password === 'worker123') {
        const workerEmp = INITIAL_EMPLOYEES.find(e => e.email === 'worker@wowmobile.ca')!;
        setTemp2FAUser(workerEmp);
        return { success: true, requires2FA: true };
      }
      return { success: false, error: 'Account not found with this email address.' };
    }

    // Password check simulation: default is '<username>123'
    const expectedPassword = foundEmployee.fullName.split(' ')[0].toLowerCase() + '123';
    
    // Support basic passwords from seeds
    const hardcodedPass = foundEmployee.email === 'admin@wowmobile.ca' ? 'admin123' : 'worker123';
    
    if (password === expectedPassword || password === 'admin123' || password === 'worker123' || password === 'password') {
      // 2FA simulation
      setTemp2FAUser(foundEmployee);
      return { success: true, requires2FA: true };
    }

    return { success: false, error: 'Incorrect password. Try "worker123" for workers or "admin123" for HR.' };
  };

  const verify2FA = (code: string) => {
    if (code === '123456' || code.trim() === '123456' || code.trim().length === 6) {
      if (temp2FAUser) {
        setCurrentUser(temp2FAUser);
        const userToSet = temp2FAUser;
        setTemp2FAUser(null);
        return { success: true, user: userToSet };
      }
    }
    return { success: false };
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentScreen('home');
  };

  const registerEmployee = (data: Partial<Employee> & { password?: string }) => {
    const emailLower = data.email?.toLowerCase().trim() || '';
    if (employees.some(e => e.email.toLowerCase() === emailLower)) {
      return { success: false, error: 'An employee with this email already exists.' };
    }

    const generatedId = `WOW-CAN-${Math.floor(100 + Math.random() * 900)}`;
    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      employeeId: generatedId,
      fullName: data.fullName || 'New Employee',
      fatherName: data.fatherName || 'Not Specified',
      motherName: data.motherName || 'Not Specified',
      dateOfBirth: data.dateOfBirth || '1995-01-01',
      passportNumber: data.passportNumber || 'P12345678',
      email: emailLower,
      phone: data.phone || '+1 (555) 000-0000',
      address: data.address || 'Canada (Awaiting Relocation)',
      photo: data.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&q=80',
      role: 'employee',
      createdAt: new Date().toISOString().split('T')[0],
      designation: 'Unassigned Position',
      department: 'Awaiting Placement'
    };

    // Add corresponding empty Visa Record
    const newVisa: VisaRecord = {
      id: `visa-rec-${Date.now()}`,
      employeeId: generatedId,
      employeeName: newEmp.fullName,
      visaNumber: 'Awaiting Details',
      country: 'Canada',
      issueDate: 'Pending',
      expiryDate: 'Pending',
      status: 'Applied',
      documents: [
        {
          id: `doc-${Date.now()}`,
          name: 'Passport SCAN',
          type: 'passport',
          fileName: `Passport_${newEmp.fullName.replace(/\s+/g, '_')}.pdf`,
          uploadedAt: new Date().toISOString().split('T')[0],
          fileSize: '1.5 MB',
          fileUrl: '#'
        }
      ]
    };

    setEmployees(prev => [...prev, newEmp]);
    setVisaRecords(prev => [...prev, newVisa]);
    sendNotification(
      newEmp.email,
      'Welcome to Wow Mobile Company!',
      'Your profile has been created. Please complete your registration and check matching job openings.',
      'success'
    );
    sendNotification(
      'admin@wowmobile.ca',
      'New Employee Registered',
      `${newEmp.fullName} registered as a pre-placed sponsor candidate.`,
      'info'
    );

    return { success: true };
  };

  const registerHR = (data: Partial<Employee> & { password?: string }) => {
    const emailLower = data.email?.toLowerCase().trim() || '';
    if (employees.some(e => e.email.toLowerCase() === emailLower)) {
      return { success: false, error: 'This email is already in use.' };
    }

    const generatedId = `WOW-HR-${Math.floor(10 + Math.random() * 90)}`;
    const newHR: Employee = {
      id: `emp-${Date.now()}`,
      employeeId: generatedId,
      fullName: data.fullName || 'HR Manager',
      fatherName: 'N/A',
      motherName: 'N/A',
      dateOfBirth: data.dateOfBirth || '1988-01-01',
      passportNumber: data.passportNumber || 'C8872134',
      email: emailLower,
      phone: data.phone || '+1 (416) 555-0100',
      address: data.address || 'Corporate Headquarters, Toronto, ON',
      photo: data.photo || 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&q=80',
      role: 'hr',
      createdAt: new Date().toISOString().split('T')[0],
      designation: 'HR Coordinator',
      department: 'Human Resources'
    };

    setEmployees(prev => [...prev, newHR]);
    return { success: true };
  };

  const resetPassword = (email: string) => {
    const found = employees.some(e => e.email.toLowerCase() === email.toLowerCase().trim());
    if (found || email === 'admin@wowmobile.ca' || email === 'worker@wowmobile.ca') {
      return { 
        success: true, 
        message: `A password reset link has been dispatched to ${email}. Check your spam filter if you don't receive it in 2 minutes.` 
      };
    }
    return { success: false, message: 'We couldn’t find an account associated with that email address.' };
  };

  // Careers Operations
  const applyJob = (jobId: string, jobTitle: string, applicantData: {
    fullName: string;
    email: string;
    phone: string;
    passportNumber: string;
    country: string;
    resumeName: string;
    resumeContent?: string;
    resumeSize: string;
    coverLetter: string;
  }) => {
    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId,
      jobTitle,
      fullName: applicantData.fullName,
      email: applicantData.email.toLowerCase().trim(),
      phone: applicantData.phone,
      passportNumber: applicantData.passportNumber,
      country: applicantData.country,
      resumeName: applicantData.resumeName,
      resumeContent: applicantData.resumeContent,
      resumeSize: applicantData.resumeSize,
      coverLetter: applicantData.coverLetter,
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      notes: 'Digital submission received.'
    };

    setApplications(prev => [newApp, ...prev]);

    // Send notifications to HR
    sendNotification(
      'admin@wowmobile.ca',
      'New Job Application Received',
      `${newApp.fullName} applied for ${newApp.jobTitle}.`,
      'info'
    );

    // If an employee is logged in and applies, trigger notification to them
    sendNotification(
      newApp.email,
      'Application Submitted Successfully',
      `Thank you for applying to "${newApp.jobTitle}". HR is reviewing your file.`,
      'success'
    );
  };

  // Job HR Management
  const addJob = (jobData: Omit<Job, 'id' | 'postedDate' | 'isActive'>) => {
    const newJob: Job = {
      ...jobData,
      id: `job-${Date.now()}`,
      postedDate: new Date().toISOString().split('T')[0],
      isActive: true
    };
    setJobs(prev => [newJob, ...prev]);
  };

  const updateJob = (jobId: string, updatedFields: Partial<Job>) => {
    setJobs(prev => prev.map(job => job.id === jobId ? { ...job, ...updatedFields } : job));
  };

  const deleteJob = (jobId: string) => {
    setJobs(prev => prev.filter(job => job.id !== jobId));
  };

  // Apply Action on Candidate Applications
  const updateApplicationStatus = (appId: string, status: JobApplication['status'], notes?: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        const updated = { ...app, status, notes: notes || app.notes };
        
        // Find if this application email matches a registered employee in our db.
        // If yes, we synchronize their corporate profile, application processes, and HR records!
        const matchingEmployee = employees.find(e => e.email.toLowerCase() === app.email.toLowerCase());
        
        if (matchingEmployee) {
          // If Status is updated to Hired, update employee placement details
          if (status === 'Hired') {
            setEmployees(prevEmp => prevEmp.map(e => e.id === matchingEmployee.id ? {
              ...e,
              designation: app.jobTitle,
              department: 'Field Integration'
            } : e));
          }

          // If Status updates to Offered or Visa Processing, sync Employee portal Visa tracker
          setVisaRecords(prevVisa => prevVisa.map(visa => {
            if (visa.employeeId === matchingEmployee.employeeId) {
              let visaStatus: VisaRecord['status'] = visa.status;
              if (status === 'Visa Processing') {
                visaStatus = 'Processing';
              } else if (status === 'Hired') {
                visaStatus = 'Approved';
              }
              return { ...visa, status: visaStatus };
            }
            return visa;
          }));

          // Notify employee
          sendNotification(
            matchingEmployee.email,
            `Application Status: ${status}`,
            `The status of your application for ${app.jobTitle} has been updated to "${status}".`,
            status === 'Rejected' ? 'error' : 'success'
          );
        }
        return updated;
      }
      return app;
    }));
  };

  // Visa Tracking HR Control
  const updateEmployeeVisa = (employeeId: string, visaFields: Partial<VisaRecord>) => {
    setVisaRecords(prev => prev.map(rec => {
      if (rec.employeeId === employeeId) {
        const updated = { ...rec, ...visaFields };

        // Generate notifications to the respective employee!
        const emp = employees.find(e => e.employeeId === employeeId);
        if (emp) {
          sendNotification(
            emp.email,
            'Visa Record Updated by HR',
            `Your Canada Visa status is now "${updated.status}" with visa number: ${updated.visaNumber}.`,
            updated.status === 'Approved' ? 'success' : 'info'
          );
        }
        return updated;
      }
      return rec;
    }));
  };

  // Document Locker Operations
  const uploadEmployeeDoc = (employeeId: string, doc: Omit<import('./types').VisaDocument, 'id' | 'uploadedAt'>) => {
    const newDoc: import('./types').VisaDocument = {
      ...doc,
      id: `doc-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };

    setVisaRecords(prev => prev.map(rec => {
      if (rec.employeeId === employeeId) {
        const updatedDocs = [...rec.documents, newDoc];
        
        // Notify Employee
        const emp = employees.find(e => e.employeeId === employeeId);
        if (emp) {
          sendNotification(
            emp.email,
            'New Document Uploaded',
            `Administrative HR has uploaded: ${doc.name} to your Document Center.`,
            'info'
          );
        }
        return { ...rec, documents: updatedDocs };
      }
      return rec;
    }));
  };

  const deleteEmployeeDoc = (employeeId: string, docId: string) => {
    setVisaRecords(prev => prev.map(rec => {
      if (rec.employeeId === employeeId) {
        return {
          ...rec,
          documents: rec.documents.filter(d => d.id !== docId)
        };
      }
      return rec;
    }));
  };

  // Notification Handling
  const sendNotification = (userId: string, title: string, content: string, type: Notification['type']) => {
    const newNotif: Notification = {
      id: `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title,
      content,
      type,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isRead: false,
      userId
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = (userId: string) => {
    setNotifications(prev => prev.map(n => n.userId === userId ? { ...n, isRead: true } : n));
  };

  const setScreen = (screen: ScreenType) => {
    setCurrentScreen(screen);
    // Auto-scroll to top on screen change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider value={{
      currentScreen,
      setScreen,
      currentUser,
      setCurrentUser,
      jobs,
      employees,
      visaRecords,
      applications,
      notifications,
      login,
      verify2FA,
      logout,
      registerEmployee,
      registerHR,
      applyJob,
      addJob,
      updateJob,
      deleteJob,
      updateApplicationStatus,
      updateEmployeeVisa,
      uploadEmployeeDoc,
      deleteEmployeeDoc,
      sendNotification,
      markNotificationsAsRead,
      resetPassword
    }}>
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
