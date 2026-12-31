import React, { useMemo, useState } from 'react';
import { CalendarDays, Clock, Printer, MapPin } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { RoutineType } from '../../types/school';
import { Pagination } from '../common/Pagination';

const ROUTINE_TABS: Array<{ key: RoutineType; en: string; bn: string }> = [
  { key: 'Class Routine', en: 'Class Routine', bn: 'ক্লাস রুটিন' },
  { key: 'Exam Routine', en: 'Exam Routine', bn: 'পরীক্ষার রুটিন' },
  { key: 'Academic Calendar', en: 'Academic Calendar', bn: 'একাডেমিক ক্যালেন্ডার' },
];

const ITEMS_PER_PAGE = 6;

export const RoutinesPage: React.FC = () => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();
  const [activeTab, setActiveTab] = useState<RoutineType>('Class Routine');
  const [classFilter, setClassFilter] = useState<string>('All');
  const [page, setPage] = useState(1);

  const classOptions = useMemo(() => {
    const classes = new Set<string>();
    data.routines
      .filter((r) => r.type === activeTab)
      .forEach((r) => classes.add(r.className));
    return ['All', ...Array.from(classes)];
  }, [data.routines, activeTab]);

  const filtered = useMemo(() => {
    return data.routines.filter(
      (r) => r.type === activeTab && (classFilter === 'All' || r.className === classFilter)
    );
  }, [data.routines, activeTab, classFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const handleTabChange = (next: RoutineType) => {
    setActiveTab(next);
    setClassFilter('All');
    setPage(1);
  };

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] dark:bg-slate-950 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Academic Schedules', 'একাডেমিক সময়সূচি')}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('Routines & Academic Calendar', 'রুটিন ও একাডেমিক ক্যালেন্ডার')}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {t(
                'Browse daily class timetables, pre-board exam routines, and key dates for the 2027 academic session.',
                'দৈনিক ক্লাস রুটিন, পরীক্ষার সময়সূচি এবং ২০২৭ শিক্ষাবর্ষের গুরুত্বপূর্ণ তারিখসমূহ দেখুন।'
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="print:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-[#0F2A4A] dark:text-white hover:border-[#10B981] transition-colors self-start md:self-auto"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            {t('Print Schedule', 'প্রিন্ট / PDF')}
          </button>
        </div>

        {/* Category Tabs */}
        <div className="print:hidden mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex bg-slate-200/70 dark:bg-slate-800/80 p-1 rounded-xl gap-1">
            {ROUTINE_TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleTabChange(tab.key)}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white'
                  }`}
                >
                  {t(tab.en, tab.bn)}
                </button>
              );
            })}
          </div>

          {classOptions.length > 2 && (
            <div className="flex items-center gap-2 overflow-x-auto">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">
                {t('Filter Class:', 'শ্রেণি বাছাই:')}
              </span>
              {classOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setClassFilter(opt);
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                    classFilter === opt
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-[#10B981] text-[#047857] dark:text-[#10B981]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Printable Routine Table */}
        <div className="print-sheet mt-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="hidden print:block px-6 py-4 border-b border-slate-300">
            <h2 className="text-lg font-bold text-[#0F2A4A]">{data.info.name} — {activeTab}</h2>
            <p className="text-xs text-slate-600">{data.info.address}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3.5 px-5 font-semibold">{t('Day / Date', 'দিন / তারিখ')}</th>
                  <th className="py-3.5 px-5 font-semibold">{t('Time', 'সময়')}</th>
                  <th className="py-3.5 px-5 font-semibold">{t('Class', 'শ্রেণি')}</th>
                  <th className="py-3.5 px-5 font-semibold">{t('Title & Subject / Event', 'বিষয় / অনুষ্ঠান')}</th>
                  <th className="py-3.5 px-5 font-semibold">{t('Room / Note', 'কক্ষ / মন্তব্য')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 text-center text-slate-500 dark:text-slate-400">
                      {t('No schedule entries found for this filter.', 'এই বিভাগে কোনো সময়সূচি পাওয়া যায়নি।')}
                    </td>
                  </tr>
                ) : (
                  paginated.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-5 font-semibold text-[#0F2A4A] dark:text-white whitespace-nowrap tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="w-3.5 h-3.5 text-[#047857] dark:text-[#10B981]" aria-hidden="true" />
                          {item.dayOrDate}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-slate-600 dark:text-slate-300 whitespace-nowrap tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          {item.timeSlot}
                        </span>
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <span className="text-xs font-semibold text-[#047857] dark:text-[#10B981]">
                          {item.className}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-semibold text-[#0F2A4A] dark:text-white">
                          {lang === 'bn' && item.titleBn ? item.titleBn : item.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.subjectOrEvent}
                        </p>
                      </td>
                      <td className="py-4 px-5 text-xs text-slate-600 dark:text-slate-400">
                        {item.roomOrNote ? (
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                            {item.roomOrNote}
                          </span>
                        ) : (
                          '—'
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="print:hidden mt-6">
          <Pagination
            currentPage={safePage}
            onPageChange={setPage}
            totalItems={filtered.length}
            pageSize={ITEMS_PER_PAGE}
            itemLabelEn="entries"
            itemLabelBn="টি সূচি"
          />
        </div>
      </div>
    </section>
  );
};
