/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Menu, X, Bell, User, LogOut, Briefcase, FileCheck, HelpCircle, ShieldAlert } from 'lucide-react';

export const Header: React.FC = () => {
  const { currentScreen, setScreen, currentUser, logout, notifications, markNotificationsAsRead } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  // Filter notifications belonging to current logged-in user
  const userNotifications = currentUser 
    ? notifications.filter(n => n.userId === currentUser.email) 
    : [];
  const unreadCount = userNotifications.filter(n => !n.isRead).length;

  const handleMarkAllRead = () => {
    if (currentUser) {
      markNotificationsAsRead(currentUser.email);
    }
  };

  const navItems = [
    { label: 'Home', screen: 'home' as const },
    { label: 'Careers & Jobs', screen: 'careers' as const },
    { label: 'About Us', screen: 'about' as const },
    { label: 'Contact', screen: 'contact' as const }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      {/* Top micro-bar for agency credentialing & localization */}
      <div className="hidden sm:flex bg-brand-dark text-white text-xs py-2 px-6 justify-between items-center font-sans">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-gray-300">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            IRCC Approved Sponsoring Agency • Lic #M260-84491
          </span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-300">HQ: Toronto, ON, Canada</span>
        </div>
        <div className="flex items-center space-x-4">
          <a href="tel:+14165550199" className="text-gray-300 hover:text-brand-red transition-colors">+1 (416) 555-0199</a>
          <span className="text-gray-400">|</span>
          <a href="mailto:info@wowmobile.ca" className="text-gray-300 hover:text-brand-red transition-colors">info@wowmobile.ca</a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <button 
          onClick={() => setScreen('home')} 
          className="flex items-center space-x-3 text-left focus:outline-none focus:ring-2 focus:ring-brand-red rounded-lg p-1"
          id="nav-logo"
        >
          {/* Custom Canadian-themed brand logo with Maple Leaf badge */}
          <div className="bg-brand-red text-white p-2.5 rounded-lg shadow-md flex items-center justify-center transition-transform hover:scale-105">
            <svg 
              className="w-6 h-6 fill-current" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Maple Leaf path */}
              <path d="M12 2l1.1 3.2 2.9-.6-1 2.9 3 .9-2.3 2 1.3 2.9-2.7-.9v6.7h-4V13.3l-2.7.9 1.3-2.9-2.3-2 3-.9-1-2.9 2.9.6L12 2z"/>
            </svg>
          </div>
          <div>
            <span className="font-display font-extrabold text-xl tracking-tight text-brand-dark block leading-tight">
              WOW MOBILE
            </span>
            <span className="font-sans text-xs tracking-wider text-brand-red font-semibold block uppercase">
              RECRUITMENT & IMMIGRATION
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex space-x-1 font-sans font-medium text-sm">
          {navItems.map((item) => {
            const isActive = currentScreen === item.screen;
            return (
              <button
                key={item.screen}
                onClick={() => setScreen(item.screen)}
                className={`px-4 py-2 rounded-lg transition-all duration-150 ${
                  isActive 
                    ? 'text-brand-red bg-brand-red-light font-semibold' 
                    : 'text-gray-600 hover:text-brand-red hover:bg-gray-50'
                }`}
                id={`nav-link-${item.screen}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right side interactions: Notify & Auth */}
        <div className="flex items-center space-x-3">
          {currentUser && (
            <div className="relative">
              <button
                onClick={() => setNotificationOpen(!notificationOpen)}
                className="p-2 text-gray-500 hover:text-brand-red hover:bg-gray-50 rounded-lg transition-colors relative"
                aria-label="Toggle notifications"
                id="btn-notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-brand-red text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Box */}
              {notificationOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-150 flex justify-between items-center">
                    <span className="font-semibold text-sm text-gray-800">Notifications ({userNotifications.length})</span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={handleMarkAllRead} 
                        className="text-xs text-brand-red hover:underline font-medium"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {userNotifications.length === 0 ? (
                      <div className="px-4 py-6 text-center text-gray-400 text-xs">
                        No notifications yet.
                      </div>
                    ) : (
                      userNotifications.map((n) => (
                        <div 
                          key={n.id} 
                          className={`px-4 py-3 border-b border-gray-50 hover:bg-gray-50 transition-colors ${!n.isRead ? 'bg-red-50/50' : ''}`}
                        >
                          <div className="flex justify-between items-start">
                            <span className="font-semibold text-xs text-gray-800">{n.title}</span>
                            <span className="text-[9px] text-gray-400">{n.date}</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">{n.content}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Member Area Portal button */}
          {currentUser ? (
            <div className="hidden sm:flex items-center space-x-2 bg-gray-50 border border-gray-100 p-1.5 rounded-lg">
              <img 
                src={currentUser.photo} 
                alt={currentUser.fullName} 
                className="w-8 h-8 rounded-full border border-white shadow-sm object-cover"
              />
              <div className="text-left font-sans mr-2">
                <span className="block text-xs font-semibold text-gray-800 truncate max-w-[120px]">{currentUser.fullName}</span>
                <span className={`inline-block px-1.5 py-0.2 text-[9px] font-bold tracking-wide rounded uppercase ${
                  currentUser.role === 'hr' ? 'bg-red-100 text-brand-red' : 'bg-blue-100 text-blue-700'
                }`}>
                  {currentUser.role === 'hr' ? 'HR Specialist' : currentUser.employeeId}
                </span>
              </div>
              <button
                onClick={() => setScreen('portal')}
                className="bg-brand-dark hover:bg-brand-red text-white text-xs px-3 py-1.5 rounded-md font-semibold transition-colors"
                id="header-btn-portal"
              >
                Dashboard
              </button>
              <button
                onClick={logout}
                className="text-gray-400 hover:text-brand-red p-1.5 hover:bg-red-50 rounded-md transition-all"
                title="Sign Out"
                id="header-btn-logout-icon"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setScreen('auth')}
              className="bg-brand-red hover:bg-brand-red-dark text-white font-sans text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-150 flex items-center space-x-2"
              id="header-btn-login"
            >
              <User className="w-4 h-4" />
              <span>Portal Sign In</span>
            </button>
          )}

          {/* Tablet/Mobile Hamburger triggers */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-brand-red hover:bg-gray-100 rounded-lg transition-colors"
            id="mobile-menu-trigger"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white py-4 px-6 space-y-3 shadow-inner">
          <div className="flex flex-col space-y-2 font-sans font-medium">
            {navItems.map((item) => (
              <button
                key={item.screen}
                onClick={() => {
                  setScreen(item.screen);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-lg transition-colors ${
                  currentScreen === item.screen 
                    ? 'text-brand-red bg-brand-red-light font-bold' 
                    : 'text-gray-700 hover:text-brand-red hover:bg-gray-50'
                }`}
                id={`mobile-nav-link-${item.screen}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <hr className="border-gray-100" />

          {/* Mobile Auth actions */}
          {currentUser ? (
            <div className="space-y-3 pb-2 pt-1 font-sans">
              <div className="flex items-center space-x-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <img 
                  src={currentUser.photo} 
                  alt={currentUser.fullName} 
                  className="w-10 h-10 rounded-full object-cover border border-brand-red-light"
                />
                <div>
                  <h4 className="text-sm font-semibold text-brand-dark">{currentUser.fullName}</h4>
                  <p className="text-xs text-gray-400">{currentUser.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 text-[9px] font-extrabold tracking-wide rounded bg-brand-red-light text-brand-red uppercase">
                    {currentUser.role === 'hr' ? 'HR Sponsoring Specialist' : currentUser.employeeId}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setScreen('portal');
                    setMobileMenuOpen(false);
                  }}
                  className="bg-brand-red hover:bg-brand-red-dark text-white py-2 rounded-lg text-sm text-center font-bold shadow transition-colors"
                >
                  My Dashboard
                </button>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="bg-gray-150 hover:bg-gray-200 text-gray-700 py-2 rounded-lg text-sm font-bold border border-gray-250 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => {
                setScreen('auth');
                setMobileMenuOpen(false);
              }}
              className="w-full bg-brand-dark text-white text-center py-2.5 rounded-lg text-sm font-bold shadow-md hover:bg-brand-red transition-all"
            >
              Sign In to Job Portal
            </button>
          )}
        </div>
      )}
    </header>
  );
};
