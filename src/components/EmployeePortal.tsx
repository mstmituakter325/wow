/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { useApp } from '../AppContext';
import { VisaDocument } from '../types';
import { Download, Upload, CheckCircle2, AlertTriangle, ShieldCheck, User, FolderLock, LayoutDashboard, Bell, FileText, Plus, Trash2, Globe, HeartPulse, RefreshCw } from 'lucide-react';

export const EmployeePortal: React.FC = () => {
  const { currentUser, visaRecords, logout, uploadEmployeeDoc, deleteEmployeeDoc, notifications } = useApp();

  const [activeTab, setActiveTab] = useState<'dashboard' | 'documents' | 'profile'>('dashboard');
  
  // File Upload states
  const fileInputRef2 = useRef<HTMLInputElement>(null);
  const [upDocType, setUpDocType] = useState<import('../types').VisaDocument['type']>('other');
  const [upDocName, setUpDocName] = useState('');
  const [upSuccess, setUpSuccess] = useState('');
  const [upError, setUpError] = useState('');

  if (!currentUser) {
    return (
      <div className="p-16 text-center space-y-4">
        <AlertTriangle className="w-16 h-16 text-brand-red mx-auto" />
        <h3 className="font-display font-bold text-xl">Access Terminated</h3>
        <p className="text-gray-500">Please authenticate securely via Portal Sign In to review documents.</p>
      </div>
    );
  }

  // Find related Visa record matching general employee coordinates
  const relatedVisaRecord = visaRecords.find(v => v.employeeId === currentUser.employeeId) || {
    status: 'Applied',
    visaNumber: 'Awaiting',
    issueDate: 'Pending',
    expiryDate: 'Pending',
    documents: [] as VisaDocument[]
  };

  // Stepper checklist mapping for standard IRCC relocation checkpoints
  const steps = [
    { title: 'Job Application', desc: 'Pre-matching CV', status: 'done' },
    { title: 'HR Vetting & Interview', desc: 'Sponsorship grading', status: currentUser.designation && currentUser.designation !== 'Unassigned Position' ? 'done' : 'active' },
    { title: 'LMIA Issuance', desc: 'Employer approval', status: relatedVisaRecord.status !== 'Applied' ? 'done' : 'pending' },
    { title: 'Visa Filing (IRCC)', desc: 'Work Permit request', status: relatedVisaRecord.status === 'Approved' ? 'done' : (relatedVisaRecord.status === 'Processing' ? 'active' : 'pending') },
    { title: 'Visa Approved', desc: 'Maple entry visa issued', status: relatedVisaRecord.status === 'Approved' ? 'done' : 'pending' },
    { title: 'Relocation & Arrival', desc: 'Calgary/Toronto Settle', status: relatedVisaRecord.status === 'Approved' ? 'active' : 'pending' }
  ];

  // Load custom notifications for logged-in employee email
  const myNotifications = notifications.filter(n => n.userId === currentUser.email);

  const simulateDownload = (doc: VisaDocument) => {
    alert(`[Simulation] Downloading document: "${doc.name}" (${doc.fileName}) securely via TLS 1.3 verification.`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUpSuccess('');
    setUpError('');

    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fileSizeStr = (file.size / 1024).toFixed(0) + ' KB';
      
      const fileReader = new FileReader();
      fileReader.onload = () => {
        const base64Data = fileReader.result as string;
        
        // Dispatch to central context to trigger immediate HR sync!
        uploadEmployeeDoc(currentUser.employeeId, {
          name: upDocName || file.name.split('.')[0].replace(/_/g, ' '),
          type: upDocType,
          fileName: file.name,
          fileSize: fileSizeStr,
          fileUrl: base64Data
        });

        setUpSuccess(`Document "${file.name}" uploaded to secure locker.`);
        setUpDocName('');
        setTimeout(() => setUpSuccess(''), 3000);
      };
      fileReader.onerror = () => {
        setUpError('File encoding error. Please try again.');
        setTimeout(() => setUpError(''), 3000);
      };
      fileReader.readAsDataURL(file);
    }
  };

  const triggerFileBrowser = () => {
    if (!upDocName) {
      setUpError('Please enter a descriptive document name before picking a file.');
      return;
    }
    setUpError('');
    fileInputRef2.current?.click();
  };

  const handleDeleteFile = (docId: string) => {
    if (confirm('Are you absolutely sure you want to delete this document from your secure locker? This action is irreversible.')) {
      deleteEmployeeDoc(currentUser.employeeId, docId);
    }
  };

  return (
    <div className="bg-brand-gray min-h-screen font-sans text-brand-dark">
      {/* Upper header summary strip */}
      <div className="bg-white border-b border-gray-150 py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-4 text-left">
            <img 
              src={currentUser.photo} 
              alt={currentUser.fullName} 
              className="w-16 h-16 rounded-full object-cover border-2 border-brand-red shadow-md"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="font-display font-black text-2xl text-gray-900">{currentUser.fullName}</h1>
                <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  {currentUser.employeeId}
                </span>
              </div>
              <p className="text-gray-505 text-sm font-semibold">
                {currentUser.designation} ({currentUser.department})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-brand-red text-white shadow' 
                  : 'bg-white text-gray-600 hover:text-brand-red border border-gray-200'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Sponsorship Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('documents')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'documents' 
                  ? 'bg-brand-red text-white shadow' 
                  : 'bg-white text-gray-600 hover:text-brand-red border border-gray-200'
              }`}
              id="emp-tab-docs"
            >
              <FolderLock className="w-4 h-4" />
              <span>Document Locker ({relatedVisaRecord.documents.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'profile' 
                  ? 'bg-brand-red text-white shadow' 
                  : 'bg-white text-gray-600 hover:text-brand-red border border-gray-200'
              }`}
              id="emp-tab-profile"
            >
              <User className="w-4 h-4" />
              <span>Sponsor Profile Dossier</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Tab Layout */}
        <div className="lg:col-span-8 space-y-8 text-left">
          {activeTab === 'dashboard' && (
            <>
              {/* Stepper Status tracker */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
                <h3 className="font-display font-black text-lg text-gray-900 border-b border-gray-100 pb-3 flex items-center justify-between">
                  <span>Immigration Status Roadmap</span>
                  <span className="text-xs bg-red-50 text-brand-red px-2 py-0.5 rounded font-bold uppercase">
                    IRCC Compliance Pipeline
                  </span>
                </h3>

                <div className="relative border-l-2 border-slate-200 ml-4 space-y-8 py-2">
                  {steps.map((step, idx) => (
                    <div key={idx} className="relative pl-8">
                      {/* Step Indicator Dot */}
                      <div className={`absolute -left-[11px] top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        step.status === 'done' 
                          ? 'bg-emerald-500 border-emerald-500 text-white' 
                          : step.status === 'active' 
                          ? 'bg-white border-brand-red text-brand-red animate-pulse' 
                          : 'bg-white border-gray-200 text-gray-400'
                      }`}>
                        {step.status === 'done' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 fill-emerald-500" />
                        ) : (
                          <div className={`w-1.5 h-1.5 rounded-full ${step.status === 'active' ? 'bg-brand-red' : 'bg-gray-300'}`}></div>
                        )}
                      </div>

                      <div>
                        <h4 className={`text-sm font-bold ${
                          step.status === 'done' 
                            ? 'text-gray-950 line-through decoration-emerald-500/30' 
                            : step.status === 'active' 
                            ? 'text-brand-red font-extrabold' 
                            : 'text-gray-400'
                        }`}>
                          {step.title}
                        </h4>
                        <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visa credentials node */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Visual Canadian Visa Card */}
                <div className="bg-brand-dark text-white p-6 rounded-3xl border border-gray-800 relative overflow-hidden flex flex-col justify-between aspect-video shadow-lg">
                  {/* Backdrop maple leaf design */}
                  <div className="absolute right-4 bottom-4 opacity-10 pointer-events-none">
                    <svg className="w-32 h-32 fill-brand-red" viewBox="0 0 24 24">
                      <path d="M12 2l1.1 3.2 2.9-.6-1 2.9 3 .9-2.3 2 1.3 2.9-2.7-.9v6.7h-4V13.3l-2.7.9 1.3-2.9-2.3-2 3-.9-1-2.9 2.9.6L12 2z"/>
                    </svg>
                  </div>

                  <div className="flex justify-between items-start">
                    <div className="text-left">
                      <span className="text-[10px] uppercase font-black text-brand-red tracking-widest block font-display leading-tight">DEPARTMENT OF CITIZENSHIP</span>
                      <span className="text-xs text-gray-300 block">GOVERNMENT OF CANADA WORK PERMIT</span>
                    </div>
                    <span className="bg-red-950 border border-brand-red text-brand-red text-[10px] font-black px-2 py-0.5 rounded">
                      LMIA SPONSORED
                    </span>
                  </div>

                  <div className="text-left space-y-1">
                    <span className="text-[9px] uppercase text-gray-500 block">Specific Visa Number ID</span>
                    <span className="font-mono text-lg font-black text-gray-100 tracking-wider">
                      {relatedVisaRecord.visaNumber}
                    </span>
                  </div>

                  <div className="flex justify-between items-end border-t border-gray-800 pt-3">
                    <div className="text-left">
                      <span className="text-[8px] uppercase text-gray-500 block">Issue Date</span>
                      <span className="font-mono text-xs text-gray-300 font-bold">{relatedVisaRecord.issueDate}</span>
                    </div>
                    <div className="text-left">
                      <span className="text-[8px] uppercase text-gray-500 block">Expiry Date</span>
                      <span className="font-mono text-xs text-brand-red font-bold">{relatedVisaRecord.expiryDate}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[8px] uppercase text-gray-500 block">Status Code</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        relatedVisaRecord.status === 'Approved' 
                          ? 'bg-emerald-500/20 text-emerald-400' 
                          : relatedVisaRecord.status === 'Processing' 
                          ? 'bg-amber-500/20 text-amber-400 animate-pulse'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {relatedVisaRecord.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Relocation checklist guidelines */}
                <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm text-left flex flex-col justify-between">
                  <div className="space-y-4">
                    <h4 className="font-display font-black text-sm uppercase tracking-wider text-brand-red">Active Relocation Task list</h4>
                    <ul className="space-y-3 text-xs text-gray-650">
                      <li className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                        <span>Medical exam scan registered on file.</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                        <span>Canadian Employer contract signed & uploaded.</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        {relatedVisaRecord.status === 'Approved' ? (
                          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                        ) : (
                          <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0"></div>
                        )}
                        <span>Biometrics finger printing appointment completed.</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <div className="w-4 h-4 rounded-full border border-gray-300 shrink-0"></div>
                        <span>Airport shuttle pickup coordinated (Calgary/Toronto HQ).</span>
                      </li>
                    </ul>
                  </div>

                  <span className="block text-[10px] text-gray-400 border-t border-gray-100 pt-3 mt-4">
                    Require assistance? Email <span className="font-bold">contracts@wowmobile.ca</span>
                  </span>
                </div>
              </div>
            </>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-8">
              {/* Document List Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-4">
                  <div>
                    <h3 className="font-display font-black text-lg text-gray-950">Administrative Document Locker</h3>
                    <p className="text-xs text-gray-500">Secure storage for immigration audit logs, passport scans and contracts.</p>
                  </div>
                  <span className="text-xs bg-brand-red shadow-sm text-white px-3 py-1 rounded-xl font-bold flex items-center space-x-1 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Secure Encryption Active</span>
                  </span>
                </div>

                <div className="space-y-4">
                  {relatedVisaRecord.documents.length === 0 ? (
                    <div className="p-12 text-center text-gray-400 text-xs">
                      No documents currently archived in your secure repository.
                    </div>
                  ) : (
                    relatedVisaRecord.documents.map((doc) => (
                      <div 
                        key={doc.id} 
                        className="bg-gray-50 border border-gray-200 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-inner transition-shadow text-left"
                      >
                        <div className="flex items-center space-x-3.5">
                          <div className="bg-white p-2.5 rounded-xl border border-gray-150 text-brand-red shadow-sm">
                            <FileText className="w-6 h-6" />
                          </div>
                          <div>
                            <span className="block text-xs font-bold text-gray-800">{doc.name}</span>
                            <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-medium">
                              <span className="uppercase font-bold text-brand-red">{doc.type}</span>
                              <span>•</span>
                              <span>{doc.fileName}</span>
                              <span>•</span>
                              <span>{doc.fileSize}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 self-end sm:self-center">
                          <button
                            onClick={() => simulateDownload(doc)}
                            className="bg-white border border-gray-200 text-gray-700 p-2 rounded-xl text-xs font-bold hover:text-brand-red hover:border-brand-red-light hover:bg-red-50 flex items-center space-x-1.5 shadow-sm transition-all"
                            title="Download verified document file"
                          >
                            <Download className="w-4 h-4" />
                            <span>Download Securely</span>
                          </button>
                          
                          {/* Allow candidates to self-remove if not core visa files */}
                          {doc.type !== 'visa' && doc.type !== 'lmia' && (
                            <button
                              onClick={() => handleDeleteFile(doc.id)}
                              className="text-gray-405 hover:text-brand-red p-2 hover:bg-red-50 rounded-lg transition-all"
                              title="Delete from locker"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Upload Document Box */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
                <div>
                  <h4 className="font-display font-black text-md text-gray-950">Add Document to Locker</h4>
                  <p className="text-xs text-gray-500">Provide updated scans (DOB, Passports, or signed forms) matching CICC records.</p>
                </div>

                {upSuccess && (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-lg">
                    {upSuccess}
                  </div>
                )}

                {upError && (
                  <div className="bg-red-50 border border-red-200 text-brand-red text-xs p-3 rounded-lg font-semibold">
                    {upError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Descriptive File Name *</label>
                    <input
                      type="text"
                      required
                      value={upDocName}
                      onChange={(e) => setUpDocName(e.target.value)}
                      placeholder="E.g., Medical exam receipt Jane"
                      className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-brand-dark"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Document Tag Type</label>
                    <select
                      value={upDocType}
                      onChange={(e) => setUpDocType(e.target.value as any)}
                      className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-brand-dark font-medium"
                    >
                      <option value="passport">Passport Dossier Scan</option>
                      <option value="medical">E-Medical Assessment File</option>
                      <option value="contract">Signed Labor Contract</option>
                      <option value="other">Other Credentials</option>
                    </select>
                  </div>
                </div>

                <div>
                  <input
                    type="file"
                    ref={fileInputRef2}
                    onChange={handleFileUpload}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  />
                  <button
                    type="button"
                    onClick={triggerFileBrowser}
                    className="w-full border-2 border-dashed border-gray-200 hover:border-brand-red bg-gray-50 hover:bg-white py-10 rounded-2xl flex flex-col items-center justify-center space-y-2 transition-all cursor-pointer"
                  >
                    <Upload className="w-8 h-8 text-gray-400" />
                    <span className="text-xs font-bold text-gray-700">Select Document File (.PDF, .JPG, .PNG)</span>
                    <span className="text-[10px] text-gray-400">Secure uploads undergo SHA256 integrity inspection</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-gray-150 shadow-sm space-y-8">
              <div>
                <h3 className="font-display font-black text-lg text-gray-950">Structural Profile Information</h3>
                <p className="text-xs text-gray-505">Official candidate metrics on record with Immigration Canada.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Full Passport Name</span>
                  <span className="text-sm font-bold text-gray-800">{currentUser.fullName}</span>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Email Coordinate</span>
                  <span className="text-sm font-bold text-gray-800">{currentUser.email}</span>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Father Full Name</span>
                  <span className="text-sm font-bold text-gray-800">{currentUser.fatherName}</span>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Mother Full Name</span>
                  <span className="text-sm font-bold text-gray-800">{currentUser.motherName}</span>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Date of Birth (YYYY-MM-DD)</span>
                  <span className="text-sm font-bold text-gray-800">{currentUser.dateOfBirth}</span>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Passport Document ID</span>
                  <span className="text-sm font-bold text-gray-800">{currentUser.passportNumber}</span>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Primary Phone</span>
                  <span className="text-sm font-bold text-gray-800">{currentUser.phone}</span>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <span className="block text-[10px] uppercase text-gray-400 font-bold">Corporate Agency Assignment ID</span>
                  <span className="text-sm font-mono font-bold text-brand-red">{currentUser.employeeId}</span>
                </div>
              </div>

              <div className="border-b border-gray-100 pb-3">
                <span className="block text-[10px] uppercase text-gray-400 font-bold">Primary Residence Address</span>
                <span className="text-sm font-bold text-gray-800">{currentUser.address}</span>
              </div>

              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start space-x-3 text-amber-900">
                <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed">
                  <strong>Correction Notice:</strong> To edit core identity parameters (e.g., date of birth spelling or passport characters) you must dispatch a secure request with legal proof directly to the ombudsman at <strong>contracts@wowmobile.ca</strong> as mandated by CICC guidelines.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Side Widgets: Notifications & Activity Log */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Notifications Card */}
          <div className="bg-white p-6 rounded-3xl border border-gray-150 shadow-sm text-left space-y-4">
            <h3 className="font-display font-black text-md text-gray-950 flex items-center space-x-2 border-b border-gray-100 pb-3">
              <Bell className="w-4.5 h-4.5 text-brand-red" />
              <span>Direct Security Notices</span>
            </h3>

            <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
              {myNotifications.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-6">No direct notices issued to your file yet.</p>
              ) : (
                myNotifications.map((notif) => (
                  <div key={notif.id} className="p-3 bg-gray-50 border border-gray-100 rounded-xl space-y-1 block text-left">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-xs text-gray-800 leading-tight block">{notif.title}</span>
                      <span className="text-[8px] text-gray-400 font-mono whitespace-nowrap">{notif.date.split(' ')[0]}</span>
                    </div>
                    <p className="text-[11px] text-gray-550 leading-relaxed">
                      {notif.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Sponsoring Counselor contact widget */}
          <div className="bg-brand-dark text-white p-6 rounded-3xl text-left border border-gray-800 space-y-4">
            <h4 className="font-display font-medium text-xs text-brand-red uppercase tracking-wider">Your Assigned Caseworker</h4>
            <div className="flex items-center space-x-3">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&q=80" 
                alt="Sarah Jenkins" 
                className="w-11 h-11 rounded-full object-cover border border-white"
              />
              <div>
                <h5 className="text-sm font-bold text-gray-100">Sarah Jenkins, CHRP</h5>
                <span className="text-[10px] text-gray-400 font-bold block uppercase">Senior Director HR Placement</span>
              </div>
            </div>
            
            <p className="text-[11px] text-gray-400 leading-relaxed pt-2 border-t border-gray-800">
              Sarah supervises structural contracts, LMIA checks, and matching allocations. Direct inquiries are accepted during Eastern timezone hours.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
