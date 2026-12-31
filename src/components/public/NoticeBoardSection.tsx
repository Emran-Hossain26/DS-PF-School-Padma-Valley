import React, { useState, useMemo } from 'react';
import { Download, Search, FileText, ArrowUpRight, X, Printer } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { Notice, NoticeCategory } from '../../types/school';
import { formatDisplayDate, downloadNoticeText } from '../../utils/formatDate';
import { Pagination } from '../common/Pagination';

const PAGE_SIZE = 4;

const CATEGORIES: Array<'All' | NoticeCategory> = ['All', 'Academic', 'Events', 'Holidays', 'Exams'];

interface NoticeBoardSectionProps {
  selectedNotice: Notice | null;
  onSelectNotice: (notice: Notice | null) => void;
}

export const NoticeBoardSection: React.FC<NoticeBoardSectionProps> = ({
  selectedNotice,
  onSelectNotice,
}) => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();
  const [activeCategory, setActiveCategory] = useState<'All' | NoticeCategory>('All');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredNotices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...data.notices]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .filter((n) => (activeCategory === 'All' ? true : n.category === activeCategory))
      .filter(
        (n) =>
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q)
      );
  }, [data.notices, activeCategory, query]);

  const safePage = Math.min(currentPage, Math.max(1, Math.ceil(filteredNotices.length / PAGE_SIZE)));
  const pagedNotices = filteredNotices.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section
      id="notices"
      className="py-20 lg:py-24 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Notice Board', 'নোটিশ বোর্ড')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('Live School Announcements', 'সর্বশেষ স্কুল ঘোষণা')}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={t('Search notices...', 'নোটিশ খুঁজুন...')}
                aria-label="Search school notices"
                className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              />
            </div>

            <div
              className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto"
              role="tablist"
              aria-label="Filter notices by category"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    activeCategory === cat
                      ? 'bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white'
                  }`}
                >
                  {cat === 'All' ? t('All', 'সকল') : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
          {filteredNotices.length === 0 ? (
            <div className="py-14 text-center">
              <FileText
                className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-3"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {t('No notices match your filter.', 'কোনো নোটিশ পাওয়া যায়নি।')}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setQuery('');
                }}
                className="mt-3 text-sm font-semibold text-[#047857] dark:text-[#10B981] hover:underline"
              >
                {t('Show all notices', 'সব নোটিশ দেখুন')}
              </button>
            </div>
          ) : (
            pagedNotices.map((notice) => (
              <div
                key={notice.id}
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start hover:bg-[#F8FAFC]/80 dark:hover:bg-slate-800/40 -mx-4 px-4 rounded-xl transition-colors"
              >
                <div className="md:col-span-2">
                  <p className="text-sm font-semibold text-[#0F2A4A] dark:text-white tabular-nums">
                    {formatDisplayDate(notice.date)}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {notice.category}
                    {notice.urgent ? ` · ${t('Urgent', 'জরুরি')}` : ''}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <button
                    type="button"
                    onClick={() => onSelectNotice(notice)}
                    className="text-left focus-visible:outline-none focus-visible:underline"
                  >
                    <h3 className="text-lg font-bold text-[#0F2A4A] dark:text-white group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors leading-snug">
                      {lang === 'bn' && notice.titleBn ? notice.titleBn : notice.title}
                    </h3>
                  </button>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {lang === 'bn' && notice.summaryBn ? notice.summaryBn : notice.summary}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onSelectNotice(notice)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F2A4A] dark:text-slate-200 hover:text-[#047857] dark:hover:text-[#10B981] transition-colors whitespace-nowrap"
                  >
                    <span>{t('Read', 'পড়ুন')}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  {notice.attachmentName && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadNoticeText(
                          notice.title,
                          notice.category,
                          notice.date,
                          notice.body,
                          notice.attachmentName
                        )
                      }
                      title={`Download ${notice.attachmentName}`}
                      aria-label={`Download attachment for ${notice.title}`}
                      className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-[#0F2A4A] dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <Pagination
          currentPage={safePage}
          totalItems={filteredNotices.length}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
          itemLabelEn="notices"
          itemLabelBn="টি নোটিশ"
        />
      </div>

      {/* Notice Reader Modal */}
      {selectedNotice && (
        <div
          className="print-modal-root fixed inset-0 z-50 bg-[#091A2E]/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => onSelectNotice(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
        >
          <div
            className="print-sheet bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium tabular-nums">
                {selectedNotice.category} · {formatDisplayDate(selectedNotice.date)}
                {selectedNotice.urgent ? ` · ${t('Urgent Announcement', 'জরুরি ঘোষণা')}` : ''}
              </div>
              <button
                type="button"
                onClick={() => onSelectNotice(null)}
                className="print:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Close notice"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="notice-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white leading-snug"
              >
                {lang === 'bn' && selectedNotice.titleBn ? selectedNotice.titleBn : selectedNotice.title}
              </h3>
              <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                {lang === 'bn' && selectedNotice.summaryBn ? selectedNotice.summaryBn : selectedNotice.summary}
              </p>

              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-[1.8] whitespace-pre-line">
                {lang === 'bn' && selectedNotice.bodyBn ? selectedNotice.bodyBn : selectedNotice.body}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t(
                    'Issued by Office of the Principal · Padma Valley Model School',
                    'অধ্যক্ষের কার্যালয় · পদ্মা ভ্যালি মডেল স্কুল'
                  )}
                </p>
                <div className="print:hidden flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-[#0F2A4A] dark:text-white hover:border-[#10B981] rounded-lg transition-colors"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>{t('Print / PDF', 'প্রিন্ট / PDF')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadNoticeText(
                        selectedNotice.title,
                        selectedNotice.category,
                        selectedNotice.date,
                        selectedNotice.body,
                        selectedNotice.attachmentName
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F2A4A] dark:bg-[#10B981] dark:text-[#091A2E] hover:bg-[#163A63] dark:hover:bg-[#34D399] rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {selectedNotice.attachmentName
                        ? t('Download Notice', 'নোটিশ ডাউনলোড')
                        : t('Save Copy (.txt)', 'কপি সংরক্ষণ (.txt)')}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
