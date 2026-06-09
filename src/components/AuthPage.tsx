/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ShieldAlert, CheckCircle2, Lock, Mail, User, Info, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login, verify2FA, registerEmployee, registerHR, resetPassword, setScreen } = useApp();

  // Screen Toggles: 'login' | 'register-emp' | 'register-hr' | 'forgot' | 'verification' | '2fa'
  const [mode, setMode] = useState<'login' | 'register' | 'forgot' | '2fa'>('login');
  const [registerRole, setRegisterRole] = useState<'employee' | 'hr'>('employee');

  // Input Fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [dob, setDob] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [passportNumber, setPassportNumber] = useState('');
  const [address, setAddress] = useState('');
  
  // 2FA code input
  const [verificationCode, setVerificationCode] = useState('');

  // Alerts
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('Please input your registered email and password.');
      return;
    }

    const res = login(email, password);
    if (res.success && res.requires2FA) {
      setMode('2fa');
      setSuccessMsg('2-Factor security verification requested. SMS/Email code issued.');
    } else if (res.success && !res.requires2FA) {
      setScreen('portal');
    } else {
      setErrorMsg(res.error || 'Authentication mismatch. Please try again.');
    }
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!verificationCode || verificationCode.trim().length < 4) {
      setErrorMsg('Please enter a valid 2FA code. E.g. "123456" for demo bypass.');
      return;
    }

    const res = verify2FA(verificationCode);
    if (res.success) {
      setScreen('portal');
    } else {
      setErrorMsg('Invalid 2FA code. For demo simulation, you can write: 123456');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !fullName) {
      setErrorMsg('Please input mandatory fields.');
      return;
    }

    if (registerRole === 'employee') {
      const res = registerEmployee({
        fullName,
        email,
        phone,
        dateOfBirth: dob,
        fatherName,
        motherName,
        passportNumber,
        address
      });

      if (res.success) {
        setSuccessMsg('Registration completed successfully! An email verification link was sent to ' + email + '. Try signing in with "worker123" to access your custom dashboard.');
        setMode('login');
        // Clear forms
        setPassword('worker123');
      } else {
        setErrorMsg(res.error || 'Registration failed.');
      }
    } else {
      const res = registerHR({
        fullName,
        email,
        phone
      });

      if (res.success) {
        setSuccessMsg('HR administrative credentials generated under: ' + email + '. Try logging in using password "admin123".');
        setMode('login');
        setPassword('admin123');
      } else {
        setErrorMsg(res.error || 'Registration failed.');
      }
    }
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email) {
      setErrorMsg('Please enter your email to proceed.');
      return;
    }

    const res = resetPassword(email);
    if (res.success) {
      setSuccessMsg(res.message);
    } else {
      setErrorMsg(res.message);
    }
  };

  const loadDemoUser = (type: 'worker' | 'admin') => {
    setErrorMsg('');
    setSuccessMsg('');
    if (type === 'worker') {
      setEmail('worker@wowmobile.ca');
      setPassword('worker123');
    } else {
      setEmail('admin@wowmobile.ca');
      setPassword('admin123');
    }
  };

  return (
    <div className="font-sans text-brand-dark bg-brand-gray min-h-screen flex items-center justify-center py-16 px-4 md:px-6">
      <div className="bg-white max-w-5xl w-full rounded-3xl shadow-xl overflow-hidden border border-gray-150 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left column: Quick hints and portal guard information */}
        <div className="lg:col-span-5 bg-brand-dark text-white p-8 sm:p-12 flex flex-col justify-between text-left relative">
          {/* Decorative backdrop */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red opacity-10 rounded-full blur-2xl"></div>
          
          <div className="space-y-6">
            <button 
              onClick={() => setScreen('home')} 
              className="flex items-center space-x-3 text-left focus:outline-none"
            >
              <div className="bg-brand-red text-white p-2.5 rounded-lg">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2l1.1 3.2 2.9-.6-1 2.9 3 .9-2.3 2 1.3 2.9-2.7-.9v6.7h-4V13.3l-2.7.9 1.3-2.9-2.3-2 3-.9-1-2.9 2.9.6L12 2z"/>
                </svg>
              </div>
              <span className="font-display font-black text-lg tracking-wider">WOW MOBILE</span>
            </button>

            <div className="space-y-2pt-8">
              <h2 className="font-display font-bold text-2xl text-white">Secure Sponsor Portal</h2>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Log in to verify approved LMIA listings, update your passport file, track immigration, and review contracts Issued by your hiring employer.
              </p>
            </div>

            <div className="bg-red-950/40 border border-brand-red/30 p-4 rounded-xl space-y-2">
              <h4 className="text-xs font-bold text-white flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-brand-red shrink-0" />
                <span>Demo Bypass Credentials:</span>
              </h4>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                We have pre-seeded direct demo credentials for testing convenience:
              </p>
              <div className="grid grid-cols-1 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => loadDemoUser('worker')}
                  className="bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded text-[11px] text-left text-gray-200 border border-white/5 transition-colors block"
                  id="btn-demo-worker"
                >
                  📄 <strong>Sponsoring Employee:</strong> worker@wowmobile.ca / worker123
                </button>
                <button
                  type="button"
                  onClick={() => loadDemoUser('admin')}
                  className="bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded text-[11px] text-left text-gray-200 border border-white/5 transition-colors block"
                  id="btn-demo-admin"
                >
                  👑 <strong>HR administrative Administrator:</strong> admin@wowmobile.ca / admin123
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 text-[11px] text-gray-500 space-y-1">
            <span className="block">College of Immigration #RCIC-R53982</span>
            <span className="block">Wow Mobile Sponsoring Services Inc © 2026</span>
          </div>
        </div>

        {/* Right column: Dynamic forms */}
        <div className="lg:col-span-7 p-8 sm:p-12 text-left bg-white">
          {mode === 'login' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-black text-2xl text-gray-900">Portal Register / Sign In</h3>
                <p className="text-gray-500 text-xs sm:text-sm">Manage your recruitment records securely</p>
              </div>

              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-brand-red text-xs p-3.5 rounded-xl font-semibold">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3.5 rounded-xl">
                  {successMsg}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="E.g., worker@wowmobile.ca"
                      className="w-full bg-gray-50 border border-gray-200 pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                      id="login-email"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Password</label>
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-xs text-brand-red hover:underline font-bold"
                    >
                      Bypass / Forgot?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-gray-50 border border-gray-200 pl-10 pr-10 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                      id="login-password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3 rounded-xl transition-colors text-sm shadow flex items-center justify-center space-x-2"
                  id="btn-login"
                >
                  <span>Authenticate Credentials</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-4 border-t border-gray-100 text-center">
                <span className="text-xs text-gray-500">Don't have a secure worker or HR account?</span>{' '}
                <button
                  onClick={() => setMode('register')}
                  className="text-xs text-brand-red hover:underline font-bold"
                  id="btn-toggle-register"
                >
                  Create Sponsor Record
                </button>
              </div>
            </div>
          )}

          {mode === '2fa' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-black text-2xl text-gray-900">Two-Factor Authentication</h3>
                <p className="text-gray-500 text-xs sm:text-sm">We've simulated dispatching a 6-digit confirmation code on your verified device.</p>
              </div>

              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-brand-red text-xs p-3 px-4 rounded-xl font-semibold">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="bg-blue-50 border border-blue-200 text-blue-800 text-xs p-3 rounded-xl">
                  {successMsg}
                </div>
              )}

              <form onSubmit={handle2FASubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    Enter Verification Code (Demo Bypass Code: 123456)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={verificationCode}
                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="123456"
                    className="w-full bg-gray-50 border border-gray-300 px-4 py-3 rounded-xl text-center font-mono text-xl tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800 font-bold"
                    id="input-2fa-code"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-dark hover:bg-black text-white font-bold py-3 rounded-xl transition-colors text-sm shadow flex items-center justify-center space-x-2"
                  id="btn-verify-2fa"
                >
                  <span>Verify and Access Portal</span>
                </button>
              </form>

              <div className="text-center">
                <button
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="text-xs text-gray-400 hover:text-brand-red hover:underline"
                >
                  Cancel and Sign In again
                </button>
              </div>
            </div>
          )}

          {mode === 'register' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-black text-2xl text-gray-900">Create Sponsorship Profile</h3>
                <p className="text-gray-500 text-xs sm:text-sm">Initiate your compliance routing with ESDC</p>
              </div>

              <div className="bg-gray-100 p-1 rounded-xl grid grid-cols-2">
                <button
                  onClick={() => setRegisterRole('employee')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    registerRole === 'employee' 
                      ? 'bg-white text-brand-dark shadow-sm' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                  id="btn-role-employee"
                >
                  International Candidate
                </button>
                <button
                  onClick={() => setRegisterRole('hr')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all ${
                    registerRole === 'hr' 
                      ? 'bg-white text-brand-dark shadow-sm' 
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                  id="btn-role-hr"
                >
                  HR administrative Officer
                </button>
              </div>

              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-brand-red text-xs p-3 rounded-xl font-semibold">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSignupSubmit} className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Passport Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Corporate Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane.doe@domain.com"
                      className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Mobile Phone *</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                    />
                  </div>
                  {registerRole === 'employee' && (
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Date of Birth *</label>
                      <input
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                      />
                    </div>
                  )}
                </div>

                {registerRole === 'employee' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Father Full Name *</label>
                        <input
                          type="text"
                          required
                          value={fatherName}
                          onChange={(e) => setFatherName(e.target.value)}
                          placeholder="John Doe Sr"
                          className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Mother Full Name *</label>
                        <input
                          type="text"
                          required
                          value={motherName}
                          onChange={(e) => setMotherName(e.target.value)}
                          placeholder="Elizabeth Doe"
                          className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Passport Document ID *</label>
                        <input
                          type="text"
                          required
                          value={passportNumber}
                          onChange={(e) => setPassportNumber(e.target.value)}
                          placeholder="MX9821364"
                          className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Present Residence Address *</label>
                        <input
                          type="text"
                          required
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Apartado Postal 14, CDMX, Mexico"
                          className="w-full bg-gray-50 border border-gray-200 px-3 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="bg-amber-50 border border-amber-200 p-3 rounded-lg text-[11px] text-amber-800 flex items-start space-x-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Your registration constitutes legally binding authorization for Wow Mobile specialists to coordinate basic pre-LMIA dossiers. Your passcode is set by default according to CICC policies (Try "<span className="font-bold">worker123</span>" for workers or "<span className="font-bold">admin123</span>" for HR).
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3 rounded-xl transition-colors text-sm shadow"
                >
                  Generate Sponsoring File
                </button>
              </form>

              <div className="pt-4 border-t border-gray-100 text-center">
                <span className="text-xs text-gray-500">Already registered with us?</span>{' '}
                <button
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="text-xs text-brand-red hover:underline font-bold"
                >
                  Sign In to Locker
                </button>
              </div>
            </div>
          )}

          {mode === 'forgot' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-black text-2xl text-gray-900">Bypass / Password Reset</h3>
                <p className="text-gray-500 text-xs sm:text-sm">Email link restoration tracking</p>
              </div>

              {errorMsg && (
                <div className="bg-red-50 border border-red-200 text-brand-red text-xs p-3 rounded-lg font-semibold">
                  {errorMsg}
                </div>
              )}

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl">
                  {successMsg}
                </div>
              )}

              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Enter Registered Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="worker@wowmobile.ca"
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white text-gray-800"
                    id="forgot-email"
                  />
                </div>

                <div className="bg-blue-50 border border-blue-200 p-3.5 rounded-xl text-xs text-blue-800">
                  You can login straight away using pre-seeded passwords. Try clicking <strong>worker@wowmobile.ca</strong> or <strong>admin@wowmobile.ca</strong> on the left panel!
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-red hover:bg-brand-red-dark text-white font-bold py-3 rounded-xl text-sm shadow"
                >
                  Request Reset Link
                </button>
              </form>

              <div className="text-center pt-2">
                <button
                  onClick={() => {
                    setMode('login');
                    setErrorMsg('');
                    setSuccessMsg('');
                  }}
                  className="text-xs text-gray-400 hover:text-brand-red hover:underline font-semibold"
                >
                  Return to Sign In
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
