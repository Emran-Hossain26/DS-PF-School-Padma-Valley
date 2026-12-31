import React from 'react';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  Images,
  Users,
  GraduationCap,
  Sparkles,
  CalendarClock,
  Award,
  Wallet,
  Building2,
} from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { Notice } from '../../types/school';
import { formatDisplayDate } from '../../utils/formatDate';
import { SafeImage } from '../common/SafeImage';

export type PageRoute =
  | 'home'
  | 'academics'
  | 'notices'
  | 'routines'
  | 'results'
  | 'fees'
  | 'facilities'
  | 'activities'
  | 'gallery'
  | 'blog'
  | 'reunion'
  | 'faculty'
  | 'admission';

interface HomeOverviewProps {
  onNavigate: (page: PageRoute) => void;
  onSelectNotice: (notice: Notice) => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({ onNavigate, onSelectNotice }) => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();

  const latestNotices = [...data.notices]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  const latestBlogs = [...data.blogs]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 2);

  const directoryCards: Array<{
    page: PageRoute;
    icon: React.ElementType;
    titleEn: string;
    titleBn: string;
    descEn: string;
    descBn: string;
    countLabel: string;
  }> = [
    {
      page: 'academics',
      icon: GraduationCap,
      titleEn: 'Academics & Wings',
      titleBn: 'একাডেমিক ও শাখাসমূহ',
      descEn: 'Primary (Play–Class 5), Secondary streams, Principal’s note & honors.',
      descBn: 'প্রাথমিক (প্লে–৫ম), মাধ্যমিক বিভাগ, অধ্যক্ষের বাণী ও অর্জন।',
      countLabel: t('2 Wings', '২টি শাখা'),
    },
    {
      page: 'notices',
      icon: Bell,
      titleEn: 'Notice Board',
      titleBn: 'নোটিশ বোর্ড',
      descEn: 'Category-filtered school announcements with print & downloads.',
      descBn: 'বিভাগভিত্তিক স্কুল ঘোষণা, প্রিন্ট ও ডাউনলোড সুবিধা।',
      countLabel: `${data.notices.length} ${t('Notices', 'টি নোটিশ')}`,
    },
    {
      page: 'routines',
      icon: CalendarClock,
      titleEn: 'Routines & Calendar',
      titleBn: 'রুটিন ও ক্যালেন্ডার',
      descEn: 'Class timetables, SSC exam routines & academic year dates.',
      descBn: 'ক্লাস রুটিন, পরীক্ষার সময়সূচি ও বার্ষিক ক্যালেন্ডার।',
      countLabel: `${data.routines.length} ${t('Schedules', 'টি সূচি')}`,
    },
    {
      page: 'results',
      icon: Award,
      titleEn: 'Result Portal',
      titleBn: 'ফলাফল পোর্টাল',
      descEn: 'Search by Roll, Class & Year with printable marksheet transcripts.',
      descBn: 'রোল, শ্রেণি ও সাল দিয়ে ফলাফল ও প্রিন্টযোগ্য মার্কশিট।',
      countLabel: `${data.results.length} ${t('Records', 'টি ফল')}`,
    },
    {
      page: 'fees',
      icon: Wallet,
      titleEn: 'Fees & Prospectus',
      titleBn: 'ফি কাঠামো ও নির্দেশিকা',
      descEn: 'Play–Class 10 tuition table, scholarships & document checklist.',
      descBn: 'প্লে–১০ম শ্রেণির বেতন তালিকা, বৃত্তি ও ভর্তি কাগজপত্র।',
      countLabel: t('2027 Fees', '২০২৭ ফি'),
    },
    {
      page: 'facilities',
      icon: Building2,
      titleEn: 'Facilities & Bus Routes',
      titleBn: 'সুবিধা ও বাস রুট',
      descEn: 'ICT & science labs, library, safety & Rajshahi school bus stops.',
      descBn: 'কম্পিউটার ল্যাব, লাইব্রেরি, নিরাপত্তা ও স্কুল বাস রুট।',
      countLabel: `${data.busRoutes.length} ${t('Bus Routes', 'টি বাস রুট')}`,
    },
    {
      page: 'activities',
      icon: Calendar,
      titleEn: 'Activities & Events',
      titleBn: 'কার্যক্রম ও অনুষ্ঠান',
      descEn: 'Science fair, cultural stage, sports meets, and debate clubs.',
      descBn: 'বিজ্ঞান মেলা, সাংস্কৃতিক উৎসব, ক্রীড়া ও বিতর্ক ক্লাব।',
      countLabel: `${data.activities.length} ${t('Events', 'টি আয়োজন')}`,
    },
    {
      page: 'gallery',
      icon: Images,
      titleEn: 'Photo & Video Gallery',
      titleBn: 'ছবি ও ভিডিও গ্যালারি',
      descEn: 'Campus moments, photo lightbox & embedded YouTube highlights.',
      descBn: 'ক্যাম্পাসের ছবি, লাইটবক্স ও ইউটিউব ভিডিও ঝলক।',
      countLabel: `${data.gallery.length + data.videos.length} ${t('Items', 'টি মিডিয়া')}`,
    },
    {
      page: 'blog',
      icon: BookOpen,
      titleEn: 'School Blog',
      titleBn: 'স্কুল ব্লগ',
      descEn: 'Teacher insights, study habits, and student achievement stories.',
      descBn: 'শিক্ষকদের পরামর্শ, পড়াশোনার টিপস ও শিক্ষার্থীদের গল্প।',
      countLabel: `${data.blogs.length} ${t('Articles', 'টি লেখা')}`,
    },
    {
      page: 'reunion',
      icon: Sparkles,
      titleEn: 'Alumni Reunion 2027',
      titleBn: 'পুনর্মিলনী ২০২৭',
      descEn: 'Event schedule and online RSVP with printable entry ticket.',
      descBn: 'অনুষ্ঠানসূচি, অনলাইন নিবন্ধন ও প্রিন্টযোগ্য টিকিট।',
      countLabel: '19 Feb 2027',
    },
    {
      page: 'faculty',
      icon: Users,
      titleEn: 'Faculty & Committee',
      titleBn: 'শিক্ষক ও পরিচালনা পর্ষদ',
      descEn: 'Leadership, teachers & governing body members directory.',
      descBn: 'অধ্যক্ষ, শিক্ষকমণ্ডলী ও পরিচালনা পর্ষদের তালিকা।',
      countLabel: `${data.teachers.length + data.committee.length} ${t('Profiles', 'জন')}`,
    },
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-slate-950 transition-colors">
      {/* Category Portal Directory */}
      <section className="py-16 lg:py-20 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Explore By Category', 'বিভাগ অনুযায়ী ঘুরে দেখুন')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('Campus Portal Directory', 'ক্যাম্পাস পোর্টাল নির্দেশিকা')}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400">
              {t(
                'Browse each school department in its own dedicated, paginated page.',
                'প্রতিটি বিভাগ আলাদা পেজ এবং পেজিনেশনসহ সহজে দেখুন।'
              )}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {directoryCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.page}
                  type="button"
                  onClick={() => onNavigate(card.page)}
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 text-left flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10B981] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Icon
                        className="w-5 h-5 text-[#047857] dark:text-[#10B981]"
                        aria-hidden="true"
                      />
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                        {card.countLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#0F2A4A] dark:text-white group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors">
                      {t(card.titleEn, card.titleBn)}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {t(card.descEn, card.descBn)}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2A4A] dark:text-slate-200 group-hover:text-[#047857] dark:group-hover:text-[#10B981]">
                    {t('Open Page', 'পেজ খুলুন')}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}

            {/* Admission CTA card */}
            <button
              type="button"
              onClick={() => onNavigate('admission')}
              className="group bg-[#0F2A4A] dark:bg-[#091A2E] border border-[#0F2A4A] dark:border-slate-700 rounded-2xl p-6 text-left flex flex-col justify-between text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#163A63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              <div>
                <p className="text-xs font-semibold text-[#F59E0B] mb-4">
                  {data.info.admissionSession} · {data.info.admissionStatus}
                </p>
                <h3 className="font-display text-xl font-bold text-white leading-snug">
                  {t('Online Admission Inquiry', 'অনলাইন ভর্তি আবেদন')}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {t(
                    'Apply for Play through Class 9 directly and get a printable receipt.',
                    'প্লে থেকে ৯ম শ্রেণি পর্যন্ত অনলাইনে আবেদন করে প্রিন্টযোগ্য রসিদ নিন।'
                  )}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#10B981]">
                {t('Apply Now', 'আবেদন করুন')}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Latest Highlights Preview (Notice Board + Featured Blog) */}
      <section className="py-16 lg:py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
          {/* Latest Notices */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] mb-1">
                  {t('Notice Board', 'নোটিশ বোর্ড')}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white">
                  {t('Latest Announcements', 'সাম্প্রতিক নোটিশ')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('notices')}
                className="text-sm font-semibold text-[#047857] dark:text-[#10B981] hover:underline whitespace-nowrap shrink-0"
              >
                {t('View All →', 'সব দেখুন →')}
              </button>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              {latestNotices.map((notice) => (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() => {
                    onSelectNotice(notice);
                    onNavigate('notices');
                  }}
                  className="w-full py-4 text-left group flex flex-col gap-1 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 -mx-3 px-3 rounded-lg transition-colors"
                >
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {notice.category} · {formatDisplayDate(notice.date)}
                  </span>
                  <span className="text-base font-bold text-[#0F2A4A] dark:text-white group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors leading-snug">
                    {lang === 'bn' && notice.titleBn ? notice.titleBn : notice.title}
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
                    {lang === 'bn' && notice.summaryBn ? notice.summaryBn : notice.summary}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Latest Blog Preview */}
          <div className="lg:col-span-6">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] mb-1">
                  {t('School Blog', 'স্কুল ব্লগ')}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white">
                  {t('Recent Stories', 'সাম্প্রতিক লেখা')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('blog')}
                className="text-sm font-semibold text-[#047857] dark:text-[#10B981] hover:underline whitespace-nowrap shrink-0"
              >
                {t('All Articles →', 'সব লেখা →')}
              </button>
            </div>

            <div className="space-y-4">
              {latestBlogs.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => onNavigate('blog')}
                  className="w-full text-left group grid grid-cols-12 gap-4 items-center bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-3 hover:border-[#10B981] transition-colors"
                >
                  <div className="col-span-4 aspect-[4/3] rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-700">
                    <SafeImage
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      fallbackLabel={post.title}
                    />
                  </div>
                  <div className="col-span-8 min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {post.category} · {formatDisplayDate(post.date)}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#0F2A4A] dark:text-white group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors leading-snug line-clamp-2">
                      {lang === 'bn' && post.titleBn ? post.titleBn : post.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {post.author} · {post.readTime}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
