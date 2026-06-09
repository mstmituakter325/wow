/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PublicHome } from './components/PublicHome';
import { PublicAbout } from './components/PublicAbout';
import { PublicCareers } from './components/PublicCareers';
import { PublicContact } from './components/PublicContact';
import { AuthPage } from './components/AuthPage';
import { EmployeePortal } from './components/EmployeePortal';
import { HRDashboard } from './components/HRDashboard';

const AppContent: React.FC = () => {
  const { currentScreen, currentUser } = useApp();

  return (
    <div className="flex flex-col min-h-screen bg-brand-gray text-brand-dark" id="app-root-shell">
      {/* Dynamic Header */}
      <Header />

      {/* Main Core View Router Screen */}
      <main className="flex-grow">
        {(() => {
          switch (currentScreen) {
            case 'home':
              return <PublicHome />;
            case 'about':
              return <PublicAbout />;
            case 'careers':
              return <PublicCareers />;
            case 'contact':
              return <PublicContact />;
            case 'auth':
              return <AuthPage />;
            case 'portal':
              if (currentUser) {
                if (currentUser.role === 'hr') {
                  return <HRDashboard />;
                } else {
                  return <EmployeePortal />;
                }
              }
              return <AuthPage />;
            default:
              return <PublicHome />;
          }
        })()}
      </main>

      {/* Corporate Compliance Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

