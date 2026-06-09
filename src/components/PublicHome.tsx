/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../AppContext';
import { Briefcase, ArrowRight, CheckCircle2, ShieldAlert, Award, Star, Compass, MapPin } from 'lucide-react';

export const PublicHome: React.FC = () => {
  const { setScreen, jobs } = useApp();

  // Pick top 3 featured jobs
  const featuredJobs = jobs.slice(0, 3);

  const stats = [
    { value: '450+', label: 'International Workers Placed' },
    { value: '98.2%', label: 'LMIA Certification Success Rate' },
    { value: '2-4 Wks', label: 'Fastest GTS Entry processing' },
    { value: '100%', label: 'ESDC/IRCC Compliant Processes' }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Alejandro Gomez',
      role: 'Class 1 Heavy Operator',
      origin: 'Mexico',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80',
      text: 'Wow Mobile managed my entire Class 1 commercial driving transition. The LMIA approval took under two months. Upon arrival in Calgary, I was provided temporary corporate housing and warm staff greeted me. Now I drive safely across the Rocky Mountains!',
      rating: 5
    },
    {
      id: 2,
      name: 'Yuki Tanaka',
      role: 'Head Chef / Kitchen Lead',
      origin: 'Japan',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&q=80',
      text: 'My dream was to cook in Vancouver. Wow Mobile handled everything, from validating my trade skills to filing medical records seamlessly in their portal. I tracked my visa daily. Highly recommended for skilled hospitality workers.',
      rating: 5
    },
    {
      id: 3,
      name: 'Elena Rostova',
      role: 'Full-Stack Developer',
      origin: 'Latvia',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80',
      text: 'With the Global Talent Stream, the speed of relocation was incredible. Wow Mobile pre-matched me to an enterprise technology project, and IRCC issued my specific work permit in only 11 days. Best agency on the Canadian market.',
      rating: 5
    }
  ];

  return (
    <div className="font-sans text-brand-dark bg-brand-gray min-h-screen">
      {/* Premium Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-28 border-b border-gray-150" id="home-hero">
        {/* Background decorative flag gradients */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 bg-brand-red pointer-events-none rounded-l-full blur-3xl transform translate-x-24 -translate-y-12"></div>
        <div className="absolute -left-12 top-1/4 w-72 h-72 opacity-5 bg-brand-red pointer-events-none rounded-full blur-2xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero details */}
          <div className="lg:col-span-7 space-y-6 text-left relative z-10">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-red-light text-brand-red tracking-wider uppercase shadow-xs">
              🍁 Your Sponsoring Partner to Canada
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-gray-900 leading-[1.1]">
              Connecting <span className="text-brand-red relative inline-block">Global Talent<span className="absolute bottom-1 left-0 w-full h-2 bg-brand-red-light -z-10 rounded-full"></span></span> to Canadian Milestones
            </h1>
            <p className="text-gray-650 text-lg leading-relaxed max-w-2xl font-normal">
              Wow Mobile Company is an authorized Canadian recruitment and sponsorship agency. We seamlessly connect skilled international workers with certified employers, facilitating LMIA processing, work visa filing, and transition support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => setScreen('careers')}
                className="bg-brand-red hover:bg-brand-red-dark text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center space-x-2.5 cursor-pointer"
                id="hero-btn-find-jobs"
              >
                <Briefcase className="w-5 h-5 text-white/90" />
                <span>Search Sponsoring Jobs</span>
              </button>
              <button
                onClick={() => setScreen('auth')}
                className="bg-brand-dark hover:bg-black text-white font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                id="hero-btn-apply-now"
              >
                <span>Portal Register / Login</span>
                <ArrowRight className="w-4 h-4 text-white/90" />
              </button>
            </div>

            {/* Credentialing Banner */}
            <div className="flex items-center space-x-3 text-xs text-gray-500 pt-6 border-t border-gray-150">
              <ShieldAlert className="w-5 h-5 text-brand-red shrink-0" />
              <span>Wow Mobile Company complies fully with ESDC requirements. We do not engage with third-party unauthorized agents.</span>
            </div>
          </div>

          {/* Hero Visual Block */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Backing decorative element */}
              <div className="absolute -inset-2 bg-gradient-to-r from-brand-red to-brand-dark opacity-10 rounded-3xl blur-xl"></div>
              
              {/* Main premium illustration representing Toronto city, Maple Leaf structure, and skilled workers */}
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white bg-gray-100 transition-all duration-300 hover:scale-[1.005]">
                <img 
                  src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&h=600&fit=crop&q=80" 
                  alt="Scenic Canada Nature & City" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Floating graphic element representing visa approval */}
                <div className="absolute bottom-4 left-4 right-4 glass p-4 rounded-2xl shadow-xl border border-white/40">
                  <div className="flex items-center space-x-3">
                    <div className="bg-emerald-100 p-2.5 rounded-full shadow-inner">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="text-left">
                      <span className="block text-xs font-bold text-gray-900">LMIA Validation Approved</span>
                      <span className="block text-[10px] text-gray-550 font-medium">Transportation & Hospitality Tracks</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Stats Ribbon */}
      <section className="bg-brand-dark text-white py-10" id="stats-ribbon">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1">
                <span className="block font-display font-black text-3xl sm:text-4xl text-brand-red">
                  {stat.value}
                </span>
                <span className="block text-gray-400 text-xs sm:text-sm uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-20 bg-brand-gray" id="featured-jobs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="text-left space-y-2">
              <span className="text-xs font-black tracking-wider text-brand-red uppercase block">
                🍁 Active Openings • Hot Canadian Careers
              </span>
              <h2 className="font-display font-extrabold text-3xl text-gray-900">
                Latest Sponsoring Opportunities
              </h2>
              <p className="text-gray-600 text-sm max-w-lg">
                View high-demand jobs with certified pre-obtained LMIA quotas and immigration pathways. Apply immediately.
              </p>
            </div>
            <button
              onClick={() => setScreen('careers')}
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-brand-red font-bold hover:text-brand-red-dark transition-colors text-sm hover:underline cursor-pointer"
              id="btn-all-jobs"
            >
              <span>Explore all {jobs.length} jobs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredJobs.map((job) => (
              <div 
                key={job.id}
                className="bg-white rounded-2xl p-6 border border-gray-150 shadow-sm hover:shadow-xl transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between border-b-4 border-brand-red"
              >
                <div className="text-left space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-1 bg-brand-red-light text-brand-red text-xs font-bold rounded">
                      {job.category}
                    </span>
                    <span className="font-mono text-xs text-gray-550 font-semibold flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-red shrink-0" />
                      <span>{job.location}</span>
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="font-display font-bold text-lg text-gray-900 hover:text-brand-red transition-colors duration-150">
                      {job.title}
                    </h3>
                    <p className="text-xs text-gray-450 mt-1 font-medium">{job.department}</p>
                  </div>

                  <p className="text-gray-600 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] uppercase text-gray-400 font-bold tracking-wider">Salary Sponsored</span>
                    <span className="font-bold text-gray-800 text-sm whitespace-nowrap">{job.salary}</span>
                  </div>
                  <button
                    onClick={() => setScreen('careers')}
                    className="bg-brand-red hover:bg-brand-red-dark text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shadow-sm cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Wow Mobile section */}
      <section className="py-20 bg-white" id="why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-black text-brand-red uppercase tracking-widest">Wow Mobile Standards</span>
            <h2 className="font-display font-black text-3xl text-gray-900">Why International Workers Choose Us</h2>
            <p className="text-gray-600 text-sm">
              We go beyond general recruitment. Wow Mobile is your certified companion for settling comfortably into a high-earning career in Canada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="p-6 bg-brand-gray rounded-2xl text-left space-y-4 border border-gray-150">
              <div className="w-12 h-12 rounded-xl bg-brand-red text-white flex items-center justify-center font-display font-bold text-lg shadow-md">
                01
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Pre-Approved LMIAs</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                We coordinate closely with Canadian employers to pre-obtain Labour Market Impact Assessments so we have verified quotas before matching you.
              </p>
            </div>

            <div className="p-6 bg-brand-gray rounded-2xl text-left space-y-4 border border-gray-150">
              <div className="w-12 h-12 rounded-xl bg-brand-red text-white flex items-center justify-center font-display font-bold text-lg shadow-md">
                02
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Visa Lock Verification</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Log into our custom Employee Visa Tracker. Upload passport and medical documents, and trace processing status as filed with IRCC.
              </p>
            </div>

            <div className="p-6 bg-brand-gray rounded-2xl text-left space-y-4 border border-gray-150">
              <div className="w-12 h-12 rounded-xl bg-brand-red text-white flex items-center justify-center font-display font-bold text-lg shadow-md">
                03
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Comprehensive Relocation</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                We handle airport pickup, assist with setting up Social Insurance Numbers (SIN), opening bank accounts, and provide temporary housing slots.
              </p>
            </div>

            <div className="p-6 bg-brand-gray rounded-2xl text-left space-y-4 border border-gray-150">
              <div className="w-12 h-12 rounded-xl bg-brand-red text-white flex items-center justify-center font-display font-bold text-lg shadow-md">
                04
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900">Express Entry Paths</h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                We provide guidance for accumulating Provincial Nominee Program (PNP) and Canadian Experience Class (CEC) scores to achieve fast Canadian Permanent Residency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visa support services overview */}
      <section className="py-20 bg-brand-gray border-t border-b border-gray-150" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-black tracking-widest text-brand-red uppercase">Legally Assured Sponsorship</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-gray-900 leading-tight">
              Comprehensive Immigrant Visa Support & Legal Auditing
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Applying for worker Visas is complex. Wow Mobile features native HR specialists who directly coordinate submissions to IRCC (Immigration, Refugees and Citizenship Canada).
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-brand-red text-white p-1 rounded mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Employer-Specific Work Permits</h4>
                  <p className="text-xs text-gray-500">Tied directly to LMIA approvals, allowing stable, legal, long-term employment.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-brand-red text-white p-1 rounded mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Spousal Open Work Permits (SOWP)</h4>
                  <p className="text-xs text-gray-500">We assist in filing open work permit applications for accompanying spouses.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="bg-brand-red text-white p-1 rounded mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-gray-800">Children Study Authorizations</h4>
                  <p className="text-xs text-gray-500">Full sponsorship coverage to secure public schooling spots for your kids upon relocation.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setScreen('about')}
              className="mt-6 bg-brand-dark hover:bg-black text-white px-6 py-3 rounded-xl text-sm font-bold flex items-center space-x-2 transition-colors"
            >
              <span>Learn about compliance values</span>
              <Compass className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow border border-gray-100 space-y-2 text-left">
              <span className="block font-display font-black text-2xl text-brand-red">9,200+</span>
              <span className="block font-bold text-xs text-gray-800">Document Checks Done</span>
              <p className="text-[11px] text-gray-500">Rigorous digital background processing protects candidate passports and files.</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow border border-gray-100 space-y-2 text-left">
              <span className="block font-display font-black text-2xl text-emerald-600">Fast GTS</span>
              <span className="block font-bold text-xs text-gray-800">Global Talent Stream</span>
              <p className="text-[11px] text-gray-500">Implements 10-day LMIA and work permit routing for selected IT and dev specialists.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow border border-gray-100 space-y-2 text-left">
              <span className="block font-display font-black text-2xl text-blue-600">PRO Housing</span>
              <span className="block font-bold text-xs text-gray-800">Settlement Support</span>
              <p className="text-[11px] text-gray-500">Shared and temporary accommodation allocations organized with major provincial developers.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow border border-gray-100 space-y-2 text-left">
              <span className="block font-display font-black text-2xl text-purple-600">LMIA Guard</span>
              <span className="block font-bold text-xs text-gray-800">Anti-Fraud Shield</span>
              <p className="text-[11px] text-gray-500">Zero candidate matching commissions. We defend candidate financial integrity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories & Testimonials */}
      <section className="py-20 bg-white" id="testimonials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-black tracking-widest text-brand-red uppercase">Settle with Pride</span>
            <h2 className="font-display font-black text-3xl text-gray-900">Success Stories From Placed Workers</h2>
            <p className="text-gray-600 text-sm col-span-2">
              Feedback from our real sponsored employees currently building outstanding careers across Canada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                className="bg-brand-gray border border-gray-150 p-6 rounded-2xl text-left space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex space-x-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-red text-brand-red" />
                    ))}
                  </div>
                  <p className="text-gray-600 italic text-xs sm:text-sm leading-relaxed">
                    "{test.text}"
                  </p>
                </div>

                <div className="flex items-center space-x-3 pt-4 border-t border-gray-200 mt-4">
                  <img 
                    src={test.photo} 
                    alt={test.name} 
                    className="w-11 h-11 rounded-full object-cover border border-white shadow-md"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-gray-800">{test.name}</h4>
                    <p className="text-[11px] text-gray-400 font-medium">Placed: {test.role} ({test.origin})</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA banner */}
      <section className="py-16 bg-brand-dark text-white relative overflow-hidden" id="contact-cta">
        <div className="absolute inset-0 bg-brand-red mix-blend-overlay opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
            Ready to Begin Your Canadian Journey?
          </h2>
          <p className="max-w-2xl mx-auto text-gray-300 text-sm sm:text-base leading-relaxed">
            Create an employee profile, view active pre-approved LMIAs, upload your credentials securely, and let our verified HR specialists handle your immigration routing.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <button
              onClick={() => setScreen('auth')}
              className="bg-brand-red hover:bg-brand-red-dark text-white font-bold px-8 py-3.5 rounded-xl text-sm shadow-md transition-colors"
            >
              Member Sign In / Register
            </button>
            <button
              onClick={() => setScreen('contact')}
              className="bg-transparent border border-white hover:bg-white hover:text-brand-dark text-white font-bold px-8 py-3.5 rounded-xl text-sm transition-all"
            >
              Inquire HQ Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
