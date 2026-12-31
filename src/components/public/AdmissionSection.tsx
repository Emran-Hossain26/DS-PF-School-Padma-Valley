import React, { useState } from 'react';
import { CheckCircle2, Phone, Clock, MapPin, Send, Printer } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { AdmissionInquiry } from '../../types/school';

const CLASS_OPTIONS = [
  'Play',
  'Nursery',
  'KG',
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
];

const INITIAL_FORM = {
  studentName: '',
  dateOfBirth: '',
  desiredClass: 'Class 6',
  stream: 'Science',
  guardianName: '',
  phone: '',
  email: '',
  previousSchool: '',
  message: '',
};

export const AdmissionSection: React.FC = () => {
  const { data, submitInquiry } = useSchoolStore();
  const { t } = usePreferences();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submittedRecord, setSubmittedRecord] = useState<AdmissionInquiry | null>(null);
  const [error, setError] = useState('');

  const showStream = form.desiredClass === 'Class 9';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentName.trim() || !form.guardianName.trim() || !form.phone.trim()) {
      setError(
        t(
          'Please complete student name, guardian name, and phone number.',
          'অনুগ্রহ করে শিক্ষার্থীর নাম, অভিভাবকের নাম ও মোবাইল নম্বর পূরণ করুন।'
        )
      );
      return;
    }
    setError('');
    const created = submitInquiry({
      studentName: form.studentName.trim(),
      dateOfBirth: form.dateOfBirth,
      desiredClass: form.desiredClass,
      stream: showStream ? form.stream : undefined,
      guardianName: form.guardianName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      previousSchool: form.previousSchool.trim() || 'Not specified',
      message: form.message.trim(),
    });
    setSubmittedRecord(created);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="admission"
      className="py-20 lg:py-24 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t(
                `Admissions · ${data.info.admissionSession}`,
                `ভর্তি কার্যক্রম · ${data.info.admissionSession}`
              )}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white leading-tight">
              {t('Begin Your Child’s Journey With Us', 'আপনার সন্তানের উজ্জ্বল পথচলা শুরু হোক এখানেই')}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {t(
                'Submit an online inquiry below and our Admissions Desk will call within one working day to arrange a guided campus tour and assessment date.',
                'নিচের অনলাইন ফর্মটি পূরণ করলে আমাদের ভর্তি বিভাগ এক কার্যদিবসের মধ্যে আপনার সাথে যোগাযোগ করবে।'
              )}
            </p>

            <div className="mt-8 space-y-5 pt-8 border-t border-slate-200 dark:border-slate-800 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F2A4A] dark:text-white">
                    {t('Admissions Desk', 'ভর্তি তথ্য কেন্দ্র')}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 tabular-nums">
                    {data.info.admissionsPhone}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F2A4A] dark:text-white">
                    {t('Office Hours', 'অফিস সময়সূচি')}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">{data.info.officeHours}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#047857] dark:text-[#10B981] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0F2A4A] dark:text-white">
                    {t('Campus Address', 'ক্যাম্পাসের ঠিকানা')}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">{data.info.address}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t('Current Status', 'বর্তমান অবস্থা')}
              </p>
              <p className="mt-1 text-base font-bold text-[#0F2A4A] dark:text-white">
                {data.info.admissionStatus === 'Open'
                  ? t(
                      `Applications Open for ${data.info.admissionSession}`,
                      `${data.info.admissionSession}-এ ভর্তি আবেদন চলছে`
                    )
                  : data.info.admissionStatus === 'Waitlist'
                  ? t(
                      `Waitlist Active for ${data.info.admissionSession}`,
                      `${data.info.admissionSession}-এর অপেক্ষমাণ তালিকা চালু`
                    )
                  : t('Admissions Currently Closed', 'ভর্তি কার্যক্রম বর্তমানে বন্ধ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 sm:p-8 lg:p-10">
            {submittedRecord ? (
              <div className="print-sheet py-10 text-center animate-fade-in">
                <CheckCircle2
                  className="w-12 h-12 text-[#10B981] mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
                  {t('Inquiry Received', 'আবেদন গ্রহণ করা হয়েছে')}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                  {t(
                    `Thank you, ${submittedRecord.guardianName}. We have recorded the admission inquiry for ${submittedRecord.studentName} (${submittedRecord.desiredClass}).`,
                    `ধন্যবাদ ${submittedRecord.guardianName}। ${submittedRecord.studentName} (${submittedRecord.desiredClass})-এর ভর্তি অনুসন্ধান সংরক্ষিত হয়েছে।`
                  )}
                </p>
                <p className="mt-4 font-mono text-sm font-medium text-[#0F2A4A] dark:text-emerald-300 tabular-nums">
                  {t('Reference:', 'রেফারেন্স:')} {submittedRecord.referenceCode}
                </p>
                <div className="print:hidden mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-[#0F2A4A] dark:text-white hover:border-[#10B981] rounded-lg transition-colors"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    {t('Print Receipt / PDF', 'রসিদ প্রিন্ট / PDF')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2A4A] dark:bg-[#10B981] dark:text-[#091A2E] hover:bg-[#163A63] dark:hover:bg-[#34D399] rounded-lg transition-colors"
                  >
                    {t('Submit Another Inquiry', 'আরেকটি আবেদন করুন')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <h3 className="font-display text-xl font-bold text-[#0F2A4A] dark:text-white mb-1">
                  {t('Online Admission Inquiry Form', 'অনলাইন ভর্তি অনুসন্ধান ফর্ম')}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 pb-2">
                  {t(
                    'All submissions appear immediately inside the demo Admin Panel.',
                    'সকল আবেদন সাথে সাথেই ডেমো অ্যাডমিন প্যানেলে যুক্ত হয়।'
                  )}
                </p>

                {error && (
                  <div
                    role="alert"
                    className="p-3 rounded-lg bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-sm text-red-700 dark:text-red-300"
                  >
                    {error}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adm-student"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Student’s Full Name *', 'শিক্ষার্থীর পূর্ণ নাম *')}
                    </label>
                    <input
                      id="adm-student"
                      type="text"
                      required
                      value={form.studentName}
                      onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                      placeholder={t('e.g., Rafiuzzaman Khan', 'যেমন: রাফিউর রহমান')}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-dob"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Date of Birth', 'জন্ম তারিখ')}
                    </label>
                    <input
                      id="adm-dob"
                      type="date"
                      value={form.dateOfBirth}
                      onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adm-class"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Desired Class *', 'ভর্তি ইচ্ছুক শ্রেণি *')}
                    </label>
                    <select
                      id="adm-class"
                      value={form.desiredClass}
                      onChange={(e) => setForm({ ...form, desiredClass: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    >
                      {CLASS_OPTIONS.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls}
                        </option>
                      ))}
                    </select>
                  </div>

                  {showStream ? (
                    <div>
                      <label
                        htmlFor="adm-stream"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        {t('Preferred Stream', 'পছন্দের বিভাগ')}
                      </label>
                      <select
                        id="adm-stream"
                        value={form.stream}
                        onChange={(e) => setForm({ ...form, stream: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      >
                        <option value="Science">Science</option>
                        <option value="Humanities">Humanities</option>
                        <option value="Business Studies">Business Studies</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="adm-prev"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        {t('Previous School (Optional)', 'পূর্ববর্তী স্কুল (ঐচ্ছিক)')}
                      </label>
                      <input
                        id="adm-prev"
                        type="text"
                        value={form.previousSchool}
                        onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                        placeholder={t('Current school name', 'বর্তমান স্কুলের নাম')}
                        className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                      />
                    </div>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="adm-guardian"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Parent / Guardian Name *', 'অভিভাবকের নাম *')}
                    </label>
                    <input
                      id="adm-guardian"
                      type="text"
                      required
                      value={form.guardianName}
                      onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                      placeholder={t('e.g., Monira Begum', 'যেমন: মনিরা বেগম')}
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adm-phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Mobile Number *', 'মোবাইল নম্বর *')}
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="adm-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t('Email Address (Optional)', 'ইমেইল ঠিকানা (ঐচ্ছিক)')}
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="parent@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adm-msg"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t('Additional Notes or Questions', 'অতিরিক্ত তথ্য বা প্রশ্ন')}
                  </label>
                  <textarea
                    id="adm-msg"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t(
                      'Preferred campus tour day, transport needs, or sibling details...',
                      'ক্যাম্পাস পরিদর্শনের সময় বা অন্যান্য প্রয়োজনীয় তথ্য...'
                    )}
                    className="w-full px-3.5 py-2.5 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#0F2A4A] dark:bg-[#10B981] dark:text-[#091A2E] hover:bg-[#163A63] dark:hover:bg-[#34D399] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{t('Submit Admission Inquiry', 'ভর্তি আবেদন জমা দিন')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
