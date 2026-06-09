/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, Compass, Users, Building2, MapPin, Milestone, Goal } from 'lucide-react';

export const PublicAbout: React.FC = () => {
  const leaders = [
    {
      name: 'Robert Sterling',
      role: 'CEO & Principal Counsel',
      credentials: 'RCIC #R53982',
      photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&q=80',
      bio: 'Robert has over 18 years of active experience arguing immigration frameworks at provincial nominee tables and direct federal agencies.'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Senior Director HR & Placement',
      credentials: 'CHRP Specialist',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&q=80',
      bio: 'Sarah manages our extensive employer network across Ontario, Alberta, and British Columbia, audit-locking stable placements.'
    },
    {
      name: 'Dr. Arthur Dupont',
      role: 'Global Compliance Ombudsman',
      credentials: 'Canadian Labor Law PhD',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&q=80',
      bio: 'Arthur ensures that Wow Mobile’s recruiting files follow the strictest guidelines of Employment and Social Development Canada (ESDC).'
    }
  ];

  const values = [
    {
      title: 'Structural Integrity',
      desc: 'We never charge matching commissions. We defend foreign workers from exploitative agents and ensure real living wages.',
      icon: ShieldCheck
    },
    {
      title: 'Digital Transparency',
      desc: 'Through our customized employee portal, workers directly control their passport records, visa logs, and job status in real-time.',
      icon: Compass
    },
    {
      title: 'Strategic Alignment',
      desc: 'We only place candidates into high-demand industries where employer sponsorship is backed by pre-approved government LMIA quotes.',
      icon: Users
    }
  ];

  const offices = [
    {
      city: 'Toronto (HQ)',
      address: '80 Spadina Ave Suite 204, Toronto, ON M5V 2J4',
      phone: '+1 (416) 555-0199',
      scope: 'Corporate Counsel, LMIA Audits, IT Logistics',
      photo: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=400&h=250&fit=crop&q=80'
    },
    {
      city: 'Calgary Branch',
      address: '450 6 Ave SW, Calgary, AB T2P 0S2',
      phone: '+1 (587) 987-1234',
      scope: 'Heavy Transport Operators, Field Agriculture',
      photo: 'https://images.unsplash.com/photo-1512418490979-9179599339e0?w=400&h=250&fit=crop&q=80'
    },
    {
      city: 'Vancouver Hub',
      address: '1055 W Georgia St, Vancouver, BC V6E 3P3',
      phone: '+1 (604) 333-0144',
      scope: 'Hospitality Staffing, Seafood Processing, Culinary Match',
      photo: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=400&h=250&fit=crop&q=80'
    }
  ];

  return (
    <div className="font-sans text-brand-dark bg-brand-gray min-h-screen">
      {/* Intro Banner */}
      <section className="bg-white py-16 sm:py-24 border-b border-gray-150">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-red-light text-brand-red uppercase tracking-wider">
            🍁 Sponsoring Professionals Safely
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-gray-900 tracking-tight">
            Our Mission is Your Legal Integration in Canada
          </h1>
          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            Wow Mobile Company is a licensed recruitment consultancy that connects international skilled resources to verified labor deficits in Canadian industries. We support employees, manage credentials, process immigration documentation, and organize permanent settlement pathways.
          </p>
        </div>
      </section>

      {/* Vision & Mission bento */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm text-left flex flex-col justify-between">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-brand-red/10 text-brand-red rounded-xl flex items-center justify-center">
                <Milestone className="w-6 h-6" />
              </div>
              <h2 className="font-display font-extrabold text-2xl text-gray-900">Our Vision Statement</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                To stand as Canada's most secure and ethical foreign hiring platform. We believe immigration is a core component of Canadian infrastructure and we build the software and legal channels to make immigration straightforward, compliant, and dignified.
              </p>
            </div>
            <span className="text-[11px] font-bold text-gray-400 block pt-6 border-t border-gray-100 mt-6 uppercase">Wow Mobile Integrity Framework</span>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-gray-100 shadow-sm text-left flex flex-col justify-between">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
                <Goal className="w-6 h-6" />
              </div>
              <h2 className="font-display font-extrabold text-2xl text-gray-900">Our Mission Mandate</h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                We work relentlessly to eradicate fraudulent recruitment models. By pairing digital state tracking (visa updates, employment lockers) with direct legal vetting, we guarantee that every sponsorship card offered leads to a secure, vetted Canadian job.
              </p>
            </div>
            <span className="text-[11px] font-bold text-gray-400 block pt-6 border-t border-gray-100 mt-6 uppercase">Certified ESDC / IRCC Agent</span>
          </div>
        </div>
      </section>

      {/* Corporate Values */}
      <section className="bg-brand-dark text-white py-20" id="values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-brand-red tracking-wider uppercase">High-Integrity Framework</span>
            <h2 className="font-display font-bold text-3xl">Corporate Values We Stand For</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl text-left space-y-4">
                  <div className="w-12 h-12 bg-brand-red rounded-xl flex items-center justify-center text-white">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">{v.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership portraits */}
      <section className="py-20 bg-white" id="leadership">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider">Meet Sponsoring Counsel</span>
            <h2 className="font-display font-black text-3xl text-gray-900">Our Executive Leadership</h2>
            <p className="text-gray-600 text-xs sm:text-sm">
              Certified consultants registered with the College of Immigration and Citizenship Consultants (CICC).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {leaders.map((leader, i) => (
              <div key={i} className="bg-brand-gray border border-gray-150 rounded-2xl p-6 text-left space-y-4 shadow-sm hover:shadow-md transition-shadow">
                <img 
                  src={leader.photo} 
                  alt={leader.name} 
                  className="w-20 h-20 rounded-full object-cover border-2 border-brand-red shadow"
                />
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-gray-900">{leader.name}</h3>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-brand-red font-bold uppercase">{leader.role}</span>
                    <span className="font-mono text-gray-500 font-semibold bg-white px-2 py-0.5 rounded border border-gray-100 shadow-sm">{leader.credentials}</span>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-650 leading-relaxed pt-2 border-t border-gray-200">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Canadian Office networks */}
      <section className="py-20 bg-brand-gray border-t border-gray-150" id="offices">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-brand-red uppercase tracking-wider">National Placement network</span>
            <h2 className="font-display font-black text-3xl text-gray-900">Certified Canadian Branches</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                <div className="space-y-4">
                  <img src={office.photo} alt={office.city} className="w-full h-48 object-cover" />
                  <div className="p-6 space-y-3 text-left">
                    <h3 className="font-display font-bold text-xl text-brand-dark flex items-center space-x-2">
                      <Building2 className="w-5 h-5 text-brand-red" />
                      <span>{office.city}</span>
                    </h3>
                    <div className="space-y-1 text-xs text-gray-500 font-medium">
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-4 h-4 text-brand-red shrink-0" />
                        <span>{office.address}</span>
                      </div>
                      <div className="pt-2">
                        <span className="block text-[10px] text-gray-400 uppercase font-bold">Primary Scope</span>
                        <span className="text-gray-700 text-xs font-semibold">{office.scope}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50 border-t border-gray-100 text-left">
                  <span className="text-[10px] text-gray-400 font-bold block uppercase">Phone Intake Dial</span>
                  <span className="font-mono text-sm text-brand-dark font-bold">{office.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
