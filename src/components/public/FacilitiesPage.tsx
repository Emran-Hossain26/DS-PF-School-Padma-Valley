import React from 'react';
import { Monitor, FlaskConical, BookOpen, Trophy, ShieldCheck, Heart, Bus, Phone, Clock } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';

const ICON_MAP: Record<string, React.ElementType> = {
  monitor: Monitor,
  flask: FlaskConical,
  book: BookOpen,
  trophy: Trophy,
  shield: ShieldCheck,
  heart: Heart,
};

export const FacilitiesPage: React.FC = () => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] dark:bg-slate-950 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Campus Facilities */}
        <div className="pb-8 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
            {t('Campus Life & Safety', 'ক্যাম্পাস সুবিধা ও নিরাপত্তা')}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
            {t('Facilities & School Transport', 'ক্যাম্পাস সুবিধাসমূহ ও স্কুল বাস রুট')}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {t(
              'Explore our modern laboratories, library, playground, security systems, and supervised bus routes across Rajshahi city.',
              'আধুনিক ল্যাব, গ্রন্থাগার, খেলার মাঠ, নিরাপত্তা ব্যবস্থা এবং রাজশাহী শহরের স্কুল বাস রুট সম্পর্কে জানুন।'
            )}
          </p>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.facilities.map((fac) => {
            const Icon = ICON_MAP[fac.iconKey] || ShieldCheck;
            return (
              <div
                key={fac.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-[#10B981] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Icon className="w-6 h-6 text-[#047857] dark:text-[#10B981]" aria-hidden="true" />
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{fac.category}</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#0F2A4A] dark:text-white">
                    {lang === 'bn' && fac.titleBn ? fac.titleBn : fac.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lang === 'bn' && fac.descriptionBn ? fac.descriptionBn : fac.description}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-[#0F2A4A] dark:text-slate-300 tabular-nums">
                  {fac.capacityOrHours}
                </p>
              </div>
            );
          })}
        </div>

        {/* School Bus Transport Routes */}
        <div className="mt-16">
          <div className="flex items-center gap-2.5 mb-2">
            <Bus className="w-5 h-5 text-[#047857] dark:text-[#10B981]" aria-hidden="true" />
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white">
              {t('Rajshahi School Bus Routes', 'রাজশাহী স্কুল বাস রুট ও সময়সূচি')}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            {t(
              'Safe, teacher-monitored transport covering major residential areas around Upashahar.',
              'উপশহরের আশপাশের প্রধান আবাসিক এলাকাগুলোতে নিরাপদ ও তত্ত্বাবধানকৃত বাস সেবা।'
            )}
          </p>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-4 px-5">{t('Route & Bus', 'রুট ও বাস নম্বর')}</th>
                    <th className="py-4 px-5">{t('Key Stops', 'স্টপেজসমূহ')}</th>
                    <th className="py-4 px-5 whitespace-nowrap">{t('Schedule', 'সময়সূচি')}</th>
                    <th className="py-4 px-5 text-right whitespace-nowrap">{t('Monthly Fee', 'মাসিক ভাড়া')}</th>
                    <th className="py-4 px-5 whitespace-nowrap">{t('Supervisor', 'যোগাযোগ')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {data.busRoutes.map((route) => (
                    <tr key={route.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="py-4 px-5">
                        <p className="font-bold text-[#0F2A4A] dark:text-white">{route.routeName}</p>
                        <p className="text-xs font-mono text-[#047857] dark:text-[#10B981] mt-0.5">{route.busNumber}</p>
                      </td>
                      <td className="py-4 px-5 text-xs text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
                        {route.stops}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap text-xs text-slate-700 dark:text-slate-300 tabular-nums">
                        <span className="inline-flex items-center gap-1 block">
                          <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          AM: {route.morningDeparture}
                        </span>
                        <span className="block mt-1 text-slate-500 dark:text-slate-400">
                          PM: {route.afternoonReturn}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right font-bold tabular-nums text-[#0F2A4A] dark:text-white whitespace-nowrap">
                        ৳{route.monthlyFee.toLocaleString('en-US')}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <a
                          href={`tel:${route.driverContact.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] dark:text-[#10B981] hover:underline tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          {route.driverContact}
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
