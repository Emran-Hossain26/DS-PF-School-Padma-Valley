/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { SchoolProvider } from './store/useSchoolStore';
import { PreferencesProvider, usePreferences } from './store/usePreferences';
import { Notice } from './types/school';
import { AnnouncementTicker } from './components/layout/AnnouncementTicker';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/public/HeroSection';
import { HomeOverview, PageRoute } from './components/public/HomeOverview';
import { AboutAndWingsSection } from './components/public/AboutAndWingsSection';
import { NoticeBoardSection } from './components/public/NoticeBoardSection';
import { RoutinesPage } from './components/public/RoutinesPage';
import { ResultsPage } from './components/public/ResultsPage';
import { FeesPage } from './components/public/FeesPage';
import { FacilitiesPage } from './components/public/FacilitiesPage';
import { ActivitiesSection } from './components/public/ActivitiesSection';
import { GallerySection } from './components/public/GallerySection';
import { BlogSection } from './components/public/BlogSection';
import { ReunionSection } from './components/public/ReunionSection';
import { TeachersSection } from './components/public/TeachersSection';
import { AchievementsTestimonialsSection } from './components/public/AchievementsTestimonialsSection';
import { AdmissionSection } from './components/public/AdmissionSection';
import { FooterSection } from './components/public/FooterSection';
import { AdminPanel } from './components/admin/AdminPanel';
import { ToastContainer } from './components/common/ToastContainer';
import { WhatsAppFloat } from './components/common/WhatsAppFloat';
import { ErrorBoundary } from './components/common/ErrorBoundary';

const VALID_PAGES: PageRoute[] = [
  'home',
  'academics',
  'notices',
  'routines',
  'results',
  'fees',
  'facilities',
  'activities',
  'gallery',
  'blog',
  'reunion',
  'faculty',
  'admission',
];

const PAGE_LABELS: Record<PageRoute, { en: string; bn: string }> = {
  home: { en: 'Home', bn: 'হোম' },
  academics: { en: 'Academics & Honors', bn: 'একাডেমিক ও অর্জন' },
  notices: { en: 'Notice Board', bn: 'নোটিশ বোর্ড' },
  routines: { en: 'Routines & Calendar', bn: 'রুটিন ও ক্যালেন্ডার' },
  results: { en: 'Result Portal', bn: 'ফলাফল পোর্টাল' },
  fees: { en: 'Fees & Guidelines', bn: 'ফি কাঠামো' },
  facilities: { en: 'Facilities & Bus', bn: 'সুবিধা ও বাস' },
  activities: { en: 'Activities & Events', bn: 'কার্যক্রম ও অনুষ্ঠান' },
  gallery: { en: 'Photo & Video Gallery', bn: 'গ্যালারি ও ভিডিও' },
  blog: { en: 'School Blog', bn: 'স্কুল ব্লগ' },
  reunion: { en: 'Alumni Reunion 2027', bn: 'পুনর্মিলনী ২০২৭' },
  faculty: { en: 'Faculty & Committee', bn: 'শিক্ষক ও কমিটি' },
  admission: { en: 'Online Admission', bn: 'অনলাইন ভর্তি' },
};

function readInitialRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

const SchoolAppContent: React.FC = () => {
  const { t } = usePreferences();
  const [currentPage, setCurrentPage] = useState<PageRoute>(readInitialRoute);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<Notice | null>(null);

  const navigate = useCallback((page: PageRoute) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashOrPop = () => {
      setCurrentPage(readInitialRoute());
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);
    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = adminOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [adminOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedNotice) {
        setSelectedNotice(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNotice]);

  const handleOpenTickerNotice = (notice: Notice) => {
    setSelectedNotice(notice);
    navigate('notices');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-200">
      <AnnouncementTicker onSelectNotice={handleOpenTickerNotice} />
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {/* Category Page Breadcrumb Bar */}
      {currentPage !== 'home' && (
        <div className="print:hidden bg-slate-100/90 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm" aria-label="Breadcrumb">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-[#0F2A4A] dark:hover:text-white transition-colors"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('Home', 'হোম')}</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <span className="font-semibold text-[#0F2A4A] dark:text-white">
                {t(PAGE_LABELS[currentPage].en, PAGE_LABELS[currentPage].bn)}
              </span>
            </nav>

            <div className="flex items-center gap-1 overflow-x-auto">
              {(
                [
                  'academics',
                  'notices',
                  'routines',
                  'results',
                  'fees',
                  'facilities',
                  'gallery',
                  'blog',
                  'reunion',
                  'faculty',
                  'admission',
                ] as PageRoute[]
              ).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => navigate(p)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    currentPage === p
                      ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800'
                  }`}
                >
                  {t(PAGE_LABELS[p].en.split(' ')[0], PAGE_LABELS[p].bn.split(' ')[0])}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="flex-1 animate-fade-in" key={currentPage}>
        {currentPage === 'home' && (
          <>
            <HeroSection onNavigate={navigate} />
            <HomeOverview onNavigate={navigate} onSelectNotice={setSelectedNotice} />
          </>
        )}

        {currentPage === 'academics' && (
          <>
            <AboutAndWingsSection />
            <AchievementsTestimonialsSection />
          </>
        )}

        {currentPage === 'notices' && (
          <NoticeBoardSection
            selectedNotice={selectedNotice}
            onSelectNotice={setSelectedNotice}
          />
        )}

        {currentPage === 'routines' && <RoutinesPage />}
        {currentPage === 'results' && <ResultsPage />}
        {currentPage === 'fees' && <FeesPage onNavigate={navigate} />}
        {currentPage === 'facilities' && <FacilitiesPage />}
        {currentPage === 'activities' && <ActivitiesSection />}
        {currentPage === 'gallery' && <GallerySection />}
        {currentPage === 'blog' && <BlogSection />}
        {currentPage === 'reunion' && <ReunionSection />}
        {currentPage === 'faculty' && <TeachersSection />}
        {currentPage === 'admission' && <AdmissionSection />}
      </main>

      <FooterSection onOpenAdmin={() => setAdminOpen(true)} onNavigate={navigate} />
      <WhatsAppFloat />

      {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <PreferencesProvider>
        <SchoolProvider>
          <SchoolAppContent />
        </SchoolProvider>
      </PreferencesProvider>
    </ErrorBoundary>
  );
}
