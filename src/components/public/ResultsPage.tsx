import React, { useMemo, useState } from 'react';
import { Award, Printer, Search, RotateCcw } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { ResultRecord } from '../../types/school';

export const ResultsPage: React.FC = () => {
  const { data } = useSchoolStore();
  const { t } = usePreferences();

  const years = useMemo(
    () => Array.from(new Set(data.results.map((r) => r.year))).sort((a, b) => (a < b ? 1 : -1)),
    [data.results]
  );
  const classes = useMemo(
    () => Array.from(new Set(data.results.map((r) => r.className))),
    [data.results]
  );

  const [selectedYear, setSelectedYear] = useState(years[0] || '2026');
  const [selectedClass, setSelectedClass] = useState('All');
  const [rollInput, setRollInput] = useState('');
  const [searched, setSearched] = useState(false);
  const [activeResult, setActiveResult] = useState<ResultRecord | null>(null);

  const matchingList = useMemo(() => {
    return data.results.filter((r) => {
      if (selectedYear !== 'All' && r.year !== selectedYear) return false;
      if (selectedClass !== 'All' && r.className !== selectedClass) return false;
      if (rollInput.trim() && !r.roll.toLowerCase().includes(rollInput.trim().toLowerCase())) return false;
      return true;
    });
  }, [data.results, selectedYear, selectedClass, rollInput]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    if (matchingList.length === 1) {
      setActiveResult(matchingList[0]);
    } else {
      setActiveResult(null);
    }
  };

  const resetSearch = () => {
    setRollInput('');
    setSelectedClass('All');
    setSelectedYear(years[0] || '2026');
    setSearched(false);
    setActiveResult(null);
  };

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] dark:bg-slate-950 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-8 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
            {t('Examination Portal', 'পরীক্ষার ফলাফল পোর্টাল')}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
            {t('Result Lookup & Merit List', 'ফলাফল অনুসন্ধান ও মেধাতালিকা')}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            {t(
              'Search by exam year, class, or roll number to view detailed subject marks, GPA, merit position, and printable marksheets.',
              'সাল, শ্রেণি অথবা রোল নম্বর দিয়ে বিষয়ভিত্তিক নম্বর, জিপিএ, মেধাস্থান ও প্রিন্টযোগ্য মার্কশিট দেখুন।'
            )}
          </p>
        </div>

        {/* Search Panel */}
        <form
          onSubmit={handleSearch}
          className="print:hidden mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              {t('Exam Year', 'পরীক্ষার সাল')}
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-[#0F2A4A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
            >
              <option value="All">{t('All Years', 'সকল সাল')}</option>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              {t('Class', 'শ্রেণি')}
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-[#0F2A4A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
            >
              <option value="All">{t('All Classes', 'সকল শ্রেণি')}</option>
              {classes.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              {t('Roll Number', 'রোল নম্বর')}
            </label>
            <input
              type="text"
              value={rollInput}
              onChange={(e) => setRollInput(e.target.value)}
              placeholder={t('e.g. 101, 102, 201', 'যেমন: 101, 102, 201')}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-[#0F2A4A] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              {t('Find Result', 'ফলাফল দেখুন')}
            </button>
            <button
              type="button"
              onClick={resetSearch}
              title={t('Reset', 'রিসেট')}
              className="px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>

        {/* Quick demo hint */}
        {!searched && (
          <p className="print:hidden mt-3 text-xs text-slate-500 dark:text-slate-400">
            {t(
              'Sample published rolls: 101 (Class 10, 2026), 102 (Class 10, 2026), 201 (Class 8, 2026), 301 (Class 5, 2026), 101 (Class 10, 2025).',
              'নমুনা রোল নম্বর: 101 (১০ম, ২০২৬), 102 (১০ম, ২০২৬), 201 (৮ম, ২০২৬), 301 (৫ম, ২০২৬), 101 (১০ম, ২০২৫)।'
            )}
          </p>
        )}

        {/* Active Marksheet View */}
        {activeResult ? (
          <div className="print-sheet mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981]">
                  {data.info.name} · EIIN {data.info.eiin}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
                  {activeResult.examName} ({activeResult.year})
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {t('Official Academic Transcript Preview', 'অফিসিয়াল একাডেমিক মার্কশিট')}
                </p>
              </div>
              <div className="print:hidden flex gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] text-xs font-semibold"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  {t('Print Marksheet', 'প্রিন্ট / PDF')}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveResult(null)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t('Back to List', 'তালিকায় ফিরুন')}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-slate-200 dark:border-slate-800 text-sm">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">{t('Student Name', 'শিক্ষার্থীর নাম')}</span>
                <span className="font-bold text-[#0F2A4A] dark:text-white">{activeResult.studentName}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">{t('Roll Number', 'রোল নম্বর')}</span>
                <span className="font-mono font-bold text-[#0F2A4A] dark:text-white tabular-nums">{activeResult.roll}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">{t('Class & Group', 'শ্রেণি ও বিভাগ')}</span>
                <span className="font-semibold text-[#0F2A4A] dark:text-white">
                  {activeResult.className}{activeResult.stream ? ` · ${activeResult.stream}` : ''}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">{t('GPA / Grade', 'জিপিএ / গ্রেড')}</span>
                <span className="font-bold text-[#047857] dark:text-[#10B981] tabular-nums">
                  {activeResult.gpa.toFixed(2)} ({activeResult.grade})
                </span>
              </div>
            </div>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-xs uppercase text-slate-500 dark:text-slate-400">
                    <th className="py-2.5 pr-4">{t('Subject', 'বিষয়')}</th>
                    <th className="py-2.5 px-4 text-right">{t('Marks', 'নম্বর')}</th>
                    <th className="py-2.5 px-4 text-center">{t('Letter Grade', 'গ্রেড')}</th>
                    <th className="py-2.5 pl-4 text-right">{t('Grade Point', 'পয়েন্ট')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activeResult.subjects.map((sub, i) => (
                    <tr key={`${sub.subject}-${i}`}>
                      <td className="py-3 pr-4 font-medium text-[#0F2A4A] dark:text-white">{sub.subject}</td>
                      <td className="py-3 px-4 text-right tabular-nums text-slate-700 dark:text-slate-300">{sub.marks}</td>
                      <td className="py-3 px-4 text-center font-semibold text-[#047857] dark:text-[#10B981]">{sub.grade}</td>
                      <td className="py-3 pl-4 text-right tabular-nums text-slate-700 dark:text-slate-300">{sub.point.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#047857] dark:text-[#10B981]">
                <Award className="w-4 h-4" aria-hidden="true" />
                {t('Status:', 'অবস্থা:')} {activeResult.status}
                {activeResult.meritPosition ? ` · ${t('Merit:', 'মেধাস্থান:')} ${activeResult.meritPosition}` : ''}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {t('Signed electronically by Examination Controller', 'পরীক্ষা নিয়ন্ত্রক কর্তৃক প্রকাশিত')}
              </span>
            </div>
          </div>
        ) : (
          /* Merit List Table */
          <div className="mt-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#0F2A4A] dark:text-white">
                {t('Published Merit List', 'প্রকাশিত মেধাতালিকা')} ({matchingList.length})
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500 dark:text-slate-400">
                    <th className="py-3.5 px-5">{t('Roll', 'রোল')}</th>
                    <th className="py-3.5 px-5">{t('Student Name', 'শিক্ষার্থীর নাম')}</th>
                    <th className="py-3.5 px-5">{t('Class', 'শ্রেণি')}</th>
                    <th className="py-3.5 px-5">{t('Exam', 'পরীক্ষা')}</th>
                    <th className="py-3.5 px-5 text-right">{t('GPA', 'জিপিএ')}</th>
                    <th className="py-3.5 px-5">{t('Merit', 'মেধা')}</th>
                    <th className="py-3.5 px-5 text-right">{t('Action', 'দেখুন')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {matchingList.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-slate-500 dark:text-slate-400">
                        {t('No results matched your search criteria.', 'আপনার অনুসন্ধানের সাথে কোনো ফলাফল মেলেনি।')}
                      </td>
                    </tr>
                  ) : (
                    matchingList.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="py-3.5 px-5 font-mono font-semibold text-[#0F2A4A] dark:text-white tabular-nums">{r.roll}</td>
                        <td className="py-3.5 px-5 font-semibold text-[#0F2A4A] dark:text-white">{r.studentName}</td>
                        <td className="py-3.5 px-5 text-slate-600 dark:text-slate-300">
                          {r.className}{r.stream ? ` (${r.stream})` : ''}
                        </td>
                        <td className="py-3.5 px-5 text-slate-600 dark:text-slate-400">{r.examName} · {r.year}</td>
                        <td className="py-3.5 px-5 text-right font-bold text-[#047857] dark:text-[#10B981] tabular-nums">
                          {r.gpa.toFixed(2)} ({r.grade})
                        </td>
                        <td className="py-3.5 px-5 text-slate-600 dark:text-slate-300">{r.meritPosition || '—'}</td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => setActiveResult(r)}
                            className="text-xs font-semibold text-[#047857] dark:text-[#10B981] hover:underline"
                          >
                            {t('View Marksheet →', 'মার্কশিট →')}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
