import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink, UserCheck } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { DIGISHEBA_PARTNER } from '../../data/seedData';
import { SchoolCrest } from '../common/SchoolCrest';
import { PageRoute } from './HomeOverview';

interface FooterSectionProps {
  onOpenAdmin: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenAdmin, onNavigate }) => {
  const { data } = useSchoolStore();
  const { t } = usePreferences();

  return (
    <footer id="contact" className="bg-[#0F2A4A] dark:bg-[#091A2E] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* School Identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <SchoolCrest className="w-10 h-10 shrink-0" variant="light" />
              <div>
                <p className="font-display text-xl font-bold text-white leading-tight">
                  {t(data.info.name, 'পদ্মা ভ্যালি মডেল স্কুল')}
                </p>
                <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                  {t(
                    `Est. ${data.info.established} · EIIN ${data.info.eiin}`,
                    `স্থাপিত ${data.info.established} · EIIN ${data.info.eiin}`
                  )}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm text-slate-300 leading-relaxed max-w-sm">
              {t(
                `${data.info.tagline}. A welcoming academic community in Rajshahi dedicated to character, curiosity, and confident achievement.`,
                'উজ্জ্বল ভবিষ্যতের জন্য তরুণ মনের বিকাশ। রাজশাহীতে নৈতিকতা, কৌতূহল ও সাফল্যের এক নির্ভরযোগ্য বিদ্যাপীঠ।'
              )}
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#091A2E] bg-[#10B981] hover:bg-[#34D399] rounded-lg transition-colors"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{t('Open Demo Admin Panel', 'ডেমো অ্যাডমিন প্যানেল খুলুন')}</span>
            </button>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t('Quick Links', 'দ্রুত লিংক')}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button type="button" onClick={() => onNavigate('academics')} className="hover:text-[#10B981] transition-colors">
                  {t('Academic Wings', 'একাডেমিক বিভাগ')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('notices')} className="hover:text-[#10B981] transition-colors">
                  {t('Notice Board', 'নোটিশ বোর্ড')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('blog')} className="hover:text-[#10B981] transition-colors">
                  {t('School Blog', 'স্কুল ব্লগ')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('reunion')} className="hover:text-[#10B981] transition-colors">
                  {t('Alumni Reunion', 'পুনর্মিলনী ২০২৭')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('activities')} className="hover:text-[#10B981] transition-colors">
                  {t('Activities & Events', 'কার্যক্রম ও অনুষ্ঠান')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('gallery')} className="hover:text-[#10B981] transition-colors">
                  {t('Photo Gallery', 'ফটো গ্যালারি')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('routines')} className="hover:text-[#10B981] transition-colors">
                  {t('Routines & Calendar', 'রুটিন ও ক্যালেন্ডার')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('results')} className="hover:text-[#10B981] transition-colors">
                  {t('Result Portal', 'ফলাফল পোর্টাল')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('fees')} className="hover:text-[#10B981] transition-colors">
                  {t('Tuition & Fees', 'ফি কাঠামো')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('facilities')} className="hover:text-[#10B981] transition-colors">
                  {t('Facilities & Bus', 'সুবিধা ও বাস রুট')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('faculty')} className="hover:text-[#10B981] transition-colors">
                  {t('Faculty & Committee', 'শিক্ষক ও কমিটি')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t('Contact Campus', 'ক্যাম্পাস যোগাযোগ')}
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{data.info.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{data.info.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F59E0B] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${data.info.email}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {data.info.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{data.info.officeHours}</span>
              </li>
            </ul>
          </div>

          {/* Campus Location Map Card (Live Google Maps Embed) */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">
              {t('Campus Location', 'ক্যাম্পাস মানচিত্র')}
            </h3>
            <div className="rounded-xl overflow-hidden border border-white/15 bg-[#091A2E] p-2.5">
              <iframe
                title="Padma Valley Model School Location Map"
                src="https://maps.google.com/maps?q=Upashahar,Rajshahi,Bangladesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-36 rounded-lg border-0 bg-slate-800"
              />
              <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-slate-300">
                <span className="truncate">
                  {t('Sector 2, Upashahar, Rajshahi', 'সেক্টর ২, উপশহর, রাজশাহী')}
                </span>
                <a
                  href="https://maps.google.com/?q=Upashahar,Rajshahi,Bangladesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#10B981] hover:underline shrink-0 inline-flex items-center gap-1"
                >
                  {t('Directions', 'ম্যাপ')}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Project Courtesy & Owner Credit Block (Digital Sheba BD) */}
        <div className="mt-14 rounded-2xl bg-white/5 border border-white/15 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#F59E0B] tracking-wide">
              {t('Project Courtesy & Technology Partner', 'প্রকল্প সৌজন্যে ও প্রযুক্তি সহযোগী')}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{DIGISHEBA_PARTNER.brandName}</span>
              <span className="text-sm font-sans font-medium text-slate-300">
                ({DIGISHEBA_PARTNER.websiteLabel})
              </span>
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {t(DIGISHEBA_PARTNER.servicesEn, DIGISHEBA_PARTNER.servicesBn)}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-4 lg:items-end xl:items-center shrink-0">
            <div className="text-sm text-slate-200 space-y-1">
              <p className="flex items-center gap-2 font-semibold text-white">
                <UserCheck className="w-4 h-4 text-[#10B981] shrink-0" aria-hidden="true" />
                <span>
                  {DIGISHEBA_PARTNER.ownerName}{' '}
                  <span className="text-xs font-normal text-slate-300">
                    · {t(DIGISHEBA_PARTNER.ownerRole, 'প্রতিষ্ঠাতা ও স্বত্বাধিকারী')}
                  </span>
                </span>
              </p>
              <p className="text-xs text-slate-300 tabular-nums">
                {DIGISHEBA_PARTNER.location} · {DIGISHEBA_PARTNER.phone}
              </p>
              <p className="text-xs text-slate-300">
                <a
                  href={`mailto:${DIGISHEBA_PARTNER.email}`}
                  className="hover:text-[#10B981] transition-colors"
                >
                  {DIGISHEBA_PARTNER.email}
                </a>
              </p>
            </div>

            <a
              href={DIGISHEBA_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#091A2E] bg-[#F59E0B] hover:bg-[#FBBF24] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('Visit digishebabd.com', 'digishebabd.com ভিজিট করুন')}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {data.info.name}.{' '}
            {t('All rights reserved.', 'সর্বস্বত্ব সংরক্ষিত।')}
          </p>
          <p>
            {t('Designed & Powered by ', 'ডিজাইন ও কারিগরি সহায়তায় ')}
            <a
              href={DIGISHEBA_PARTNER.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 font-semibold hover:text-[#10B981] transition-colors"
            >
              {DIGISHEBA_PARTNER.brandName}
            </a>
            {' · '}
            {DIGISHEBA_PARTNER.ownerName}
          </p>
        </div>
      </div>
    </footer>
  );
};
