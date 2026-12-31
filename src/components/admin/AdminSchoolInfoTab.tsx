import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { SchoolInfo } from '../../types/school';

export const AdminSchoolInfoTab: React.FC = () => {
  const { data, updateSchoolInfo } = useSchoolStore();
  const [form, setForm] = useState<SchoolInfo>(data.info);

  useEffect(() => {
    setForm(data.info);
  }, [data.info]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSchoolInfo(form);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">Update School Info (EN / বাংলা)</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
          Edit Principal’s message, WhatsApp/phone contact details, ticker messages, and live admission status.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Hero Tagline (English)</label>
            <input
              type="text"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">হিরো ট্যাগলাইন (বাংলা)</label>
            <input
              type="text"
              value={form.taglineBn || ''}
              onChange={(e) => setForm({ ...form, taglineBn: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Admission Status</label>
            <select
              value={form.admissionStatus}
              onChange={(e) =>
                setForm({
                  ...form,
                  admissionStatus: e.target.value as SchoolInfo['admissionStatus'],
                })
              }
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 dark:text-white"
            >
              <option value="Open">Open</option>
              <option value="Waitlist">Waitlist</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Admission Session Label</label>
            <input
              type="text"
              value={form.admissionSession}
              onChange={(e) => setForm({ ...form, admissionSession: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Featured Ticker Message (English)</label>
            <input
              type="text"
              value={form.customTickerNote}
              onChange={(e) => setForm({ ...form, customTickerNote: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">আপডেট টিকার বার্তা (বাংলা)</label>
            <input
              type="text"
              value={form.customTickerNoteBn || ''}
              onChange={(e) => setForm({ ...form, customTickerNoteBn: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Principal’s Name</label>
            <input
              type="text"
              value={form.principalName}
              onChange={(e) => setForm({ ...form, principalName: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Principal’s Qualification</label>
            <input
              type="text"
              value={form.principalQualification}
              onChange={(e) => setForm({ ...form, principalQualification: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Principal’s Message (English)</label>
            <textarea
              rows={5}
              value={form.principalMessage}
              onChange={(e) => setForm({ ...form, principalMessage: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">অধ্যক্ষের বাণী (বাংলা)</label>
            <textarea
              rows={5}
              value={form.principalMessageBn || ''}
              onChange={(e) => setForm({ ...form, principalMessageBn: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-700 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Main Campus Phone</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg tabular-nums dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Admissions Hotline</label>
            <input
              type="text"
              value={form.admissionsPhone}
              onChange={(e) => setForm({ ...form, admissionsPhone: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg tabular-nums dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">WhatsApp Quick-Contact Number</label>
            <input
              type="text"
              value={form.whatsappPhone || ''}
              onChange={(e) => setForm({ ...form, whatsappPhone: e.target.value })}
              placeholder="+8801711458920"
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg tabular-nums dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Contact Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Office Hours</label>
            <input
              type="text"
              value={form.officeHours}
              onChange={(e) => setForm({ ...form, officeHours: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Campus Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors"
        >
          <Save className="w-4 h-4" aria-hidden="true" />
          <span>Save School Information</span>
        </button>
      </form>
    </div>
  );
};
