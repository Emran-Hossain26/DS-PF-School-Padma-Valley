import React, { useState } from 'react';
import { Calendar, MapPin, Users, CheckCircle2, Clock, Sparkles, Ticket, Printer } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { ReunionRsvp } from '../../types/school';
import { SCHOOL_IMAGES } from '../../data/seedData';
import { SafeImage } from '../common/SafeImage';

const BATCH_YEARS = [
  '2011', '2012', '2013', '2014', '2015', '2016',
  '2017', '2018', '2019', '2020', '2021', '2022',
  '2023', '2024', '2025', '2026',
];

const INITIAL_FORM = {
  fullName: '',
  batchYear: '2019',
  profession: '',
  city: 'Rajshahi',
  phone: '',
  email: '',
  guests: 1,
  tshirtSize: 'L' as ReunionRsvp['tshirtSize'],
  message: '',
};

const SCHEDULE_ITEMS = [
  { time: '9:00 AM', en: 'Registration, Kit & Morning Pitha', bn: 'নিবন্ধন, রিউনিয়ন কিট ও সকালের পিঠা' },
  { time: '10:30 AM', en: 'Grand Opening & Teachers’ Honor Ceremony', bn: 'উদ্বোধনী অনুষ্ঠান ও শিক্ষক সম্মাননা' },
  { time: '12:30 PM', en: 'Batch Photo Sessions & Campus Memory Walk', bn: 'ব্যাচভিত্তিক ফটোসেশন ও ক্যাম্পাস ভ্রমণ' },
  { time: '2:00 PM', en: 'Traditional Rajshahi Feast (Lunch)', bn: 'দুপুরের ঐতিহ্যবাহী ভোজ' },
  { time: '4:00 PM', en: 'Cultural Stage, Storytelling & Raffle Draw', bn: 'সাংস্কৃতিক অনুষ্ঠান, স্মৃতিচারণ ও র‍্যাফেল ড্র' },
];

export const ReunionSection: React.FC = () => {
  const { data, submitReunionRsvp } = useSchoolStore();
  const { t } = usePreferences();
  const [form, setForm] = useState(INITIAL_FORM);
  const [confirmed, setConfirmed] = useState<ReunionRsvp | null>(null);
  const [error, setError] = useState('');

  const totalGuests = data.reunionRsvps.reduce(
    (sum, r) => (r.status !== 'Cancelled' ? sum + r.guests : sum),
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim()) {
      setError(
        t(
          'Please enter your full name and mobile number.',
          'অনুগ্রহ করে আপনার পূর্ণ নাম এবং মোবাইল নম্বর লিখুন।'
        )
      );
      return;
    }
    setError('');
    const record = submitReunionRsvp({
      fullName: form.fullName.trim(),
      batchYear: form.batchYear,
      profession: form.profession.trim() || 'Alumnus',
      city: form.city.trim() || 'Rajshahi',
      phone: form.phone.trim(),
      email: form.email.trim(),
      guests: Number(form.guests) || 1,
      tshirtSize: form.tshirtSize,
      message: form.message.trim(),
    });
    setConfirmed(record);
    setForm(INITIAL_FORM);
  };

  return (
    <section
      id="reunion"
      className="py-20 lg:py-24 bg-[#0F2A4A] dark:bg-[#091A2E] text-white border-y border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Key Info */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#F59E0B] tracking-wide mb-2">
              {t('Alumni Association · Batches 2011–2026', 'অ্যালামনাই অ্যাসোসিয়েশন · ব্যাচ ২০১১–২০২৬')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight text-balance">
              {t('Grand Alumni Reunion 2027', 'মহা প্রাক্তন শিক্ষার্থী পুনর্মিলনী ২০২৭')}
            </h2>
            <p className="mt-4 text-base text-slate-200 leading-relaxed max-w-2xl">
              {t(
                'Walk the brick verandas again, greet your favorite teachers, and celebrate fifteen years of friendships forged at Padma Valley Model School.',
                'আবারও ফিরে আসুন চেনা ক্যাম্পাসে, প্রিয় শিক্ষকদের সাথে দেখা করুন এবং পদ্মা ভ্যালি মডেল স্কুলের ১৫ বছরের স্মৃতি একসাথে উদযাপন করুন।'
              )}
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#10B981] tabular-nums">
                19 Feb
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {t('Friday, 2027', 'শুক্রবার, ২০২৭')}
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#F59E0B] tabular-nums">
                16
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {t('Alumni Batches', 'টি ব্যাচ')}
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {totalGuests + 142}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {t('Seats Booked', 'নিবন্ধিত আসন')}
              </p>
            </div>
          </div>
        </div>

        {/* Content Split: Schedule & Image + Live RSVP Form */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Photo + Schedule */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-slate-800 border border-white/10">
              <SafeImage
                src={SCHOOL_IMAGES.culturalProgram}
                alt="Alumni cultural gathering stage at Padma Valley Model School"
                className="w-full h-full object-cover"
                fallbackLabel="Alumni Reunion 2027"
              />
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300 mb-5 pb-4 border-b border-white/10">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                  19 February 2027
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                  {t('Main Courtyard, Upashahar', 'প্রধান চত্বর, উপশহর')}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
                <span>{t('Day Program Schedule', 'দিনের অনুষ্ঠানসূচি')}</span>
              </h3>

              <ol className="space-y-3.5">
                {SCHEDULE_ITEMS.map((item) => (
                  <li key={item.time} className="grid grid-cols-12 gap-3 text-sm items-baseline">
                    <span className="col-span-4 font-mono text-xs text-[#F59E0B] tabular-nums">
                      {item.time}
                    </span>
                    <span className="col-span-8 text-slate-200 leading-snug">
                      {t(item.en, item.bn)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right: Registration Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl">
            {confirmed ? (
              <div className="print-sheet py-10 text-center animate-fade-in">
                <CheckCircle2
                  className="w-12 h-12 text-[#10B981] mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
                  {t('Reunion Seat Confirmed', 'পুনর্মিলনীর আসন নিশ্চিত হয়েছে')}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                  {t(
                    `Welcome back, ${confirmed.fullName} (Batch ${confirmed.batchYear}). Your registration for ${confirmed.guests} guest(s) has been saved.`,
                    `স্বাগতম ${confirmed.fullName} (ব্যাচ ${confirmed.batchYear})। আপনার ${confirmed.guests} জনের নিবন্ধন সফলভাবে সংরক্ষিত হয়েছে।`
                  )}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-sm font-medium text-[#0F2A4A] dark:text-emerald-300 tabular-nums">
                  <Ticket className="w-4 h-4" aria-hidden="true" />
                  <span>{confirmed.ticketCode}</span>
                </div>
                <p className="print:hidden mt-3 text-xs text-slate-500 dark:text-slate-400">
                  {t(
                    'Pending verification by the Reunion Committee. Save your ticket code for entry.',
                    'পুনর্মিলনী কমিটি যাচাইয়ের পর অনুমোদন করবে। প্রবেশের জন্য টিকিট কোডটি সংরক্ষণ করুন।'
                  )}
                </p>
                <div className="print:hidden mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-slate-300 dark:border-slate-700 text-[#0F2A4A] dark:text-white hover:border-[#10B981] rounded-lg transition-colors"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    {t('Print Ticket / PDF', 'টিকিট প্রিন্ট / PDF')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2A4A] dark:bg-[#10B981] dark:text-[#091A2E] hover:bg-[#163A63] dark:hover:bg-[#34D399] rounded-lg transition-colors"
                  >
                    {t('Register Another Alumnus', 'আরেকজন নিবন্ধন করুন')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
                      {t('Alumni Reunion RSVP', 'প্রাক্তন শিক্ষার্থী নিবন্ধন ফর্ম')}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {t(
                        'Includes reunion t-shirt, lunch coupon, souvenir magazine & evening concert.',
                        'নিবন্ধনের সাথে থাকছে রিউনিয়ন টি-শার্ট, দুপুরের খাবার, স্মরণিকা ও সাংস্কৃতিক অনুষ্ঠান।'
                      )}
                    </p>
                  </div>
                  <Users
                    className="w-6 h-6 text-[#047857] dark:text-[#10B981] shrink-0"
                    aria-hidden="true"
                  />
                </div>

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
                      htmlFor="reu-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Full Name *', 'পূর্ণ নাম *')}
                    </label>
                    <input
                      id="reu-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder={t('e.g., Nafis Iqbal', 'যেমন: নাফিস ইকবাল')}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reu-batch"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('SSC Batch Year *', 'এসএসসি ব্যাচ বছর *')}
                    </label>
                    <select
                      id="reu-batch"
                      value={form.batchYear}
                      onChange={(e) => setForm({ ...form, batchYear: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    >
                      {BATCH_YEARS.map((yr) => (
                        <option key={yr} value={yr}>
                          {t(`Batch of ${yr}`, `ব্যাচ ${yr}`)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reu-prof"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Current Profession / University', 'বর্তমান পেশা / বিশ্ববিদ্যালয়')}
                    </label>
                    <input
                      id="reu-prof"
                      type="text"
                      value={form.profession}
                      onChange={(e) => setForm({ ...form, profession: e.target.value })}
                      placeholder={t('e.g., Software Engineer / BUET', 'যেমন: সফটওয়্যার ইঞ্জিনিয়ার')}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reu-city"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Current City', 'বর্তমান শহর')}
                    </label>
                    <input
                      id="reu-city"
                      type="text"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reu-phone"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Phone / WhatsApp *', 'মোবাইল / হোয়াটসঅ্যাপ *')}
                    </label>
                    <input
                      id="reu-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+880 17XX-XXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reu-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Email Address', 'ইমেইল ঠিকানা')}
                    </label>
                    <input
                      id="reu-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alumnus@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="reu-guests"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Total Attendees (incl. you)', 'মোট অংশগ্রহণকারী')}
                    </label>
                    <select
                      id="reu-guests"
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    >
                      <option value={1}>1</option>
                      <option value={2}>2</option>
                      <option value={3}>3</option>
                      <option value={4}>4</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="reu-shirt"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      {t('Reunion T-Shirt Size', 'রিউনিয়ন টি-শার্ট সাইজ')}
                    </label>
                    <select
                      id="reu-shirt"
                      value={form.tshirtSize}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          tshirtSize: e.target.value as ReunionRsvp['tshirtSize'],
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                    >
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                      <option value="XXL">XXL</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reu-msg"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    {t('Favorite School Memory or Note', 'প্রিয় স্কুল স্মৃতি বা বার্তা')}
                  </label>
                  <textarea
                    id="reu-msg"
                    rows={2}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={t(
                      'Share a message for your classmates or teachers...',
                      'সহপাঠী বা শিক্ষকদের জন্য একটি বার্তা লিখুন...'
                    )}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-[#091A2E] bg-[#10B981] hover:bg-[#34D399] rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2A4A] focus-visible:ring-offset-2"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>{t('Confirm Reunion RSVP', 'পুনর্মিলনী নিবন্ধন নিশ্চিত করুন')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
