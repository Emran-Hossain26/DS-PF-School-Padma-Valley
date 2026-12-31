import React, { useState } from 'react';
import { CheckCircle2, Printer, ArrowRight, FileText } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { PageRoute } from './HomeOverview';

interface FeesPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const FeesPage: React.FC<FeesPageProps> = ({ onNavigate }) => {
  const { data } = useSchoolStore();
  const { t } = usePreferences();
  const [wingFilter, setWingFilter] = useState<'All' | 'Primary' | 'Secondary'>('All');

  const filtered = data.fees.filter((f) => wingFilter === 'All' || f.wing === wingFilter);

  const checklist = [
    { en: 'Photocopy of student’s Online Birth Registration Certificate', bn: 'শিক্ষার্থীর অনলাইন জন্মনিবন্ধন সনদের ফটোকপি' },
    { en: '2 recent passport-size color photographs of the student', bn: 'শিক্ষার্থীর সদ্য তোলা ২ কপি পাসপোর্ট সাইজের রঙিন ছবি' },
    { en: 'Photocopy of Father’s and Mother’s National ID (NID) cards', bn: 'পিতা ও মাতার জাতীয় পরিচয়পত্রের (NID) ফটোকপি' },
    { en: 'Previous school Transfer Certificate (TC) & latest report card (for Class 2–9)', bn: 'পূর্ববর্তী বিদ্যালয়ের ছাড়পত্র (TC) ও সর্বশেষ ফলাফল (২য়–৯ম শ্রেণির জন্য)' },
    { en: 'Completed Online Admission Inquiry Reference Code', bn: 'অনলাইন ভর্তি আবেদনের রেফারেন্স কোড' },
  ];

  const formatBDT = (amount: number) => `৳${amount.toLocaleString('en-US')}`;

  return (
    <section className="py-12 lg:py-16 bg-[#F8FAFC] dark:bg-slate-950 min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Transparent Tuition & Prospectus', 'স্বচ্ছ বেতন কাঠামো ও ভর্তি নির্দেশিকা')}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('Fee Structure & Admission Guidelines', 'ফি কাঠামো ও ভর্তি নির্দেশিকা')}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
              {t(
                'Clear, upfront academic fees for the 2027 Session across Primary and Secondary wings with sibling scholarship options.',
                '২০২৭ শিক্ষাবর্ষের জন্য প্রাথমিক ও মাধ্যমিক শাখার স্বচ্ছ টিউশন ফি এবং ভাই-বোন বৃত্তির সুবিধা।'
              )}
            </p>
          </div>
          <div className="print:hidden flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-[#0F2A4A] dark:text-white hover:border-[#10B981]"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              {t('Print Prospectus', 'প্রসপেক্টাস প্রিন্ট')}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admission')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E] text-sm font-semibold"
            >
              {t('Apply Now', 'ভর্তি আবেদন')}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Wing Filter */}
        <div className="print:hidden mt-8 flex items-center gap-2">
          {(['All', 'Primary', 'Secondary'] as const).map((wing) => (
            <button
              key={wing}
              type="button"
              onClick={() => setWingFilter(wing)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                wingFilter === wing
                  ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {wing === 'All' ? t('All Wings', 'সকল শাখা') : wing === 'Primary' ? t('Primary (Play–5)', 'প্রাথমিক (প্লে–৫ম)') : t('Secondary (6–10)', 'মাধ্যমিক (৬ষ্ঠ–১০ম)')}
            </button>
          ))}
        </div>

        {/* Fee Table */}
        <div className="print-sheet mt-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-4 px-5">{t('Class Level', 'শ্রেণি')}</th>
                  <th className="py-4 px-5">{t('Wing', 'শাখা')}</th>
                  <th className="py-4 px-5 text-right">{t('Admission Fee', 'ভর্তি ফি')}</th>
                  <th className="py-4 px-5 text-right">{t('Monthly Tuition', 'মাসিক বেতন')}</th>
                  <th className="py-4 px-5 text-right">{t('Annual Session', 'সেশন ফি')}</th>
                  <th className="py-4 px-5 text-right">{t('Term Exam Fee', 'পরীক্ষা ফি')}</th>
                  <th className="py-4 px-5">{t('Notes', 'বিস্তারিত')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-4 px-5 font-bold text-[#0F2A4A] dark:text-white">{row.className}</td>
                    <td className="py-4 px-5 text-xs font-semibold text-[#047857] dark:text-[#10B981]">{row.wing}</td>
                    <td className="py-4 px-5 text-right font-semibold tabular-nums text-slate-800 dark:text-slate-200">{formatBDT(row.admissionFee)}</td>
                    <td className="py-4 px-5 text-right font-bold tabular-nums text-[#0F2A4A] dark:text-white">{formatBDT(row.monthlyTuition)}</td>
                    <td className="py-4 px-5 text-right tabular-nums text-slate-700 dark:text-slate-300">{formatBDT(row.annualSessionFee)}</td>
                    <td className="py-4 px-5 text-right tabular-nums text-slate-700 dark:text-slate-300">{formatBDT(row.examFee)}</td>
                    <td className="py-4 px-5 text-xs text-slate-500 dark:text-slate-400">{row.notes || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Admission Checklist & Scholarship Policy */}
        <div className="mt-10 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 print-sheet">
            <div className="flex items-center gap-2 text-[#047857] dark:text-[#10B981] mb-3">
              <FileText className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
                {t('Required Documents Checklist', 'ভর্তির জন্য প্রয়োজনীয় কাগজপত্র')}
              </h2>
            </div>
            <ul className="mt-5 space-y-3.5">
              {checklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{t(item.en, item.bn)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#0F2A4A] dark:bg-slate-900 border border-[#0F2A4A] dark:border-slate-700 text-white rounded-2xl p-6 sm:p-8 print-sheet">
            <p className="text-xs font-semibold text-[#F59E0B] uppercase tracking-wider mb-2">
              {t('Scholarships & Discounts', 'বৃত্তি ও ছাড়ের সুবিধা')}
            </p>
            <h2 className="font-display text-2xl font-bold">
              {t('Merit & Sibling Support', 'মেধা ও ভাই-বোন ছাড়')}
            </h2>
            <div className="mt-5 space-y-4 text-sm text-slate-200 divide-y divide-white/10">
              <div className="pt-2">
                <p className="font-bold text-white">{t('20% Sibling Tuition Concession', '২০% ভাই-বোন বেতন ছাড়')}</p>
                <p className="text-xs text-slate-300 mt-1">{t('Applied automatically to the second enrolled child from the same family.', 'একই পরিবারের দ্বিতীয় সন্তানের মাসিক বেতনে প্রযোজ্য।')}</p>
              </div>
              <div className="pt-4">
                <p className="font-bold text-white">{t('Up to 50% Merit Scholarship', 'সর্বোচ্চ ৫০% মেধা বৃত্তি')}</p>
                <p className="text-xs text-slate-300 mt-1">{t('Awarded to top 3 scorers per class based on annual examination GPA.', 'বার্ষিক পরীক্ষার ফলাফলের ভিত্তিতে প্রতি শ্রেণির শীর্ষ ৩ জন শিক্ষার্থীকে প্রদান করা হয়।')}</p>
              </div>
              <div className="pt-4">
                <p className="font-bold text-white">{t('Convenient Payment Channels', 'সহজ ফি পরিশোধ মাধ্যম')}</p>
                <p className="text-xs text-slate-300 mt-1">{t('Pay via campus accounts office, Dutch-Bangla Bank, bKash, or Nagad.', 'ক্যাম্পাস অফিস, ব্যাংক অথবা বিকাশ/নগদের মাধ্যমে পরিশোধযোগ্য।')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
