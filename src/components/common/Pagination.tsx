import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { usePreferences } from '../../store/usePreferences';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  itemLabelEn?: string;
  itemLabelBn?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalItems,
  pageSize,
  onPageChange,
  itemLabelEn = 'items',
  itemLabelBn = 'টি আইটেম',
}) => {
  const { t } = usePreferences();
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  if (totalItems === 0) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums">
        {t(
          `Showing ${start}–${end} of ${totalItems} ${itemLabelEn}`,
          `মোট ${totalItems} ${itemLabelBn} এর মধ্যে ${start}–${end} দেখানো হচ্ছে`
        )}
      </p>

      {totalPages > 1 && (
        <nav
          className="inline-flex items-center gap-1.5"
          aria-label="Pagination"
        >
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('Previous', 'পূর্ববর্তী')}</span>
          </button>

          {pages.map((page) => {
            const active = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={active ? 'page' : undefined}
                className={`min-w-[36px] h-9 px-2.5 text-xs font-semibold rounded-lg transition-colors tabular-nums ${
                  active
                    ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <span>{t('Next', 'পরবর্তী')}</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
};
