import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTaraBala } from '../../hooks/useTaraBala';
import { useUserProfile } from '../../hooks/useUserProfile';
import { formatDateShort } from '../../utils/dateTime';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { profile, updateProfile } = useUserProfile();
  const { inAppAlerts, dismissAlert } = useTaraBala();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const lang = profile.language;

  const navItems = [
    { to: '/', labelBn: 'ড্যাশবোর্ড', labelEn: 'Dashboard' },
    { to: '/calendar', labelBn: 'পঞ্জিকা ও পূর্বাভাস', labelEn: 'Calendar' },
    { to: '/business', labelBn: 'ব্যবসা নির্দেশিকা', labelEn: 'Business' },
    { to: '/settings', labelBn: 'সেটিংস', labelEn: 'Settings' },
  ];

  const toggleLanguage = () => {
    updateProfile({ language: lang === 'bn' ? 'en' : 'bn' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFA] text-slate-900">
      {/* Top Bar Contract: 3 zones (Brand — 4 Nav Links — 1 Primary Action) */}
      <header className="sticky top-0 z-30 bg-[#FBFBFA]/95 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-sm"
          >
            {lang === 'bn' ? 'তারা বল' : 'Tara Bala'}
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label={lang === 'bn' ? 'প্রধান নেভিগেশন' : 'Primary Navigation'}
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    isActive
                      ? 'text-slate-950 border-slate-900 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-stone-300'
                  }`
                }
              >
                {lang === 'bn' ? item.labelBn : item.labelEn}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
            >
              {lang === 'bn' ? 'English' : 'বাংলা'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'bn' ? 'মেনু খুলুন বা বন্ধ করুন' : 'Toggle menu'}
              className="md:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-stone-200 bg-white text-slate-700 hover:bg-stone-50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <nav
            aria-label={lang === 'bn' ? 'মোবাইল নেভিগেশন' : 'Mobile Navigation'}
            className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1"
          >
            {navItems.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px] flex items-center ${
                    active
                      ? 'bg-stone-100 text-slate-950 font-semibold'
                      : 'text-slate-600 hover:bg-stone-50 hover:text-slate-900'
                  }`}
                >
                  {lang === 'bn' ? item.labelBn : item.labelEn}
                </Link>
              );
            })}
          </nav>
        )}
      </header>

      {/* Active In-App Transition / Morning Notifications */}
      {inAppAlerts.length > 0 && (
        <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 space-y-2">
          {inAppAlerts.map((alert) => (
            <div
              key={alert.id}
              role="status"
              className="flex items-start justify-between gap-4 rounded-xl border border-stone-200 bg-white px-4 py-3 text-sm"
            >
              <div>
                <p className="font-semibold text-slate-900">{alert.title}</p>
                <p className="text-slate-600 mt-0.5">
                  {alert.body} · {formatDateShort(alert.timestamp, profile.timezone, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dismissAlert(alert.id)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 px-2 py-1"
              >
                {lang === 'bn' ? 'বন্ধ করুন' : 'Dismiss'}
              </button>
            </div>
          ))}
        </div>
      )}

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {children}
      </main>

      <footer className="border-t border-stone-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p className="max-w-2xl leading-relaxed">
            {lang === 'bn'
              ? 'দাবিত্যাগ: এই নির্দেশিকা ঐতিহ্যগত বৈদিক তারা বল ব্যাখ্যার ওপর ভিত্তি করে তৈরি, এটি কোনো বৈজ্ঞানিক ভবিষ্যদ্বাণী নয়। অশুভ তারার কারণে কখনোই চিকিৎসা, আইনি, আর্থিক বা নিরাপত্তাজনিত দায়িত্ব অবহেলা করবেন না।'
              : 'Disclaimer: Guidance reflects traditional Vedic Tara Bala interpretations, not scientifically established predictions. Never neglect medical care, legal obligations, financial duties, or safety.'}
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <Link to="/calendar" className="hover:text-slate-900 transition-colors">
              {lang === 'bn' ? 'মাসিক পঞ্জিকা' : 'Monthly Calendar'}
            </Link>
            <Link to="/settings" className="hover:text-slate-900 transition-colors">
              {lang === 'bn' ? 'প্রোফাইল সেটিংস' : 'Profile Settings'}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
