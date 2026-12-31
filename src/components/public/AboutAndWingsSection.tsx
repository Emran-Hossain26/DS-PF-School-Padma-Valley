import React, { useState } from 'react';
import { BookOpen, FlaskConical, Globe2, Calculator, Check } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { SCHOOL_IMAGES } from '../../data/seedData';
import { SafeImage } from '../common/SafeImage';

type WingKey = 'primary' | 'secondary';

const PRIMARY_HIGHLIGHTS = [
  { en: 'Phonics-based English reading and clear Bangla handwriting', bn: 'ফোনিক্সভিত্তিক ইংরেজি পাঠ ও সুন্দর বাংলা হাতের লেখা' },
  { en: 'Hands-on numeracy kits, mental math games, and creative art', bn: 'বাস্তব গণিত কিট, মানসাঙ্ক খেলা ও সৃজনশীল চারুকলা' },
  { en: 'Interactive smart-board lessons with low student-teacher ratio (28:1)', bn: 'স্মার্ট বোর্ডে পাঠদান এবং আদর্শ শিক্ষক-শিক্ষার্থী অনুপাত (২৮:১)' },
  { en: 'Weekly library hour, storytelling, ethics, and physical play', bn: 'সাপ্তাহিক লাইব্রেরি, গল্প বলা, নৈতিক শিক্ষা ও খেলাধুলা' },
  { en: 'Monthly parent progress dialogues and gentle formative assessment', bn: 'মাসিক অভিভাবক মতবিনিময় ও ধারাবাহিক মূল্যায়ন' },
];

const SECONDARY_STREAMS = [
  {
    nameEn: 'Science',
    nameBn: 'বিজ্ঞান বিভাগ',
    icon: FlaskConical,
    descEn: 'Physics, Chemistry, Biology, Higher Mathematics, and ICT supported by dedicated laboratories and robotics club mentorship.',
    descBn: 'পদার্থ, রসায়ন, জীববিজ্ঞান, উচ্চতর গণিত ও আইসিটি—আধুনিক ল্যাব এবং রোবোটিক্স ক্লাবের সরাসরি তত্ত্বাবধানে।',
  },
  {
    nameEn: 'Humanities',
    nameBn: 'মানবিক বিভাগ',
    icon: Globe2,
    descEn: 'History, Geography, Civics, Economics, and Literature fostering analytical essays, debate skills, and civic leadership.',
    descBn: 'ইতিহাস, ভূগোল, পৌরনীতি, অর্থনীতি ও সাহিত্য—বিশ্লেষণী দক্ষতা ও বিতর্ক চর্চার বিকাশে।',
  },
  {
    nameEn: 'Business Studies',
    nameBn: 'ব্যবসায় শিক্ষা বিভাগ',
    icon: Calculator,
    descEn: 'Accounting, Finance & Banking, and Business Entrepreneurship with practical casework and digital spreadsheet fluency.',
    descBn: 'হিসাববিজ্ঞান, ফিন্যান্স ও ব্যবসায় উদ্যোগ—বাস্তব কেস স্টাডি ও ডিজিটাল দক্ষতাসহ।',
  },
];

export const AboutAndWingsSection: React.FC = () => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();
  const [activeWing, setActiveWing] = useState<WingKey>('primary');

  return (
    <section
      id="academics"
      className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Principal's Welcome */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20 border-b border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 aspect-square max-w-md mx-auto lg:mx-0">
              <SafeImage
                src={data.info.principalImage}
                alt={`${data.info.principalName}, ${data.info.principalTitle}`}
                className="w-full h-full object-cover object-top"
                fallbackLabel={data.info.principalName}
              />
            </div>
            <div className="mt-4 max-w-md mx-auto lg:mx-0">
              <p className="font-display text-lg font-bold text-[#0F2A4A] dark:text-white">
                {data.info.principalName}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {data.info.principalTitle} · {data.info.principalQualification}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-3">
              {t('About Our School · From the Principal’s Desk', 'আমাদের স্কুল সম্পর্কে · অধ্যক্ষের বাণী')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white leading-tight text-balance">
              {t(
                'Fifteen Years of Trusted Learning in Upashahar, Rajshahi',
                'রাজশাহীর উপশহরে আস্থা ও সাফল্যের ১৫ বছর'
              )}
            </h2>
            <p className="mt-6 text-base text-slate-700 dark:text-slate-300 leading-[1.8] max-w-2xl">
              {lang === 'bn' && data.info.principalMessageBn
                ? data.info.principalMessageBn
                : data.info.principalMessage}
            </p>
            <div className="mt-8 grid sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-sm font-semibold text-[#0F2A4A] dark:text-white">
                  {t('NCTB Curriculum', 'জাতীয় শিক্ষাক্রম (NCTB)')}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {t(
                    'Full national syllabus enriched with spoken English and ICT fluency.',
                    'স্পোকেন ইংলিশ ও আইসিটি দক্ষতাসহ পূর্ণাঙ্গ জাতীয় পাঠ্যক্রম।'
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F2A4A] dark:text-white">
                  {t('Safe Green Campus', 'নিরাপদ সবুজ ক্যাম্পাস')}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {t(
                    'Gated courtyard, CCTV-monitored corridors, clean drinking water, and sickbay.',
                    'সিসিটিভি নিরাপত্তা, বিশুদ্ধ পানি ও প্রাথমিক চিকিৎসা সুবিধা।'
                  )}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F2A4A] dark:text-white">
                  {t('Active Parent Portal', 'সক্রিয় অভিভাবক যোগাযোগ')}
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {t(
                    'Regular term briefings, open house visits, and timely notice alerts.',
                    'নিয়মিত মতবিনিময় সভা ও তাৎক্ষণিক ডিজিটাল নোটিশ সুবিধা।'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Academic Wings */}
        <div className="pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
                {t('Academic Wings', 'একাডেমিক বিভাগসমূহ')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white leading-tight">
                {t('Structured Growth From First Steps to SSC', 'প্লে গ্রুপ থেকে এসএসসি পর্যন্ত সুশৃঙ্খল বিকাশ')}
              </h2>
            </div>

            <div
              className="inline-flex p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl shrink-0 self-start md:self-auto"
              role="tablist"
              aria-label="Academic Wings"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeWing === 'primary'}
                onClick={() => setActiveWing('primary')}
                className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  activeWing === 'primary'
                    ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white'
                }`}
              >
                {t('Primary (Play–Class 5)', 'প্রাথমিক (প্লে–৫ম)')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeWing === 'secondary'}
                onClick={() => setActiveWing('secondary')}
                className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  activeWing === 'secondary'
                    ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] shadow-sm'
                    : 'text-slate-700 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white'
                }`}
              >
                {t('Secondary (Class 6–10)', 'মাধ্যমিক (৬ষ্ঠ–১০ম)')}
              </button>
            </div>
          </div>

          {activeWing === 'primary' ? (
            <div
              role="tabpanel"
              className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 animate-fade-in"
            >
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857] dark:text-[#10B981] mb-3">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>{t('Play Group to Class 5', 'প্লে গ্রুপ থেকে ৫ম শ্রেণি')}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white">
                    {t('Primary Section', 'প্রাথমিক শাখা')}
                  </h3>
                  <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t(
                      'A warm, structured foundation emphasizing reading fluency in Bangla and English, visual mathematics, curiosity in science, and caring social habits.',
                      'বাংলা ও ইংরেজিতে সাবলীল পাঠ, চিত্রভিত্তিক গণিত, বিজ্ঞানে কৌতূহল এবং সহমর্মী সামাজিক অভ্যাস গঠনে আনন্দময় ভিত্তি।'
                    )}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {PRIMARY_HIGHLIGHTS.map((item) => (
                      <li
                        key={item.en}
                        className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                      >
                        <Check
                          className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{t(item.en, item.bn)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                    {t('Classes Offered', 'শ্রেণিসমূহ')}
                  </p>
                  <p className="text-sm font-medium text-[#0F2A4A] dark:text-slate-200">
                    {t(
                      'Play  ·  Nursery  ·  KG  ·  Class 1  ·  Class 2  ·  Class 3  ·  Class 4  ·  Class 5',
                      'প্লে  ·  নার্সারি  ·  কেজি  ·  ১ম  ·  ২য়  ·  ৩য়  ·  ৪র্থ  ·  ৫ম শ্রেণি'
                    )}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 h-64 sm:h-80 lg:h-full">
                  <SafeImage
                    src={SCHOOL_IMAGES.classroomLearning}
                    alt="Young primary students learning hands-on inside a bright classroom"
                    className="w-full h-full object-cover"
                    fallbackLabel="Primary Section"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div
              role="tabpanel"
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 animate-fade-in"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#B45309] dark:text-[#F59E0B] mb-2">
                      {t(
                        'Class 6 to Class 10 · Rajshahi Education Board',
                        '৬ষ্ঠ থেকে ১০ম শ্রেণি · রাজশাহী শিক্ষা বোর্ড'
                      )}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white">
                      {t('Secondary Section', 'মাধ্যমিক শাখা')}
                    </h3>
                    <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                      {t(
                        'Students build disciplined analytical foundations in Classes 6–8 before choosing their dedicated SSC stream in Class 9. Regular mock exams, modern labs, and individualized mentoring sustain our 100% board pass rate.',
                        '৬ষ্ঠ থেকে ৮ম শ্রেণিতে শক্ত ভিত গড়ে তোলার পর ৯ম শ্রেণিতে শিক্ষার্থীরা বিজ্ঞান, মানবিক বা ব্যবসায় শিক্ষা বিভাগ নির্বাচন করে।'
                      )}
                    </p>

                    <div className="mt-8 grid sm:grid-cols-3 gap-6">
                      {SECONDARY_STREAMS.map((stream) => {
                        const Icon = stream.icon;
                        return (
                          <div
                            key={stream.nameEn}
                            className="pt-4 border-t border-slate-200 dark:border-slate-800"
                          >
                            <Icon
                              className="w-5 h-5 text-[#0F2A4A] dark:text-[#10B981] mb-3"
                              aria-hidden="true"
                            />
                            <h4 className="text-base font-bold text-[#0F2A4A] dark:text-white">
                              {t(stream.nameEn, stream.nameBn)}
                            </h4>
                            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              {t(stream.descEn, stream.descBn)}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-[#0F2A4A] dark:text-white">
                        {t('Facilities:', 'সুবিধাসমূহ:')}
                      </span>{' '}
                      {t(
                        'Physics, Chemistry, Biology & ICT Computer Labs · Exam Prep Clinics',
                        'পদার্থ, রসায়ন, জীববিজ্ঞান ও আইসিটি ল্যাব · মডেল টেস্ট প্রস্তুতি'
                      )}
                    </p>
                    <a
                      href="#admission"
                      className="text-sm font-semibold text-[#047857] dark:text-[#10B981] hover:underline whitespace-nowrap"
                    >
                      {t('Apply for Secondary →', 'মাধ্যমিকে আবেদন করুন →')}
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 h-64 sm:h-80 lg:h-full">
                    <SafeImage
                      src={SCHOOL_IMAGES.scienceFair}
                      alt="Secondary school students showcasing solar robotics projects"
                      className="w-full h-full object-cover"
                      fallbackLabel="Secondary Science Lab"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
