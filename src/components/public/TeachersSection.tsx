import React, { useState, useMemo } from 'react';
import { Mail, Users, ShieldCheck } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { TeacherWing } from '../../types/school';
import { SafeImage } from '../common/SafeImage';
import { Pagination } from '../common/Pagination';

const PAGE_SIZE = 4;

const WING_FILTERS: Array<'All' | TeacherWing> = ['All', 'Leadership', 'Primary', 'Secondary'];

const AVATAR_TONES = [
  'bg-[#0F2A4A] text-white',
  'bg-[#065F46] text-white',
  'bg-[#1E4D82] text-white',
  'bg-[#92400E] text-white',
];

export const TeachersSection: React.FC = () => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();
  const [sectionTab, setSectionTab] = useState<'teachers' | 'committee'>('teachers');
  const [activeWing, setActiveWing] = useState<'All' | TeacherWing>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTeachers = useMemo(
    () =>
      data.teachers.filter((tr) => (activeWing === 'All' ? true : tr.wing === activeWing)),
    [data.teachers, activeWing]
  );

  const safePage = Math.min(currentPage, Math.max(1, Math.ceil(filteredTeachers.length / PAGE_SIZE)));
  const pagedTeachers = filteredTeachers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section
      id="faculty"
      className="py-20 lg:py-24 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {sectionTab === 'teachers'
                ? t('Faculty Directory', 'শিক্ষক পরিচিতি')
                : t('Governing Body', 'পরিচালনা পর্ষদ')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {sectionTab === 'teachers'
                ? t('Dedicated Teachers & Mentors', 'অভিজ্ঞ শিক্ষকমণ্ডলী ও পথপ্রদর্শক')
                : t('Managing Committee (2025–2028)', 'স্কুল পরিচালনা পর্ষদ (২০২৫–২০২৮)')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Switch between Faculty and Managing Committee */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => setSectionTab('teachers')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  sectionTab === 'teachers'
                    ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                {t('Faculty', 'শিক্ষকমণ্ডলী')}
              </button>
              <button
                type="button"
                onClick={() => setSectionTab('committee')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  sectionTab === 'committee'
                    ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                {t('Managing Committee', 'পরিচালনা পর্ষদ')}
              </button>
            </div>

            {sectionTab === 'teachers' && (
              <div
                className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start md:self-auto"
                role="tablist"
                aria-label="Filter teachers by wing"
              >
                {WING_FILTERS.map((wing) => (
                  <button
                    key={wing}
                    type="button"
                    role="tab"
                    aria-selected={activeWing === wing}
                    onClick={() => {
                      setActiveWing(wing);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                      activeWing === wing
                        ? 'bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white'
                    }`}
                  >
                    {wing === 'All' ? t('All', 'সকল') : wing}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {sectionTab === 'teachers' ? (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pagedTeachers.map((teacher, idx) => (
                <div
                  key={teacher.id}
                  className="bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:bg-white dark:hover:bg-slate-800 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      {teacher.imageUrl ? (
                        <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-slate-200 dark:border-slate-700 bg-white">
                          <SafeImage
                            src={teacher.imageUrl}
                            alt={teacher.name}
                            className="w-full h-full object-cover object-top"
                            fallbackLabel={teacher.initials}
                          />
                        </div>
                      ) : (
                        <div
                          className={`w-16 h-16 rounded-full shrink-0 flex items-center justify-center font-display text-lg font-bold tracking-wide ${
                            AVATAR_TONES[idx % AVATAR_TONES.length]
                          }`}
                          aria-hidden="true"
                        >
                          {teacher.initials}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-[#0F2A4A] dark:text-white leading-snug">
                          {teacher.name}
                        </h3>
                        <p className="text-xs font-medium text-[#047857] dark:text-[#10B981] mt-0.5">
                          {teacher.designation}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                      <p className="font-medium text-slate-800 dark:text-slate-200">
                        {teacher.subject}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {teacher.qualification}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {teacher.wing} Wing · {teacher.experience} experience
                      </p>
                    </div>
                  </div>

                  <a
                    href={`mailto:${teacher.email}`}
                    className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-700 inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span className="truncate">{teacher.email}</span>
                  </a>
                </div>
              ))}
            </div>

            <Pagination
              currentPage={safePage}
              totalItems={filteredTeachers.length}
              pageSize={PAGE_SIZE}
              onPageChange={setCurrentPage}
              itemLabelEn="teachers"
              itemLabelBn="জন শিক্ষক"
            />
          </>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.committee.map((member, idx) => (
              <div
                key={member.id}
                className="bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className={`w-14 h-14 rounded-full shrink-0 flex items-center justify-center font-display text-lg font-bold tracking-wide ${
                        AVATAR_TONES[idx % AVATAR_TONES.length]
                      }`}
                      aria-hidden="true"
                    >
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-[#0F2A4A] dark:text-white leading-snug">
                        {lang === 'bn' && member.nameBn ? member.nameBn : member.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] mt-0.5">
                        {lang === 'bn' && member.roleBn ? member.roleBn : member.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {member.affiliation}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-700 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  {t('Committee Term:', 'মেয়াদ:')} {member.term}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
