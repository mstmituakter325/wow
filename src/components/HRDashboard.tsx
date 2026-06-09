/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Job, JobApplication, Employee, VisaRecord, JobCategory } from '../types';
import { Briefcase, Users, FileLock2, BarChart3, Plus, Edit, Trash, Check, X, ShieldAlert, ArrowRightCircle, Search, Mail, Download, Phone, UserCheck, Calendar, MapPin, Upload } from 'lucide-react';

export const HRDashboard: React.FC = () => {
  const { 
    currentUser, jobs, employees, visaRecords, applications, 
    addJob, updateJob, deleteJob, updateApplicationStatus, 
    updateEmployeeVisa, uploadEmployeeDoc
  } = useApp();

  // Selected administrative sub-tab
  const [panelTab, setPanelTab] = useState<'analytics' | 'jobs' | 'candidates' | 'employees'>('analytics');

  // Search/Filters states
  const [candidateSearch, setCandidateSearch] = useState('');
  const [candidateStatusFilter, setCandidateStatusFilter] = useState('All');
  const [employeeSearch, setEmployeeSearch] = useState('');

  // Add/Edit Job Modal state
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  
  // Job Form fields
  const [jTitle, setJTitle] = useState('');
  const [jDept, setJDept] = useState('');
  const [jCategory, setJCategory] = useState<JobCategory>('Construction');
  const [jLoc, setJLoc] = useState('');
  const [jSalary, setJSalary] = useState('');
  const [jType, setJType] = useState<'Full-time' | 'Contract' | 'Seasonal' | 'Temporary'>('Full-time');
  const [jDesc, setJDesc] = useState('');
  const [jReqStr, setJReqStr] = useState(''); // comma separated or newline
  const [jBenStr, setJBenStr] = useState(''); // comma separated or newline

  // Candidates Review overlay state
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);
  const [hrNotes, setHrNotes] = useState('');

  // Employees Visa tracking panel state
  const [selectedEmp, setSelectedEmp] = useState<Employee | null>(null);
  const [empVisaNumber, setEmpVisaNumber] = useState('');
  const [empVisaStatus, setEmpVisaStatus] = useState<VisaRecord['status']>('Applied');
  const [empIssueDate, setEmpIssueDate] = useState('');
  const [empExpiryDate, setEmpExpiryDate] = useState('');
  const [adminDocName, setAdminDocName] = useState('');
  const [adminDocType, setAdminDocType] = useState<import('../types').VisaDocument['type']>('lmia');
  const [docUploadFeedback, setDocUploadFeedback] = useState('');

  // Make sure HR user is validated
  if (!currentUser || currentUser.role !== 'hr') {
    return (
      <div className="p-16 text-center space-y-4 font-sans">
        <ShieldAlert className="w-16 h-16 text-brand-red mx-auto" />
        <h3 className="font-display font-bold text-xl">Administrative Authorization Failed</h3>
        <p className="text-gray-500">Only authorized CHRP immigration counselors have access details for this system.</p>
      </div>
    );
  }

  // --- Analytical Calculations ---
  const totalOpenJobs = jobs.filter(j => j.isActive).length;
  const totalCandidates = applications.length;
  const processingVisasCount = visaRecords.filter(v => v.status === 'Processing' || v.status === 'Applied').length;
  const approvedVisasCount = visaRecords.filter(v => v.status === 'Approved').length;

  // Aggregate application countries for SVG Bar chart
  const countryCounts: { [key: string]: number } = {};
  applications.forEach(a => {
    countryCounts[a.country] = (countryCounts[a.country] || 0) + 1;
  });
  // fallback placeholders if empty
  const graphCountries = Object.keys(countryCounts).length > 0 
    ? Object.entries(countryCounts).map(([name, count]) => ({ name, count }))
    : [
        { name: 'Ukraine', count: 4 },
        { name: 'Mexico', count: 3 },
        { name: 'Latvia', count: 2 },
        { name: 'India', count: 5 },
        { name: 'Jamaica', count: 2 }
      ];

  const maxCountVal = Math.max(...graphCountries.map(g => g.count), 1);

  // Sector breakdown of open roles
  const sectorCounts: { [key: string]: number } = {};
  jobs.forEach(j => {
    sectorCounts[j.category] = (sectorCounts[j.category] || 0) + 1;
  });

  // --- CRUD Job posts ---
  const openJobModal = (job: Job | null = null) => {
    if (job) {
      setEditingJob(job);
      setJTitle(job.title);
      setJDept(job.department);
      setJCategory(job.category);
      setJLoc(job.location);
      setJSalary(job.salary);
      setJType(job.type);
      setJDesc(job.description);
      setJReqStr(job.requirements.join('\n'));
      setJBenStr(job.benefits.join('\n'));
    } else {
      setEditingJob(null);
      setJTitle('');
      setJDept('Operations');
      setJCategory('Construction');
      setJLoc('Toronto, ON');
      setJSalary('$25.00 / hour');
      setJType('Full-time');
      setJDesc('');
      setJReqStr('');
      setJBenStr('');
    }
    setJobModalOpen(true);
  };

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jTitle || !jDesc || !jLoc) return;

    const requirements = jReqStr.split('\n').map(r => r.trim()).filter(r => r.length > 0);
    const benefits = jBenStr.split('\n').map(b => b.trim()).filter(b => b.length > 0);

    if (editingJob) {
      updateJob(editingJob.id, {
        title: jTitle,
        department: jDept,
        category: jCategory,
        location: jLoc,
        salary: jSalary,
        type: jType,
        description: jDesc,
        requirements,
        benefits
      });
    } else {
      addJob({
        title: jTitle,
        department: jDept,
        category: jCategory,
        location: jLoc,
        salary: jSalary,
        type: jType,
        description: jDesc,
        requirements,
        benefits
      });
    }
    setJobModalOpen(false);
  };

  const handleDeleteJob = (id: string) => {
    if (confirm('Are you certain you want to delete this job posting? Candidates will no longer see it on the careers catalog.')) {
      deleteJob(id);
    }
  };

  // --- Candidates Actions ---
  const handleModifyCandidateStatus = (status: JobApplication['status']) => {
    if (selectedApp) {
      updateApplicationStatus(selectedApp.id, status, hrNotes);
      // Synchronize active detail modal
      setSelectedApp(prev => prev ? { ...prev, status, notes: hrNotes } : null);
      setHrNotes('');
      alert(`Candidate status updated to "${status}".`);
    }
  };

  // --- Employees Dossiers ---
  const handleSelectEmployee = (emp: Employee) => {
    setSelectedEmp(emp);
    const visa = visaRecords.find(v => v.employeeId === emp.employeeId);
    if (visa) {
      setEmpVisaNumber(visa.visaNumber);
      setEmpVisaStatus(visa.status);
      setEmpIssueDate(visa.issueDate);
      setEmpExpiryDate(visa.expiryDate);
    } else {
      setEmpVisaNumber('Awaiting Details');
      setEmpVisaStatus('Applied');
      setEmpIssueDate('Pending');
      setEmpExpiryDate('Pending');
    }
    setAdminDocName('');
    setDocUploadFeedback('');
  };

  const handleUpdateVisaDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmp) return;

    updateEmployeeVisa(selectedEmp.employeeId, {
      visaNumber: empVisaNumber,
      status: empVisaStatus,
      issueDate: empIssueDate,
      expiryDate: empExpiryDate
    });

    alert(`Visa Record for employee ID "${selectedEmp.employeeId}" updated. Email tracking notification issued.`);
  };

  const handleAdminDocUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDocUploadFeedback('');
    if (!selectedEmp) return;

    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const fileSizeStr = (file.size / 1024).toFixed(0) + ' KB';

      const fileReader = new FileReader();
      fileReader.onload = () => {
        const base64Data = fileReader.result as string;

        uploadEmployeeDoc(selectedEmp.employeeId, {
          name: adminDocName || `Admin ${adminDocType.toUpperCase()} file`,
          type: adminDocType,
          fileName: file.name,
          fileSize: fileSizeStr,
          fileUrl: base64Data
        });

        setDocUploadFeedback(`Successfully uploaded "${file.name}" to employee's secure locker.`);
        setAdminDocName('');
      };
      fileReader.readAsDataURL(file);
    }
  };

  // Filter application arrays
  const filteredApps = applications.filter(app => {
    const matchesSearch = app.fullName.toLowerCase().includes(candidateSearch.toLowerCase()) || 
                          app.jobTitle.toLowerCase().includes(candidateSearch.toLowerCase()) ||
                          app.country.toLowerCase().includes(candidateSearch.toLowerCase());
    const matchesStatus = candidateStatusFilter === 'All' || app.status === candidateStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filter employee list
  const filteredEmployees = employees.filter(emp => {
    return emp.fullName.toLowerCase().includes(employeeSearch.toLowerCase()) ||
           emp.employeeId.toLowerCase().includes(employeeSearch.toLowerCase()) ||
           emp.designation?.toLowerCase().includes(employeeSearch.toLowerCase());
  });

  return (
    <div className="bg-brand-gray min-h-screen font-sans text-brand-dark">
      
      {/* Top dashboard summary header */}
      <div className="bg-white border-b border-gray-150 py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <span className="text-xs font-black tracking-widest text-brand-red uppercase">Corporate Portal Guard</span>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-gray-900">Wow Sponsoring Services Administrator</h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setPanelTab('analytics')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                panelTab === 'analytics' ? 'bg-brand-red text-white shadow' : 'bg-white text-gray-600 hover:text-brand-red border border-gray-200'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Real-Time Reports</span>
            </button>
            <button
              onClick={() => setPanelTab('jobs')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                panelTab === 'jobs' ? 'bg-brand-red text-white shadow' : 'bg-white text-gray-600 hover:text-brand-red border border-gray-200'
              }`}
              id="admin-tab-jobs"
            >
              <Briefcase className="w-4 h-4" />
              <span>Sponsor Openings ({jobs.length})</span>
            </button>
            <button
              onClick={() => setPanelTab('candidates')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                panelTab === 'candidates' ? 'bg-brand-red text-white shadow' : 'bg-white text-gray-600 hover:text-brand-red border border-gray-200'
              }`}
              id="admin-tab-candidates"
            >
              <Users className="w-4 h-4" />
              <span>Review Candidates ({applications.length})</span>
            </button>
            <button
              onClick={() => setPanelTab('employees')}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-2 transition-all ${
                panelTab === 'employees' ? 'bg-brand-red text-white shadow' : 'bg-white text-gray-600 hover:text-brand-red border border-gray-200'
              }`}
              id="admin-tab-employees"
            >
              <FileLock2 className="w-4 h-4" />
              <span>Sponsor Employees ({employees.length})</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* TAB 1: ANALYTICS & OVERVIEW */}
        {panelTab === 'analytics' && (
          <div className="space-y-10 text-left">
            {/* KPI grid counts */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-2">
                <span className="block text-xs uppercase text-gray-400 font-bold">Approved Vacancies</span>
                <span className="block font-display font-black text-3xl text-brand-red">{totalOpenJobs}</span>
                <p className="text-[11px] text-gray-500">Currently published under LMIA matching quotas</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-2">
                <span className="block text-xs uppercase text-gray-400 font-bold">Candidates Active</span>
                <span className="block font-display font-black text-3xl text-gray-950">{totalCandidates}</span>
                <p className="text-[11px] text-gray-500">Foreign files awaiting preliminary pre-screen Zoom schedules</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-2">
                <span className="block text-xs uppercase text-gray-400 font-bold">Visa Processing Rate</span>
                <span className="block font-display font-black text-3xl text-amber-600">{processingVisasCount}</span>
                <p className="text-[11px] text-gray-500">Dossiers undergoing structural IRCC assessment audits</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-2">
                <span className="block text-xs uppercase text-gray-400 font-bold">Settled Immigrants</span>
                <span className="block font-display font-black text-3xl text-emerald-600">{approvedVisasCount}</span>
                <p className="text-[11px] text-gray-500">Candidates with activated, valid work permits arrived</p>
              </div>
            </div>

            {/* Graphs grids */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Application by Country (Visual SVG Bar Chart) */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
                <div>
                  <h3 className="font-display font-black text-md text-gray-950">Candidate Source Channels</h3>
                  <p className="text-xs text-gray-550">Breakdown of visa files classified according to issuer citizen country.</p>
                </div>

                {/* SVG layout representing structural chart values */}
                <div className="space-y-4">
                  {graphCountries.map((country, idx) => {
                    const percent = Math.max(12, (country.count / maxCountVal) * 100);
                    return (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold text-gray-700">
                          <span>{country.name}</span>
                          <span className="text-brand-red font-mono">{country.count} file(s)</span>
                        </div>
                        <div className="w-full bg-gray-100 h-6.5 rounded-md overflow-hidden relative border border-gray-200">
                          <div 
                            style={{ width: `${percent}%` }}
                            className="bg-brand-red/90 h-full rounded-r transition-all duration-300 flex items-center justify-end px-2"
                          >
                            <span className="text-[9px] font-bold text-white uppercase tracking-wider font-mono">
                              {percent.toFixed(0)}%
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sponsoring Sectors with Openings */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm space-y-6">
                <div>
                  <h3 className="font-display font-black text-md text-gray-950">Recruitment Sectors (Quotas)</h3>
                  <p className="text-xs text-gray-550">Open LMIA vacancies categorized according to Canadian NOC segments.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {Object.entries(sectorCounts).map(([cat, count], idx) => (
                    <div key={idx} className="bg-gray-50 border border-gray-200 p-4 rounded-2xl text-left space-y-1">
                      <span className="block text-[9px] text-gray-400 font-black uppercase">Sector Group</span>
                      <h4 className="font-bold text-xs truncate text-gray-800">{cat}</h4>
                      <span className="block text-2xl font-display font-black text-brand-red font-mono">{count}</span>
                    </div>
                  ))}
                </div>

                {/* HR Compliance Alert */}
                <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs text-amber-800 flex items-start space-x-2">
                  <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>CICC Audit Notice:</strong> Every structural record published above undergoes active evaluation by authorized immigration specialists to satisfy Provincial PNP and LMIA audits automatically.
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE JOBS */}
        {panelTab === 'jobs' && (
          <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display font-extrabold text-xl text-gray-900">Canadian Sponsoring Vacancies</h2>
                <p className="text-xs text-gray-500">Edit, activate or post newly LMIA-backed employment vacancies.</p>
              </div>

              <button
                onClick={() => openJobModal(null)}
                className="bg-brand-red hover:bg-brand-red-dark text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow flex items-center space-x-2 self-start"
                id="btn-add-job"
              >
                <Plus className="w-4 h-4" />
                <span>Create Job Listing</span>
              </button>
            </div>

            <div className="bg-white border border-gray-150 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-[10px] text-gray-400 uppercase font-black uppercase tracking-wider">
                      <th className="p-4 pl-6">Job Specification</th>
                      <th className="p-4">NOC Category</th>
                      <th className="p-4">Location</th>
                      <th className="p-4">Salary Scope</th>
                      <th className="p-4">Sponsor Type</th>
                      <th className="p-4 pr-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs sm:text-sm divide-y divide-gray-100">
                    {jobs.map((job) => (
                      <tr key={job.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-4 pl-6">
                          <div>
                            <span className="font-bold text-gray-800 block text-xs sm:text-sm">{job.title}</span>
                            <span className="text-[10px] text-gray-500 block">{job.department}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="bg-red-50 text-brand-red text-[10px] font-bold px-2 py-0.5 rounded">
                            {job.category}
                          </span>
                        </td>
                        <td className="p-4 text-gray-600 font-semibold">{job.location}</td>
                        <td className="p-4 font-mono text-gray-700 font-medium">{job.salary}</td>
                        <td className="p-4 text-gray-500 font-medium">{job.type}</td>
                        <td className="p-4 pr-6 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => openJobModal(job)}
                              className="text-gray-400 hover:text-brand-red p-2 hover:bg-red-50 rounded-lg transition-all"
                              title="Modify vacancy specifications"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteJob(job.id)}
                              className="text-gray-405 hover:text-brand-red p-2 hover:bg-red-50 rounded-lg transition-all"
                              title="Delete vacancy post"
                            >
                              <Trash className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MANAGE CANDIDATES */}
        {panelTab === 'candidates' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="font-display font-extrabold text-xl text-gray-900">Foreign Job Applications</h2>
              <p className="text-xs text-gray-500">Evaluate, pre-screen, schedule interviews, and issue structured offers.</p>
            </div>

            {/* Candidate Search and filters */}
            <div className="bg-white p-4 rounded-2xl border border-gray-150 flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
                <input
                  type="text"
                  value={candidateSearch}
                  onChange={(e) => setCandidateSearch(e.target.value)}
                  placeholder="Filter by candidate passport name, job, or origin country..."
                  className="w-full bg-gray-50 border border-gray-200 pl-10 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                  id="admin-search-candidates"
                />
              </div>

              <div className="w-full sm:w-48">
                <select
                  value={candidateStatusFilter}
                  onChange={(e) => setCandidateStatusFilter(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800 font-semibold"
                >
                  <option value="All">Status: All</option>
                  <option value="Applied">Applied</option>
                  <option value="Reviewing">Reviewing</option>
                  <option value="Interview">Interview</option>
                  <option value="Offered">Offered</option>
                  <option value="Visa Processing">Visa Processing</option>
                  <option value="Hired">Hired</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Applications List */}
              <div className="lg:col-span-7 space-y-4">
                {filteredApps.length === 0 ? (
                  <div className="bg-white p-12 text-center text-gray-400 text-xs rounded-2xl border border-gray-150">
                    No applications currently matched under these search metrics.
                  </div>
                ) : (
                  filteredApps.map((app) => (
                    <div 
                      key={app.id}
                      onClick={() => {
                        setSelectedApp(app);
                        setHrNotes(app.notes || '');
                      }}
                      className={`p-5 rounded-2xl border transition-all text-left block cursor-pointer ${
                        selectedApp?.id === app.id 
                          ? 'bg-red-50/20 border-brand-red ring-1 ring-brand-red/10' 
                          : 'bg-white border-gray-150 hover:bg-gray-50/50'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-bold text-gray-900 text-sm sm:text-base">{app.fullName}</span>
                            <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded border border-gray-200 text-gray-500 font-semibold">
                              {app.country}
                            </span>
                          </div>
                          
                          <span className="block text-xs font-semibold text-gray-700 mt-1">
                            Applied: {app.jobTitle}
                          </span>
                          <span className="text-[10px] text-gray-400 block mt-0.5">Submitted: {app.appliedDate}</span>
                        </div>

                        <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded uppercase tracking-wider shadow-sm ${
                          app.status === 'Hired' ? 'bg-emerald-100 text-emerald-800' :
                          app.status === 'Rejected' ? 'bg-red-100 text-brand-red' :
                          app.status === 'Offered' ? 'bg-purple-100 text-purple-800' :
                          app.status === 'Visa Processing' ? 'bg-amber-100 text-amber-800 animate-pulse' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Application Details Controls Side Drawer */}
              <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm text-left">
                {selectedApp ? (
                  <div className="space-y-6">
                    <div className="border-b border-gray-100 pb-4">
                      <span className="text-[10px] text-brand-red uppercase font-black block">Application Dossier</span>
                      <h3 className="font-display font-extrabold text-xl text-gray-950 mt-1">{selectedApp.fullName}</h3>
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500 font-semibold mt-2">
                        <span className="flex items-center"><Mail className="w-3.5 h-3.5 text-gray-400 mr-1" /> {selectedApp.email}</span>
                        <span className="flex items-center"><Phone className="w-3.5 h-3.5 text-gray-400 mr-1" /> {selectedApp.phone}</span>
                        <span>Passport: {selectedApp.passportNumber}</span>
                        <span>Origin: {selectedApp.country}</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      <h4 className="font-bold text-gray-700 uppercase">Cover Letter / Submission Text</h4>
                      <p className="bg-gray-50 p-3 rounded-xl border border-gray-150 leading-relaxed max-h-36 overflow-y-auto text-gray-650 italic">
                        "{selectedApp.coverLetter}"
                      </p>
                    </div>

                    {/* Resume download container */}
                    <div className="bg-red-955 border border-brand-red-light p-3.5 rounded-xl flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className="bg-white p-2 border border-brand-red-light rounded text-brand-red">
                          <Plus className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-gray-800 truncate max-w-[150px]">{selectedApp.resumeName}</span>
                          <span className="block text-[10px] text-gray-400">{selectedApp.resumeSize}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => alert(`[Simulation] Downloading CV: "${selectedApp.resumeName}"`)}
                        className="bg-brand-red hover:bg-brand-red-dark text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5 mr-1" />
                        <span>Download CV</span>
                      </button>
                    </div>

                    {/* Add Review Notes */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-gray-500 uppercase">CAS WORKER REVIEW NOTES</label>
                      <textarea
                        rows={3}
                        value={hrNotes}
                        onChange={(e) => setHrNotes(e.target.value)}
                        placeholder="Note trade test score, English CLB level, or matching LMIA slot coordinates..."
                        className="w-full bg-gray-55 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                        id="candidate-review-notes"
                      />
                    </div>

                    {/* Interactive transition buttons */}
                    <div className="space-y-2 pt-2 border-t border-gray-100">
                      <span className="block text-[10px] text-gray-400 font-bold uppercase">SET STEP COMPLIANCE CODES</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleModifyCandidateStatus('Reviewing')}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg text-xs font-bold font-semibold transition"
                        >
                          Mark: Reviewing
                        </button>
                        <button
                          onClick={() => handleModifyCandidateStatus('Interview')}
                          className="bg-blue-50 hover:bg-blue-100 text-blue-700 py-2 rounded-lg text-xs font-bold transition font-semibold"
                        >
                          Mark: Schedule Interview
                        </button>
                        <button
                          onClick={() => handleModifyCandidateStatus('Offered')}
                          className="bg-purple-50 hover:bg-purple-100 text-purple-700 py-2 rounded-lg text-xs font-bold transition font-semibold"
                        >
                          Send Corporate Offer
                        </button>
                        <button
                          onClick={() => handleModifyCandidateStatus('Visa Processing')}
                          className="bg-amber-50 hover:bg-amber-100 text-amber-700 py-2 rounded-lg text-xs font-bold transition font-semibold"
                        >
                          Lock: Visa Filing
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          onClick={() => handleModifyCandidateStatus('Hired')}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-1"
                        >
                          <Check className="w-4.5 h-4.5" />
                          <span>Approve & Hire</span>
                        </button>
                        <button
                          onClick={() => handleModifyCandidateStatus('Rejected')}
                          className="bg-red-50 hover:bg-red-100 text-brand-red border border-red-200 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center space-x-1"
                        >
                          <X className="w-4.5 h-4.5" />
                          <span>Reject Candidate</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center text-gray-450 space-y-2">
                    <UserCheck className="w-12 h-12 text-gray-300 mx-auto" />
                    <h4 className="font-display font-medium text-sm text-gray-950">Select Candidate</h4>
                    <p className="text-xs text-gray-400">Pick any application from the left to evaluate files, manage notes, or update IRCC checkpoints.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SPONSOR EMPLOYEES & VISA UPLOADS */}
        {panelTab === 'employees' && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="font-display font-extrabold text-xl text-gray-900">Sponsored Canadian Workers</h2>
              <p className="text-xs text-gray-400">Track structural dossiers, manipulate visa registry records, and directly upload contracts/visa letters.</p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-150">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
                <input
                  type="text"
                  value={employeeSearch}
                  onChange={(e) => setEmployeeSearch(e.target.value)}
                  placeholder="Query sponsored workforce by full name, Wow ID, or designation assignment..."
                  className="w-full bg-gray-55 border border-gray-200 pl-10 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                  id="admin-search-employees"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Employee List */}
              <div className="lg:col-span-6 bg-white rounded-3xl border border-gray-150 overflow-hidden shadow-sm">
                <div className="divide-y divide-gray-100">
                  {filteredEmployees.map((emp) => (
                    <div 
                      key={emp.id}
                      onClick={() => handleSelectEmployee(emp)}
                      className={`p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors ${
                        selectedEmp?.id === emp.id ? 'bg-red-50/20 text-brand-dark font-semibold' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3 text-left">
                        <img 
                          src={emp.photo} 
                          alt={emp.fullName} 
                          className="w-10 h-10 rounded-full object-cover border border-white shadow"
                        />
                        <div>
                          <span className="block text-xs sm:text-sm font-bold text-gray-900">{emp.fullName}</span>
                          <span className="text-[10px] text-gray-400 block">{emp.designation} • {emp.employeeId}</span>
                        </div>
                      </div>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        emp.role === 'hr' ? 'bg-red-100 text-brand-red' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {emp.role === 'hr' ? 'HR Staff' : 'Sponsor'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Employee Visa Updater Dossier */}
              <div className="lg:col-span-6 space-y-6">
                {selectedEmp ? (
                  <div className="space-y-6">
                    {/* Visa Metadata Form */}
                    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm text-left">
                      <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
                        <div>
                          <span className="text-[10px] text-gray-400 font-bold uppercase">SPONSOR ENTRANCE FILE</span>
                          <h4 className="font-display font-black text-md text-gray-950 mt-0.5">{selectedEmp.fullName}</h4>
                        </div>
                        <span className="text-xs text-brand-red font-mono font-bold uppercase tracking-wider">{selectedEmp.employeeId}</span>
                      </div>

                      <form onSubmit={handleUpdateVisaDetails} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Canadian Visa Number</label>
                            <input
                              type="text"
                              value={empVisaNumber}
                              onChange={(e) => setEmpVisaNumber(e.target.value)}
                              placeholder="W981273981"
                              className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800 font-mono font-bold"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Visa Status dossier</label>
                            <select
                              value={empVisaStatus}
                              onChange={(e) => setEmpVisaStatus(e.target.value as any)}
                              className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800 font-semibold"
                            >
                              <option value="Applied">Applied</option>
                              <option value="Processing">Processing</option>
                              <option value="Approved">Approved</option>
                              <option value="Rejected">Rejected</option>
                              <option value="LMIA Issued">LMIA Issued</option>
                              <option value="Work Permit Draft">Work Permit Draft</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Visa Issue Date</label>
                            <input
                              type="date"
                              value={empIssueDate}
                              onChange={(e) => setEmpIssueDate(e.target.value)}
                              className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Visa Expiry Date</label>
                            <input
                              type="date"
                              value={empExpiryDate}
                              onChange={(e) => setEmpExpiryDate(e.target.value)}
                              className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold py-2.5 rounded-xl shadow transition"
                        >
                          Sync Visa & Deploy Notification
                        </button>
                      </form>
                    </div>

                    {/* Admin Document Locker Injection (LMIA Uploads) */}
                    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-150 shadow-sm text-left space-y-4">
                      <div>
                        <h4 className="font-display font-black text-md text-gray-950">Upload Sponsor Legal Documents</h4>
                        <p className="text-xs text-gray-500">Inject verified documents (LMIA sheets, signed contracts) into employee portal.</p>
                      </div>

                      {docUploadFeedback && (
                        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-lg font-semibold">
                          {docUploadFeedback}
                        </div>
                      )}

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Form Label Title</label>
                            <input
                              type="text"
                              value={adminDocName}
                              onChange={(e) => setAdminDocName(e.target.value)}
                              placeholder="Approved LMIA PDF"
                              className="w-full bg-gray-50 border border-gray-205 p-2 rounded-xl text-xs text-gray-800"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2">Classification Tag</label>
                            <select
                              value={adminDocType}
                              onChange={(e) => setAdminDocType(e.target.value as any)}
                              className="w-full bg-gray-50 border border-gray-250 p-2 rounded-xl text-xs text-gray-800 font-semibold"
                            >
                              <option value="lmia">LMIA Sponsor Letter</option>
                              <option value="visa">IRCC Visa Confirmation</option>
                              <option value="contract">Validated Labor Contract</option>
                              <option value="medical">Vetted Medical Record</option>
                            </select>
                          </div>
                        </div>

                        <div className="relative">
                          <input
                            type="file"
                            onChange={handleAdminDocUpload}
                            className="hidden"
                            id="admin-doc-input"
                            accept=".pdf,.doc,.docx"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!adminDocName) {
                                alert('Please provide a document name label matching the file scope before picking.');
                                return;
                              }
                              document.getElementById('admin-doc-input')?.click();
                            }}
                            className="w-full bg-brand-dark hover:bg-black text-white text-xs font-bold py-3 rounded-xl shadow flex items-center justify-center space-x-2"
                          >
                            <Upload className="w-4 h-4" />
                            <span>Select & Upload Secure File</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white p-20 text-center text-gray-450 border border-gray-150 rounded-3xl">
                    <FileLock2 className="w-12 h-12 text-gray-300 mx-auto mb-2 animate-pulse" />
                    <h4 className="font-display font-medium text-sm text-gray-950">Select Workforce File</h4>
                    <p className="text-xs text-gray-400">Pick any sponsored employee on the left to write visa numbers, review issue records, and upload matching LMIA documents.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Add / Edit Job Postings Drawer Overlay */}
      {jobModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden border border-gray-200 max-h-[90vh] flex flex-col justify-between animate-in fade-in zoom-in-95">
            <div className="p-6 bg-brand-dark text-white border-b border-gray-800 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-brand-red uppercase font-black tracking-widest block">ADMINISTRATIVE DIAL</span>
                <h3 className="font-display font-extrabold text-lg text-white mt-0.5">
                  {editingJob ? `Modify Vacancy specifications: ${editingJob.title}` : 'Draft New Sponsor Openings'}
                </h3>
              </div>
              <button
                onClick={() => setJobModalOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleJobSubmit} className="p-6 overflow-y-auto flex-1 space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Job Designation Title *</label>
                  <input
                    type="text"
                    required
                    value={jTitle}
                    onChange={(e) => setJTitle(e.target.value)}
                    placeholder="General Carpenter / Fruit Picker"
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">NOC Sector Group</label>
                  <select
                    value={jCategory}
                    onChange={(e) => setJCategory(e.target.value as any)}
                    className="w-full bg-gray-55 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-gray-850 font-bold"
                  >
                    <option value="Construction">Construction</option>
                    <option value="Hospitality">Hospitality</option>
                    <option value="IT & Tech">IT & Tech</option>
                    <option value="Agriculture">Agriculture</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Logistics">Logistics</option>
                    <option value="Engineering">Engineering</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Department Name</label>
                  <input
                    type="text"
                    value={jDept}
                    onChange={(e) => setJDept(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Canadian City Location *</label>
                  <input
                    type="text"
                    required
                    value={jLoc}
                    onChange={(e) => setJLoc(e.target.value)}
                    placeholder="Calgary, AB"
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Hourly Wage / Salary *</label>
                  <input
                    type="text"
                    required
                    value={jSalary}
                    onChange={(e) => setJSalary(e.target.value)}
                    placeholder="$25.50 / hour"
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-gray-800 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Employment Type</label>
                <select
                  value={jType}
                  onChange={(e) => setJType(e.target.value as any)}
                  className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-gray-850 font-semibold"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Seasonal">Seasonal</option>
                  <option value="Temporary">Temporary</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Job Description *</label>
                <textarea
                  rows={4}
                  required
                  value={jDesc}
                  onChange={(e) => setJDesc(e.target.value)}
                  placeholder="Summarize the core field coordinates and LMIA approval quotas..."
                  className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs sm:text-sm text-gray-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Requirements (One bullet per line) *</label>
                  <textarea
                    rows={4}
                    value={jReqStr}
                    onChange={(e) => setJReqStr(e.target.value)}
                    placeholder="Class 1 driver license&#10;Clean drug test&#10;Language CLB Level 4"
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs text-gray-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Sponsor Benefits (One bullet per line)</label>
                  <textarea
                    rows={4}
                    value={jBenStr}
                    onChange={(e) => setJBenStr(e.target.value)}
                    placeholder="Full LMIA visa support&#10;Subsidized temporary housing&#10;Dental insurance"
                    className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-xs text-gray-800"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3 rounded-xl transition shadow text-sm"
              >
                {editingJob ? 'Save Specifications' : 'Publish Sponsoring Vacancy'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
