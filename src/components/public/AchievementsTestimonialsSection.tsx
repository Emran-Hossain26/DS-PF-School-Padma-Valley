import React from 'react';
import { Award } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';

export const AchievementsTestimonialsSection: React.FC = () => {
  const { data } = useSchoolStore();
  const { t } = usePreferences();

  return (
    <section className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 pb-20 border-b border-slate-200 dark:border-slate-800">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Recognition & Awards', 'স্বীকৃতি ও সম্মাননা')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white leading-tight">
              {t('Academic & Co-Curricular Honors', 'একাডেমিক ও সহ-শিক্ষা অর্জন')}
            </h2>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t(
                'Every milestone reflects sustained teamwork across students, dedicated teachers, and supportive Rajshahi families.',
                'প্রতিটি অর্জন শিক্ষার্থী, শিক্ষক এবং রাজশাহীর সচেতন অভিভাবকদের সম্মিলিত প্রচেষ্টার ফল।'
              )}
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800">
            {data.achievements.map((item) => (
              <div
                key={item.id}
                className="py-5 grid sm:grid-cols-12 gap-3 items-baseline"
              >
                <span className="sm:col-span-2 font-mono text-sm font-medium text-[#B45309] dark:text-[#F59E0B] tabular-nums">
                  {item.year}
                </span>
                <div className="sm:col-span-7">
                  <h3 className="text-base font-bold text-[#0F2A4A] dark:text-white flex items-start gap-2">
                    <Award
                      className="w-4 h-4 text-[#10B981] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item.title}</span>
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 pl-6">
                    {item.organization}
                  </p>
                </div>
                <p className="sm:col-span-3 sm:text-right text-xs font-medium text-slate-600 dark:text-slate-300">
                  {item.recipient}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-20">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Community Voices', 'অভিভাবক ও প্রাক্তনদের মতামত')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('From Parents & Alumni', 'অভিভাবক ও অ্যালামনাই কথা')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {data.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between pt-6 border-t border-slate-300 dark:border-slate-700"
              >
                <p className="font-display italic text-lg text-[#0F2A4A] dark:text-slate-100 leading-relaxed">
                  “{item.quote}”
                </p>
                <footer className="mt-6">
                  <p className="text-sm font-bold text-[#0F2A4A] dark:text-white">{item.name}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{item.role}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.relation}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
