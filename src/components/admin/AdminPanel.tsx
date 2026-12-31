import React, { useState } from 'react';
import {
  LayoutDashboard,
  Bell,
  Calendar,
  BookOpen,
  Images,
  Settings,
  Inbox,
  Users,
  ArrowLeft,
  RotateCcw,
  Sun,
  Moon,
  CalendarClock,
  Trophy,
  UserCheck,
  CloudUpload,
  LogOut,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { DIGISHEBA_PARTNER } from '../../data/seedData';
import { SchoolCrest } from '../common/SchoolCrest';
import { AdminNoticesTab } from './AdminNoticesTab';
import { AdminActivitiesTab } from './AdminActivitiesTab';
import { AdminBlogsTab } from './AdminBlogsTab';
import { AdminGalleryTab } from './AdminGalleryTab';
import { AdminSchoolInfoTab } from './AdminSchoolInfoTab';
import { AdminInquiriesTab } from './AdminInquiriesTab';
import { AdminReunionTab } from './AdminReunionTab';
import { AdminPeopleTab } from './AdminPeopleTab';
import { AdminAcademicsTab } from './AdminAcademicsTab';
import { AdminHonorsTab } from './AdminHonorsTab';

type AdminTab =
  | 'overview'
  | 'notices'
  | 'academics'
  | 'activities'
  | 'blogs'
  | 'gallery'
  | 'people'
  | 'honors'
  | 'reunion'
  | 'inquiries'
  | 'info';

interface AdminPanelProps {
  onClose: () => void;
}

const SIDEBAR_ITEMS: Array<{ id: AdminTab; label: string; icon: React.ElementType }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'academics', label: 'Routines/Fees/Results', icon: CalendarClock },
  { id: 'activities', label: 'Activities', icon: Calendar },
  { id: 'blogs', label: 'Blog Posts', icon: BookOpen },
  { id: 'gallery', label: 'Gallery & Videos', icon: Images },
  { id: 'people', label: 'Teachers & Committee', icon: UserCheck },
  { id: 'honors', label: 'Honors & Reviews', icon: Trophy },
  { id: 'reunion', label: 'Reunion RSVPs', icon: Users },
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  { id: 'info', label: 'School Info', icon: Settings },
];

export const AdminPanel: React.FC<AdminPanelProps> = ({ onClose }) => {
  const {
    data,
    user,
    isAdmin,
    cloudConnected,
    demoMode,
    setDemoMode,
    signInWithGoogle,
    signOutUser,
    seedCloudData,
    resetDemoData,
  } = useSchoolStore();
  const { theme, toggleTheme, lang, setLang } = usePreferences();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [seeding, setSeeding] = useState(false);

  const canAccess = isAdmin || demoMode;

  const newInquiryCount = data.inquiries.filter((i) => i.status === 'New').length;
  const reunionSeats = data.reunionRsvps.reduce(
    (sum, r) => (r.status !== 'Cancelled' ? sum + r.guests : sum),
    0
  );

  const handleSeedCloud = async () => {
    setSeeding(true);
    await seedCloudData();
    setSeeding(false);
  };

  if (!canAccess) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0F2A4A]/95 dark:bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-2xl text-center">
          <div className="w-12 h-12 mx-auto rounded-xl bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center text-[#047857] dark:text-[#10B981] mb-4">
            <Lock className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
            School Admin Portal
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Sign in with your authorized Google account to sync live changes to Cloud Firestore, or explore safely in local Demo Preview Mode.
          </p>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={signInWithGoogle}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Sign in with Google (Cloud Admin)</span>
            </button>

            <button
              type="button"
              onClick={() => setDemoMode(true)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 dark:border-slate-700 text-[#0F2A4A] dark:text-white text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <span>Preview Demo Mode (Local Only)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="mt-2 text-xs font-medium text-slate-500 hover:text-[#0F2A4A] dark:hover:text-white"
            >
              ← Back to Public Website
            </button>
          </div>
          <p className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Courtesy of {DIGISHEBA_PARTNER.brandName} ({DIGISHEBA_PARTNER.websiteLabel})
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#F1F5F9] dark:bg-slate-950 flex flex-col lg:flex-row overflow-hidden animate-fade-in">
      {/* Sidebar */}
      <aside className="bg-[#0F2A4A] dark:bg-[#091A2E] text-white lg:w-64 shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r border-white/10">
        <div className="px-5 py-4 flex items-center justify-between lg:justify-start gap-3 border-b border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <SchoolCrest className="w-8 h-8 shrink-0" variant="light" />
            <div className="min-w-0">
              <p className="font-display text-base font-bold text-white leading-tight truncate">
                Padma Valley
              </p>
              <p className="text-[11px] text-[#10B981] font-medium truncate">
                {isAdmin && !demoMode ? 'Cloud Admin' : 'Local Demo Preview'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 rounded-lg transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back</span>
          </button>
        </div>

        <nav
          className="flex lg:flex-col gap-1 p-2 lg:p-3 overflow-x-auto lg:overflow-y-auto flex-1"
          aria-label="Admin sections"
        >
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex lg:w-full items-center justify-between gap-2.5 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#10B981] text-[#091A2E] font-semibold'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'inquiries' && newInquiryCount > 0 && (
                  <span
                    className={`text-[11px] font-bold px-1.5 py-0.5 rounded tabular-nums ${
                      active ? 'bg-[#091A2E] text-white' : 'bg-[#F59E0B] text-[#091A2E]'
                    }`}
                  >
                    {newInquiryCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:block p-3 border-t border-white/10 space-y-2">
          {user ? (
            <button
              type="button"
              onClick={signOutUser}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="truncate">Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-[#091A2E] bg-[#10B981] hover:bg-[#34D399] rounded-lg transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign in for Cloud Sync</span>
            </button>
          )}
          <button
            type="button"
            onClick={resetDemoData}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Local Data</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Website</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 flex items-center justify-between gap-4 shrink-0">
          <div className="text-sm text-slate-500 dark:text-slate-400 truncate">
            Admin Panel /{' '}
            <span className="font-semibold text-[#0F2A4A] dark:text-white">
              {SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label}
            </span>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors ${
                  lang === 'en'
                    ? 'bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('bn')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors ${
                  lang === 'bn'
                    ? 'bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                বাংলা
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#0F2A4A] dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <span>View Public Site</span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-5 sm:p-8">
          <div className="max-w-5xl mx-auto">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h1 className="font-display text-3xl font-bold text-[#0F2A4A] dark:text-white">
                      School Admin Dashboard
                    </h1>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                      {isAdmin && !demoMode
                        ? `Signed in as ${user?.email} · Cloud Firestore Sync Active${cloudConnected ? '' : ' (Offline cache)'}.`
                        : 'Running in Local Demo Preview Mode. Sign in with an authorized Admin Google account to sync changes to Cloud Firestore.'}
                    </p>
                  </div>

                  {isAdmin && !demoMode && (
                    <button
                      type="button"
                      disabled={seeding}
                      onClick={handleSeedCloud}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] text-xs font-semibold hover:opacity-95 disabled:opacity-50 shrink-0"
                    >
                      <CloudUpload className="w-4 h-4" aria-hidden="true" />
                      <span>{seeding ? 'Syncing...' : 'Seed Sample Data to Cloud'}</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveTab('notices')}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-left hover:border-[#10B981] transition-colors"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Live Notices</p>
                    <p className="mt-2 font-display text-3xl font-bold text-[#0F2A4A] dark:text-white tabular-nums">{data.notices.length}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">{data.notices.filter((n) => n.urgent).length} on ticker</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('academics')}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-left hover:border-[#10B981] transition-colors"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Published Results</p>
                    <p className="mt-2 font-display text-3xl font-bold text-[#0F2A4A] dark:text-white tabular-nums">{data.results.length}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">{data.routines.length} routines</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('inquiries')}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-left hover:border-[#10B981] transition-colors"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Admission Inquiries</p>
                    <p className="mt-2 font-display text-3xl font-bold text-[#0F2A4A] dark:text-white tabular-nums">{data.inquiries.length}</p>
                    <p className="mt-1 text-xs text-[#B45309] dark:text-[#F59E0B] font-medium tabular-nums">{newInquiryCount} awaiting review</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('reunion')}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-left hover:border-[#10B981] transition-colors"
                  >
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Reunion RSVPs</p>
                    <p className="mt-2 font-display text-3xl font-bold text-[#0F2A4A] dark:text-white tabular-nums">{data.reunionRsvps.length}</p>
                    <p className="mt-1 text-xs text-[#047857] dark:text-[#10B981] font-medium tabular-nums">{reunionSeats} seats reserved</p>
                  </button>
                </div>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6">
                  <h2 className="text-base font-bold text-[#0F2A4A] dark:text-white mb-4">Quick Management</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {SIDEBAR_ITEMS.filter((i) => i.id !== 'overview').map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveTab(item.id)}
                          className="flex items-center gap-3 p-3.5 text-left rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-[#10B981] transition-colors"
                        >
                          <Icon className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0" aria-hidden="true" />
                          <span className="text-sm font-semibold text-[#0F2A4A] dark:text-white">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notices' && <AdminNoticesTab />}
            {activeTab === 'academics' && <AdminAcademicsTab />}
            {activeTab === 'activities' && <AdminActivitiesTab />}
            {activeTab === 'blogs' && <AdminBlogsTab />}
            {activeTab === 'gallery' && <AdminGalleryTab />}
            {activeTab === 'people' && <AdminPeopleTab />}
            {activeTab === 'honors' && <AdminHonorsTab />}
            {activeTab === 'reunion' && <AdminReunionTab />}
            {activeTab === 'inquiries' && <AdminInquiriesTab />}
            {activeTab === 'info' && <AdminSchoolInfoTab />}
          </div>
        </main>
      </div>
    </div>
  );
};
