import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { SCHOOL_IMAGES } from '../../data/seedData';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { SafeImage } from '../common/SafeImage';
import { PageRoute } from './HomeOverview';

interface HeroSectionProps {
  onNavigate: (page: PageRoute) => void;
}

interface StatConfig {
  target: number;
  suffix: string;
  labelEn: string;
  labelBn: string;
  detailEn: string;
  detailBn: string;
}

const STATS: StatConfig[] = [
  { target: 1200, suffix: '+', labelEn: 'Students', labelBn: 'শিক্ষার্থী', detailEn: 'Play to Class 10', detailBn: 'প্লে থেকে ১০ম শ্রেণি' },
  { target: 45, suffix: '+', labelEn: 'Faculty Members', labelBn: 'শিক্ষকমণ্ডলী', detailEn: 'Trained educators', detailBn: 'অভিজ্ঞ ও প্রশিক্ষিত' },
  { target: 100, suffix: '%', labelEn: 'SSC Pass Rate', labelBn: 'এসএসসি পাসের হার', detailEn: 'Rajshahi Board 2026', detailBn: 'রাজশাহী বোর্ড ২০২৬' },
  { target: 15, suffix: '+', labelEn: 'Years of Excellence', labelBn: 'বছরের সাফল্য', detailEn: 'Est. 2011 in Upashahar', detailBn: 'প্রতিষ্ঠিত ২০১১, উপশহর' },
];

const AnimatedCounter: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 900;
          const startTime = performance.now();

          const step = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();

  const heroTitle =
    lang === 'bn'
      ? data.info.taglineBn || 'উজ্জ্বল ভবিষ্যতের জন্য তরুণ মনের বিকাশ'
      : data.info.tagline;

  return (
    <section id="top" className="relative bg-[#0F2A4A]">
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={SCHOOL_IMAGES.heroCampus}
            alt="Padma Valley Model School campus courtyard in Upashahar, Rajshahi"
            className="w-full h-full object-cover object-center"
            fallbackLabel="Padma Valley Campus"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#091A2E]/94 via-[#0F2A4A]/80 to-[#0F2A4A]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#091A2E]/85 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 w-full">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#F59E0B] tracking-wide mb-4">
              {t(
                `Upashahar, Rajshahi, Bangladesh · Est. ${data.info.established} · EIIN ${data.info.eiin}`,
                `উপশহর, রাজশাহী, বাংলাদেশ · স্থাপিত ${data.info.established} · EIIN ${data.info.eiin}`
              )}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.14] tracking-tight text-balance">
              {heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {t(
                `${data.info.name} delivers disciplined Primary and Secondary education rooted in strong values, hands-on science learning, and joyful co-curricular life.`,
                `পদ্মা ভ্যালি মডেল স্কুল নৈতিক মূল্যবোধ, ব্যবহারিক বিজ্ঞান চর্চা এবং সহ-শিক্ষা কার্যক্রমের মাধ্যমে প্রাথমিক ও মাধ্যমিক স্তরে মানসম্মত শিক্ষা প্রদান করে।`
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('admission')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#091A2E] bg-[#10B981] hover:bg-[#34D399] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2A4A]"
              >
                <span>{t('Apply for Admission', 'ভর্তির আবেদন করুন')}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t('Explore Campus', 'ক্যাম্পাস ঘুরে দেখুন')}</span>
              </button>
            </div>

            <p className="mt-6 text-xs sm:text-sm text-slate-300">
              {t(
                `Admission Status (${data.info.admissionSession}): `,
                `ভর্তি অবস্থা (${data.info.admissionSession}): `
              )}
              <span className="font-semibold text-white">
                {data.info.admissionStatus === 'Open'
                  ? t('Open', 'চলমান')
                  : data.info.admissionStatus === 'Waitlist'
                  ? t('Waitlist', 'অপেক্ষমাণ')
                  : t('Closed', 'বন্ধ')}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Full-Width Stats Counter Strip */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            {STATS.map((stat, idx) => (
              <div
                key={stat.labelEn}
                className={`py-7 lg:py-8 ${
                  idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6 lg:pr-8'
                } ${idx > 0 ? 'lg:pl-8' : ''}`}
              >
                <p className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white leading-none">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {t(stat.labelEn, stat.labelBn)}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t(stat.detailEn, stat.detailBn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
