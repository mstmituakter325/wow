/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { useApp } from '../AppContext';
import { Job, JobCategory } from '../types';
import { Search, MapPin, Briefcase, DollarSign, Calendar, FileText, CheckCircle, Upload, X, Info, ShieldAlert, ArrowRight } from 'lucide-react';

export const PublicCareers: React.FC = () => {
  const { jobs, applyJob, currentUser } = useApp();

  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');

  // Detail Modal & Application State
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);

  // Form Fields
  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [passportNumber, setPassportNumber] = useState(currentUser?.passportNumber || '');
  const [passportCountry, setPassportCountry] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  
  // File Upload State
  const [resumeFile, setResumeFile] = useState<{ name: string; size: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadPercent, setUploadPercent] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Success state alert
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Extract unique locations and categories for filters
  const categories = ['All', ...Array.from(new Set(jobs.map(j => j.category)))];
  const locations = ['All', ...Array.from(new Set(jobs.map(j => j.location)))];
  const types = ['All', ...Array.from(new Set(jobs.map(j => j.type)))];

  // Filtering Logic
  const filteredJobs = jobs.filter(job => {
    if (!job.isActive) return false;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.requirements.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All' || job.location === selectedLocation;
    const matchesType = selectedType === 'All' || job.type === selectedType;

    return matchesSearch && matchesCategory && matchesLocation && matchesType;
  });

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const simulateUploading = (fileName: string, fileSizeStr: string) => {
    setIsUploading(true);
    setUploadPercent(0);
    const interval = setInterval(() => {
      setUploadPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setResumeFile({ name: fileName, size: fileSizeStr });
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const sizeStr = (file.size / 1024).toFixed(0) + ' KB';
      simulateUploading(file.name, sizeStr);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeStr = (file.size / 1024).toFixed(0) + ' KB';
      simulateUploading(file.name, sizeStr);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setResumeFile(null);
    setUploadPercent(0);
  };

  const closeJobModal = () => {
    setSelectedJob(null);
    setShowApplyForm(false);
    setAppliedSuccess(false);
    setErrorMsg('');
    // Clear forms only if not logged in
    if (!currentUser) {
      setFullName('');
      setEmail('');
      setPhone('');
      setPassportNumber('');
    }
    setPassportCountry('');
    setCoverLetter('');
    setResumeFile(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName || !email || !phone || !passportNumber || !passportCountry || !resumeFile) {
      setErrorMsg('All fields marked with an asterisk (*) are mandatory, including your resume upload.');
      return;
    }

    if (!selectedJob) return;

    applyJob(selectedJob.id, selectedJob.title, {
      fullName,
      email,
      phone,
      passportNumber,
      country: passportCountry,
      resumeName: resumeFile.name,
      resumeSize: resumeFile.size,
      coverLetter
    });

    setAppliedSuccess(true);
  };

  return (
    <div className="font-sans text-brand-dark bg-brand-gray min-h-screen">
      {/* Page Header */}
      <section className="bg-white py-12 border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <div className="flex items-center space-x-2 text-brand-red text-xs sm:text-sm font-bold uppercase tracking-wider">
            <span>🍁 Sponsoring LMIA Pathways</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
            Certified Job Postings
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-3xl">
            Explore Canadian jobs with approved LMIAs. Each job is verified as meeting ESDC guidelines. Search across sectors and start your secure application process directly below. 
          </p>
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs sm:text-sm flex items-start space-x-2 text-amber-800">
            <Info className="w-5 h-5 shrink-0" />
            <span>
              <strong>Secure File Guarantee:</strong> Wow Mobile implements state-of-the-art documentation locks. Your passport data, personal CV, and medical scans are fully confidential. Under our strict Role-Based Access Control, only authorized CICC licensing specialists can view candidate files.
            </span>
          </div>
        </div>
      </section>

      {/* Filter and Search Section */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search jobs, specifications, requirements..."
                className="w-full bg-gray-50 border border-gray-200 pl-11 pr-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"
                id="search-jobs"
              />
            </div>

            {/* Category selection */}
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"
                id="filter-category"
              >
                <option value="All">Category: All</option>
                {categories.filter(c => c !== 'All').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Location selection */}
            <div className="relative">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all"
                id="filter-location"
              >
                <option value="All">Location: All</option>
                {locations.filter(l => l !== 'All').map(l => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-105">
            <span className="font-sans text-xs text-gray-500 font-semibold uppercase tracking-wider">
              Filter Outcomes: {filteredJobs.length} active matching vacancies
            </span>
            <div className="flex gap-2">
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                  setSelectedLocation('All');
                  setSelectedType('All');
                }}
                className="text-xs text-brand-red hover:underline font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Career Cards List */}
      <section className="pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredJobs.length === 0 ? (
          <div className="bg-white p-16 rounded-3xl border border-gray-150 text-center shadow-sm space-y-4">
            <Briefcase className="w-16 h-16 text-gray-300 mx-auto" />
            <h3 className="font-display font-extrabold text-xl text-gray-800">No Matching Vacancies Found</h3>
            <p className="text-gray-500 text-sm max-w-md mx-auto">
              We couldn't locate any pre-approved matching opportunities based on your selected criteria. Try adjusting the tags or resetting keywords.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredJobs.map((job) => (
              <div 
                key={job.id} 
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all p-6 text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-0.5 bg-brand-red-light text-brand-red text-xs font-bold rounded">
                      {job.category}
                    </span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded text-[10px] font-bold text-gray-500 uppercase">
                      {job.type}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 leading-snug">
                      {job.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-xs text-gray-500 mt-1">
                      <span className="font-semibold">{job.department}</span>
                      <span>•</span>
                      <span className="flex items-center text-brand-red font-semibold">
                        <MapPin className="w-3.5 h-3.5 mr-0.5" />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-xs sm:text-sm line-clamp-3">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    <span className="bg-gray-50 text-[10px] px-2 py-0.5 rounded-md border border-gray-100 font-semibold text-gray-550 flex items-center">
                      🛡️ Approved LMIA
                    </span>
                    <span className="bg-gray-50 text-[10px] px-2 py-0.5 rounded-md border border-gray-100 font-semibold text-gray-550 flex items-center">
                      🛫 Relocation Slot
                    </span>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] uppercase text-gray-400 font-bold">Hourly Rates</span>
                    <span className="font-mono text-sm font-bold text-gray-800">{job.salary}</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedJob(job);
                      setShowApplyForm(false);
                    }}
                    className="bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
                  >
                    View & Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Deep Detail & Apply Modal Overlay */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden border border-gray-200 max-h-[90vh] flex flex-col justify-between animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="p-6 bg-brand-dark text-white border-b border-gray-800 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-black tracking-widest text-brand-red uppercase">{selectedJob.category} Track</span>
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white mt-1">
                  {selectedJob.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300 mt-2">
                  <span className="bg-white/10 px-2 py-0.5 rounded-md font-semibold">{selectedJob.location}</span>
                  <span>•</span>
                  <span>{selectedJob.salary}</span>
                  <span>•</span>
                  <span className="text-brand-red font-bold uppercase">{selectedJob.type}</span>
                </div>
              </div>
              <button 
                onClick={closeJobModal}
                className="text-gray-400 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                id="btn-close-modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 text-left space-y-6">
              {!showApplyForm ? (
                /* Information Tab */
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-red">Job Description</h4>
                    <p className="text-gray-700 text-sm leading-relaxed">{selectedJob.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                    <div className="space-y-3">
                      <h4 className="font-display font-bold text-sm uppercase tracking-wider text-brand-red">Candidate Requirements</h4>
                      <ul className="space-y-2">
                        {selectedJob.requirements.map((req, i) => (
                          <li key={i} className="text-xs sm:text-sm text-gray-600 flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-2 shrink-0"></span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-display font-bold text-sm uppercase tracking-wider text-emerald-600">Company Standard Benefits</h4>
                      <ul className="space-y-2">
                        {selectedJob.benefits.map((benefit, i) => (
                          <li key={i} className="text-xs sm:text-sm text-gray-650 flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Trust indicator */}
                  <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-start space-x-3 text-slate-700 mt-4">
                    <ShieldAlert className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <h5 className="font-bold text-xs text-slate-800">CICC Licensed Immigration Safeguard</h5>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Wow Mobile will provide qualified applicants with a contract of employment carrying structural legal assistance for work permits and LMIA matching processes. Sensitive candidate data is never shared.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Application Form Tab */
                <div className="space-y-6">
                  {appliedSuccess ? (
                    <div className="py-8 text-center space-y-4 animate-in fade-in duration-300">
                      <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                        <CheckCircle className="w-10 h-10" />
                      </div>
                      <h3 className="font-display font-extrabold text-2xl text-gray-900">Application Submitted!</h3>
                      <p className="text-gray-600 text-sm max-w-md mx-auto">
                        Your professional profile, passport lock metrics, and CV details matching <strong>{selectedJob.title}</strong> have been securely registered. Our CICC immigration directors will review your file.
                      </p>
                      <div className="bg-gray-50 border border-gray-150 p-4 rounded-xl text-left max-w-md mx-auto text-xs space-y-2">
                        <span className="font-bold text-gray-800 block">Next Steps:</span>
                        <p className="text-gray-505 leading-relaxed">
                          1. Access your <strong>Employee Portal</strong> to track updates.<br />
                          2. Watch for an invitation email regarding preliminary zoom calls.<br />
                          3. Ensure your actual scanning records represent passport validity over 18 months.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-5">
                      {errorMsg && (
                        <div className="bg-red-50 border border-red-200 text-brand-red text-xs p-3.5 rounded-lg font-semibold">
                          {errorMsg}
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                            placeholder="Enter your passport name"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                            id="apply-fullname"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="applicant@domain.com"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                            id="apply-email"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            placeholder="+1 / or Country code phone"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                            id="apply-phone"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                            Passport Number *
                          </label>
                          <input
                            type="text"
                            value={passportNumber}
                            onChange={(e) => setPassportNumber(e.target.value)}
                            required
                            placeholder="E.g., MX1028374"
                            className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                            id="apply-passport"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                          Citizen Passport Country *
                        </label>
                        <input
                          type="text"
                          value={passportCountry}
                          onChange={(e) => setPassportCountry(e.target.value)}
                          required
                          placeholder="E.g., Ukraine, Mexico, India, Japan"
                          className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                          id="apply-country"
                        />
                      </div>

                      {/* Cover Letter */}
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                          Cover Letter / Background Details
                        </label>
                        <textarea
                          rows={4}
                          value={coverLetter}
                          onChange={(e) => setCoverLetter(e.target.value)}
                          placeholder="Introduce yourself, expand on driving, carpentry or culinary trade experience..."
                          className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                          id="apply-coverletter"
                        />
                      </div>

                      {/* Resume Upload Dropzone */}
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                          CV / Resume Document upload *
                        </label>
                        
                        {resumeFile ? (
                          <div className="bg-red-50 border border-brand-red-light rounded-xl p-4 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <FileText className="w-8 h-8 text-brand-red shrink-0" />
                              <div className="text-left">
                                <span className="block text-xs font-bold text-gray-800 truncate max-w-[200px]">{resumeFile.name}</span>
                                <span className="block text-[10px] text-gray-400">{resumeFile.size}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={handleRemoveFile}
                              className="text-gray-400 hover:text-brand-red p-1 rounded-full hover:bg-gray-100"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        ) : (
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={triggerFileSelect}
                            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                              isDragging 
                                ? 'border-brand-red bg-brand-red-light/30' 
                                : 'border-gray-200 hover:border-brand-red bg-gray-50 hover:bg-white'
                            }`}
                          >
                            <input
                              type="file"
                              ref={fileInputRef}
                              onChange={handleFileSelect}
                              accept=".pdf,.doc,.docx"
                              className="hidden"
                            />
                            {isUploading ? (
                              <div className="space-y-2">
                                <div className="w-10 h-10 rounded-full border-2 border-brand-red border-t-transparent animate-spin mx-auto"></div>
                                <span className="block text-xs text-gray-505 font-bold">Uploading File... {uploadPercent}%</span>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                                <span className="block text-xs font-bold text-gray-700">Drag & Drop Resume, or click to browse</span>
                                <span className="block text-[10px] text-gray-400">PDF, DOC, DOCX files under 5MB only</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3.5 rounded-xl shadow-md transition-colors text-sm"
                          id="btn-submit-application"
                        >
                          Submit Secured Application
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            {!appliedSuccess && (
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                <button
                  type="button"
                  onClick={closeJobModal}
                  className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-800 transition-colors"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => setShowApplyForm(!showApplyForm)}
                  className="bg-brand-dark hover:bg-black text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all flex items-center space-x-1.5"
                >
                  <span>{showApplyForm ? 'Review Job Details' : 'Continue to Apply'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
