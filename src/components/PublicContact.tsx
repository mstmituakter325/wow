/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Info } from 'lucide-react';

export const PublicContact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Skilled Trade Placement');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const offices = [
    {
      city: 'Toronto Headquarters',
      address: '80 Spadina Ave Suite 204, Toronto, ON M5V 2J4',
      phone: '+1 (416) 555-0199',
      email: 'toronto@wowmobile.ca',
      hours: 'Mon - Fri: 9:00 AM - 5:00 PM EST'
    },
    {
      city: 'Calgary Operations',
      address: '450 6 Ave SW, Calgary, AB T2P 0S2',
      phone: '+1 (587) 987-1234',
      email: 'calgary@wowmobile.ca',
      hours: 'Mon - Fri: 8:30 AM - 4:30 PM MST'
    },
    {
      city: 'Vancouver Service Hub',
      address: '1055 W Georgia St, Vancouver, BC V6E 3P3',
      phone: '+1 (604) 333-0144',
      email: 'vancouver@wowmobile.ca',
      hours: 'Mon - Fri: 9:00 AM - 5:00 PM PST'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="font-sans text-brand-dark bg-brand-gray min-h-screen">
      {/* Intro section */}
      <section className="bg-white py-12 border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-4">
          <span className="text-xs font-black tracking-wider text-brand-red uppercase">
            🍁 Direct HQ Support
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
            Connect With Sponsoring Specialists
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-3xl">
            Whether you are a Canadian employer seeking to solve critical labor constraints or an international worker looking for solid pre-approved LMIA options, our teams are here to guide you.
          </p>
        </div>
      </section>

      {/* Main Core Body */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Side: Contact Form Card */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-gray-150 shadow-sm text-left">
          {submitted ? (
            <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h2 className="font-display font-bold text-2xl text-gray-900">Message Dispatched!</h2>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                Thank you for contacting Wow Mobile. A licensed caseworker matching the subject <strong>"{subject}"</strong> will follow up via your registered email in under 24 business hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setMessage('');
                }}
                className="text-brand-red font-bold text-sm hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-gray-900 mb-2">
                Send an Inquiry Ticket
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter passport name"
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                    id="contact-name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                    id="contact-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Contact Phone Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                    id="contact-phone"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Inquiry Topic</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                    id="contact-topic"
                  >
                    <option value="Skilled Trade Placement">Heavy Class 1 Logistics</option>
                    <option value="Culinary & Kitchen Matches">Culinary & Kitchen Matches</option>
                    <option value="Global Talent GTS (IT)">Global Talent GTS Developers</option>
                    <option value="Employer LMIA Assistance">Canadian Employer LMIA Sponsor Help</option>
                    <option value="Other visa inquiries">Other Visa tracking issues</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Message Content *</label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail your background skills, active passport country, or corporate labor deficits..."
                  className="w-full bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-red focus:bg-white transition-all text-gray-800"
                  id="contact-message"
                />
              </div>

              <button
                type="submit"
                className="bg-brand-red hover:bg-brand-red-dark text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm shadow flex items-center justify-center space-x-2"
                id="btn-send-contact"
              >
                <span>Dispatch Inquiry</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Right Side: Office Nodes & Maps Simulation */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-brand-dark p-6 sm:p-8 rounded-3xl text-left border border-gray-800 text-white space-y-6">
            <h3 className="font-display font-bold text-lg text-white">Wow Mobile Maple Offices</h3>
            
            <div className="space-y-4">
              {offices.map((office, idx) => (
                <div key={idx} className="border-b border-gray-800 pb-4 last:border-0 last:pb-0">
                  <h4 className="font-bold text-sm text-brand-red">{office.city}</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{office.address}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mt-2 text-[11px] text-gray-300">
                    <span className="flex items-center">
                      <Phone className="w-3.5 h-3.5 text-brand-red mr-1 shrink-0" />
                      {office.phone}
                    </span>
                    <span className="flex items-center">
                      <Mail className="w-3.5 h-3.5 text-brand-red mr-1 shrink-0" />
                      {office.email}
                    </span>
                  </div>
                  <span className="flex items-center mt-1 text-[10px] text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    {office.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Google Map Simulation Component */}
          <div className="bg-white rounded-3xl border border-gray-150 overflow-hidden shadow-sm p-4 space-y-3">
            <div className="flex justify-between items-center px-2">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">🍁 Interactive Location Radar</span>
              <span className="text-[10px] bg-red-100 text-brand-red px-2 py-0.5 rounded font-black">CANADIAN GRID</span>
            </div>
            
            {/* Visual vector-looking mock map rendering */}
            <div className="relative aspect-video bg-gray-150 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-200">
              {/* Map grid lines simulation */}
              <div className="absolute inset-0 bg-grid opacity-20 bg-[radial-gradient(#D62828_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              {/* Stylized vector map shape labels */}
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest absolute hover:opacity-80">CANADA MAP RADAR</span>
              
              {/* Pin 1: Vancouver */}
              <div className="absolute left-[15%] top-[55%] flex flex-col items-center group cursor-pointer">
                <div className="w-3 h-3 bg-brand-red rounded-full ring-4 ring-brand-red-light animate-bounce"></div>
                <span className="bg-brand-dark text-white rounded text-[8px] font-sans px-1 py-0.2 mt-1 shadow-md opacity-90">Vancouver</span>
              </div>

              {/* Pin 2: Calgary */}
              <div className="absolute left-[35%] top-[50%] flex flex-col items-center group cursor-pointer">
                <div className="w-3 h-3 bg-brand-red rounded-full ring-4 ring-brand-red-light animate-bounce"></div>
                <span className="bg-brand-dark text-white rounded text-[8px] font-sans px-1 py-0.2 mt-1 shadow-md opacity-90">Calgary</span>
              </div>

              {/* Pin 3: Toronto */}
              <div className="absolute right-[25%] top-[70%] flex flex-col items-center group cursor-pointer">
                <div className="w-4 h-4 bg-brand-dark border-2 border-brand-red rounded-full ring-4 ring-brand-red-light animate-pulse"></div>
                <span className="bg-brand-red text-white font-bold rounded text-[8px] font-sans px-1.5 py-0.5 mt-1 shadow-md">Toronto HQ</span>
              </div>
            </div>
            
            <p className="text-[11px] text-gray-400 text-center">
              Radar displays active IRCC integration coordinators. Hover on regions to pinpoint office clusters.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
};
