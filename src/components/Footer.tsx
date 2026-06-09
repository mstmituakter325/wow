/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../AppContext';
import { Mail, Phone, MapPin, CheckCircle, ShieldAlert, FileMinus } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setScreen } = useApp();

  return (
    <footer className="bg-brand-dark text-white font-sans pt-16 pb-8 border-t-4 border-brand-red">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Col 1: About and Canadian Pride */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="bg-brand-red p-2 rounded flex items-center justify-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2l1.1 3.2 2.9-.6-1 2.9 3 .9-2.3 2 1.3 2.9-2.7-.9v6.7h-4V13.3l-2.7.9 1.3-2.9-2.3-2 3-.9-1-2.9 2.9.6L12 2z"/>
              </svg>
            </div>
            <span className="font-display font-extrabold text-lg tracking-wider text-white">WOW MOBILE</span>
          </div>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
            Your premium gateway for skilled career integration and fully-compliant Express Entry, LMIA sponsorship, and work visa tracking across Canada.
          </p>
          <div className="bg-red-950/40 border border-brand-red/30 p-3.5 rounded-lg">
            <div className="flex space-x-2">
              <ShieldAlert className="w-5 h-5 text-brand-red shrink-0" />
              <div>
                <h5 className="text-xs font-bold text-gray-200">IRCC Security Guard</h5>
                <p className="text-[11px] text-gray-400 mt-0.5">
                  Wow Mobile conducts LMIA processing in strict conformance with Employment and Social Development Canada (ESDC) standards. We never ask international candidates for job security fees.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Col 2: Useful navigation links */}
        <div>
          <h4 className="text-sm font-display font-bold uppercase tracking-wider text-white mb-6 border-l-2 border-brand-red pl-3">
            Corporate Navigation
          </h4>
          <ul className="space-y-3 text-xs sm:text-sm">
            <li>
              <button onClick={() => setScreen('home')} className="text-gray-400 hover:text-brand-red transition-colors text-left" id="footer-link-home">
                Our Showcase Home
              </button>
            </li>
            <li>
              <button onClick={() => setScreen('careers')} className="text-gray-400 hover:text-brand-red transition-colors text-left" id="footer-link-careers">
                Explore Job Seekers
              </button>
            </li>
            <li>
              <button onClick={() => setScreen('about')} className="text-gray-400 hover:text-brand-red transition-colors text-left" id="footer-link-about">
                About our Sponsoring Agency
              </button>
            </li>
            <li>
              <button onClick={() => setScreen('contact')} className="text-gray-400 hover:text-brand-red transition-colors text-left" id="footer-link-contact">
                Support & Contact Inquiries
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Sponsoring Sectors */}
        <div>
          <h4 className="text-sm font-display font-bold uppercase tracking-wider text-white mb-6 border-l-2 border-brand-red pl-3">
            Sponsorship Sectors
          </h4>
          <ul className="space-y-3 text-xs sm:text-sm text-gray-400">
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
              <span>Long-Haul Freight Logistics (Class 1)</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
              <span>Agriculture & Orchard Workers</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
              <span>Carpentry & Structural Frame Building</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
              <span>Global Talent Stream IT Engineering</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span>
              <span>Senior Culinary & Hospitality Staff</span>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact & Corporate Registry Info */}
        <div className="space-y-4">
          <h4 className="text-sm font-display font-bold uppercase tracking-wider text-white mb-6 border-l-2 border-brand-red pl-3">
            Head Office Canada
          </h4>
          <div className="space-y-3 text-xs sm:text-sm text-gray-400">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-brand-red shrink-0 mt-0.5" />
              <span>80 Spadina Ave Suite 204, Toronto, ON M5V 2J4, Canada</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-brand-red shrink-0" />
              <span>+1 (416) 555-0199</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-brand-red shrink-0" />
              <span>contracts@wowmobile.ca</span>
            </div>
          </div>
          
          <div className="pt-4 border-t border-gray-800">
            <span className="text-[11px] text-gray-500 block">
              Business License: BC-88127390
            </span>
            <span className="text-[11px] text-gray-500 block">
              Ontario Recruitment Registry ID: ON-REC-2026-X99
            </span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500">
        <p>© 2026 Wow Mobile Company Inc. All Rights Reserved. Sponsoring workers globally with Canadian Pride.</p>
        <div className="flex space-x-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-brand-red transition-colors">Privacy Charter</a>
          <span>•</span>
          <a href="#" className="hover:text-brand-red transition-colors">Anti-Fraud Safeguard</a>
          <span>•</span>
          <a href="#" className="hover:text-brand-red transition-colors">ESDC Guidelines</a>
        </div>
      </div>
    </footer>
  );
};
