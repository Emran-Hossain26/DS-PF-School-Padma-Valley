import React, { useState, useMemo } from 'react';
import { Calendar, MapPin, ArrowRight, X, User } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { Activity } from '../../types/school';
import { formatDisplayDate } from '../../utils/formatDate';
import { SafeImage } from '../common/SafeImage';
import { Pagination } from '../common/Pagination';

const CATEGORIES: Array<'All' | Activity['category']> = ['All', 'Science', 'Cultural', 'Sports', 'Clubs'];
const PAGE_SIZE = 2;

export const ActivitiesSection: React.FC = () => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();
  const [selected, setSelected] = useState<Activity | null>(null);
  const [category, setCategory] = useState<'All' | Activity['category']>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(
    () =>
      data.activities.filter((act) => (category === 'All' ? true : act.category === category)),
    [data.activities, category]
  );

  const safePage = Math.min(currentPage, Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)));
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section
      id="activities"
      className="py-16 lg:py-20 bg-[#F8FAFC] dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Co-Curricular Life', 'সহ-শিক্ষা কার্যক্রম')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('Activities & Annual Events', 'কার্যক্রম ও বার্ষিক আয়োজন')}
            </h2>
          </div>

          <div
            className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg overflow-x-auto self-start lg:self-auto"
            role="tablist"
            aria-label="Filter activities by category"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => {
                  setCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  category === cat
                    ? 'bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white'
                }`}
              >
                {cat === 'All' ? t('All', 'সকল') : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {paged.map((activity) => (
            <article
              key={activity.id}
              onClick={() => setSelected(activity)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(activity);
                }
              }}
              tabIndex={0}
              role="button"
              className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <SafeImage
                  src={activity.imageUrl}
                  alt={activity.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel={activity.title}
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    {activity.category} · {formatDisplayDate(activity.date)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0F2A4A] dark:text-white group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors leading-snug">
                    {lang === 'bn' && activity.titleBn ? activity.titleBn : activity.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'bn' && activity.summaryBn ? activity.summaryBn : activity.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-[#0F2A4A] dark:text-slate-200">
                  <span className="truncate pr-2 text-slate-500 dark:text-slate-400 font-normal">
                    {activity.location}
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0 group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors">
                    {t('Details', 'বিস্তারিত')}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Pagination
          currentPage={safePage}
          totalItems={filtered.length}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
          itemLabelEn="events"
          itemLabelBn="টি অনুষ্ঠান"
        />
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#091A2E]/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="activity-modal-title"
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-100 dark:bg-slate-800">
              <SafeImage
                src={selected.imageUrl}
                alt={selected.title}
                className="w-full h-full object-cover"
                fallbackLabel={selected.title}
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/95 dark:bg-slate-900/90 text-[#0F2A4A] dark:text-white hover:bg-white shadow-sm transition-colors"
                aria-label="Close activity details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide">
                {selected.category}
              </p>
              <h3
                id="activity-modal-title"
                className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white"
              >
                {lang === 'bn' && selected.titleBn ? selected.titleBn : selected.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#047857] dark:text-[#10B981]" aria-hidden="true" />
                  {formatDisplayDate(selected.date)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#047857] dark:text-[#10B981]" aria-hidden="true" />
                  {selected.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-4 h-4 text-[#047857] dark:text-[#10B981]" aria-hidden="true" />
                  {selected.coordinator}
                </span>
              </div>

              <p className="mt-6 text-[15px] text-slate-700 dark:text-slate-300 leading-[1.8]">
                {lang === 'bn' && selected.summaryBn ? selected.summaryBn : selected.summary}
              </p>
              <p className="mt-4 text-[15px] text-slate-700 dark:text-slate-300 leading-[1.8]">
                {lang === 'bn' && selected.detailsBn ? selected.detailsBn : selected.details}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
