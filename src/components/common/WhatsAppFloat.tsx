import React, { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';

export const WhatsAppFloat: React.FC = () => {
  const { data } = useSchoolStore();
  const { t } = usePreferences();
  const [open, setOpen] = useState(false);

  const cleanWa = (data.info.whatsappPhone || data.info.admissionsPhone || '+8801711458920').replace(/[^0-9]/g, '');
  const telHref = `tel:${(data.info.admissionsPhone || data.info.phone).replace(/\s+/g, '')}`;
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    `Assalamu Alaikum, I would like admission information about ${data.info.name}.`
  )}`;

  return (
    <div className="whatsapp-float print:hidden fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-4 animate-modal-rise">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
            <span className="text-sm font-bold text-[#0F2A4A] dark:text-white">
              {t('Quick Contact', 'দ্রুত যোগাযোগ')}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
              aria-label="Close contact options"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {t('Reach our admissions desk directly via WhatsApp or phone call.', 'ভর্তি সংক্রান্ত যেকোনো তথ্যের জন্য সরাসরি হোয়াটসঅ্যাপ বা কল করুন।')}
          </p>
          <div className="mt-3 space-y-2">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {t('Chat on WhatsApp', 'হোয়াটসঅ্যাপে মেসেজ')}
            </a>
            <a
              href={telHref}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#0F2A4A] hover:bg-[#163A63] dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-semibold transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {data.info.admissionsPhone}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t('Quick Contact via WhatsApp or Call', 'দ্রুত যোগাযোগ করুন')}
        className="w-13 h-13 rounded-full bg-[#059669] hover:bg-[#047857] text-white shadow-lg flex items-center justify-center transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
      >
        {open ? <X className="w-5 h-5" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
};
