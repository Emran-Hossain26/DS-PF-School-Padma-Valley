import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ShieldCheck, ChevronDown } from 'lucide-react';
import { SchoolCrest } from '../common/SchoolCrest';
import { usePreferences } from '../../store/usePreferences';
import { PageRoute } from '../public/HomeOverview';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenAdmin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onOpenAdmin }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const { t } = usePreferences();

  const primaryLinks: Array<{ label: string; page: PageRoute }> = [
    { label: t('Academics', 'একাডেমিক'), page: 'academics' },
    { label: t('Notices', 'নোটিশ'), page: 'notices' },
    { label: t('Blog', 'ব্লগ'), page: 'blog' },
    { label: t('Reunion', 'পুনর্মিলনী'), page: 'reunion' },
  ];

  const moreLinks: Array<{ label: string; page: PageRoute }> = [
    { label: t('Routines & Calendar', 'রুটিন ও ক্যালেন্ডার'), page: 'routines' },
    { label: t('Result Portal', 'ফলাফল পোর্টাল'), page: 'results' },
    { label: t('Tuition & Fees', 'ফি কাঠামো'), page: 'fees' },
    { label: t('Facilities & Bus', 'সুবিধা ও বাস রুট'), page: 'facilities' },
    { label: t('Activities', 'কার্যক্রম'), page: 'activities' },
    { label: t('Gallery & Videos', 'গ্যালারি ও ভিডিও'), page: 'gallery' },
    { label: t('Faculty & Committee', 'শিক্ষক ও কমিটি'), page: 'faculty' },
    { label: t('Admission', 'ভর্তি আবেদন'), page: 'admission' },
  ];

  const isMoreActive = moreLinks.some((l) => l.page === currentPage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const go = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-slate-200 dark:border-slate-800 shadow-sm'
          : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (goes to Home page) */}
        <button
          type="button"
          onClick={() => go('home')}
          className="inline-flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-md"
        >
          <SchoolCrest className="w-8 h-8 shrink-0" />
          <span className="font-display text-xl font-bold tracking-tight text-[#0F2A4A] dark:text-white">
            {t('Padma Valley', 'পদ্মা ভ্যালি')}
          </span>
        </button>

        {/* Zone 2: 5 concise single-line page controls */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Primary Navigation"
        >
          {primaryLinks.map((link) => {
            const active = currentPage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => go(link.page)}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#10B981] after:transition-all after:duration-200 ${
                  active
                    ? 'text-[#0F2A4A] dark:text-white font-semibold after:w-full'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          {/* Dropdown for Activities, Gallery, Faculty, Admission */}
          <div ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#10B981] after:transition-all after:duration-200 ${
                isMoreActive
                  ? 'text-[#0F2A4A] dark:text-white font-semibold after:w-full'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white after:w-0 hover:after:w-full'
              }`}
            >
              <span>{t('Explore', 'আরও')}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {moreOpen && (
              <div
                className="absolute right-0 mt-2.5 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-1.5 z-50 animate-fade-in"
                role="menu"
              >
                {moreLinks.map((item) => {
                  const active = currentPage === item.page;
                  return (
                    <button
                      key={item.page}
                      type="button"
                      role="menuitem"
                      onClick={() => go(item.page)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        active
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#047857] dark:text-[#10B981] font-semibold'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F2A4A] dark:bg-[#10B981] dark:text-[#091A2E] hover:bg-[#163A63] dark:hover:bg-[#34D399] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
          >
            <ShieldCheck
              className="w-4 h-4 text-[#10B981] dark:text-[#091A2E] shrink-0"
              aria-hidden="true"
            />
            <span>{t('Admin Panel', 'অ্যাডমিন প্যানেল')}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#0F2A4A] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-4 space-y-1 animate-fade-in"
          aria-label="Mobile Navigation"
        >
          <button
            type="button"
            onClick={() => go('home')}
            className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
              currentPage === 'home'
                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#047857] dark:text-[#10B981] font-semibold'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {t('Home', 'হোম')}
          </button>
          {[...primaryLinks, ...moreLinks].map((link) => (
            <button
              key={link.page}
              type="button"
              onClick={() => go(link.page)}
              className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                currentPage === link.page
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-[#047857] dark:text-[#10B981] font-semibold'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
