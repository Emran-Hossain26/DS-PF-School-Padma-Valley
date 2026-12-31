import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, Megaphone } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { Notice, NoticeCategory } from '../../types/school';
import { formatDisplayDate } from '../../utils/formatDate';

const CATEGORIES: NoticeCategory[] = ['Academic', 'Events', 'Holidays', 'Exams'];

const EMPTY_FORM = {
  title: '',
  titleBn: '',
  category: 'Academic' as NoticeCategory,
  date: new Date().toISOString().slice(0, 10),
  summary: '',
  summaryBn: '',
  body: '',
  bodyBn: '',
  urgent: false,
  attachmentName: '',
};

export const AdminNoticesTab: React.FC = () => {
  const { data, addNotice, updateNotice, deleteNotice } = useSchoolStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, date: new Date().toISOString().slice(0, 10) });
    setFormOpen(true);
  };

  const openEdit = (notice: Notice) => {
    setEditingId(notice.id);
    setForm({
      title: notice.title,
      titleBn: notice.titleBn || '',
      category: notice.category,
      date: notice.date,
      summary: notice.summary,
      summaryBn: notice.summaryBn || '',
      body: notice.body,
      bodyBn: notice.bodyBn || '',
      urgent: notice.urgent,
      attachmentName: notice.attachmentName || '',
    });
    setFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) return;
    const payload = {
      title: form.title.trim(),
      titleBn: form.titleBn.trim() || undefined,
      category: form.category,
      date: form.date,
      summary: form.summary.trim(),
      summaryBn: form.summaryBn.trim() || undefined,
      body: form.body.trim() || form.summary.trim(),
      bodyBn: form.bodyBn.trim() || undefined,
      urgent: form.urgent,
      attachmentName: form.attachmentName.trim() || undefined,
    };
    if (editingId) {
      updateNotice({ ...payload, id: editingId });
    } else {
      addNotice(payload);
    }
    setFormOpen(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">Manage Notices (EN / বাংলা)</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Changes update the public Notice Board and scrolling ticker immediately.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F2A4A] dark:bg-[#10B981] dark:text-[#091A2E] hover:opacity-95 rounded-lg transition-opacity whitespace-nowrap"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Notice</span>
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0F2A4A] dark:text-white">
              {editingId ? 'Edit Notice' : 'Publish New Notice'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Close form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Title (English) *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Science Fair Registration Extended"
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">শিরোনাম (বাংলা - ঐচ্ছিক)</label>
              <input
                type="text"
                value={form.titleBn}
                onChange={(e) => setForm({ ...form, titleBn: e.target.value })}
                placeholder="যেমন: বিজ্ঞান মেলায় নিবন্ধনের সময় বৃদ্ধি"
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as NoticeCategory })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Publish Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Brief Preview (English) *
              </label>
              <input
                type="text"
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="One-line summary shown on the Notice Board"
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                সংক্ষিপ্ত বিবরণ (বাংলা - ঐচ্ছিক)
              </label>
              <input
                type="text"
                value={form.summaryBn}
                onChange={(e) => setForm({ ...form, summaryBn: e.target.value })}
                placeholder="এক লাইনে সংক্ষিপ্ত বিবরণ..."
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Notice Description (English)
              </label>
              <textarea
                rows={4}
                value={form.body}
                onChange={(e) => setForm({ ...form, body: e.target.value })}
                placeholder="Full announcement text..."
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                বিস্তারিত নোটিশ (বাংলা - ঐচ্ছিক)
              </label>
              <textarea
                rows={4}
                value={form.bodyBn}
                onChange={(e) => setForm({ ...form, bodyBn: e.target.value })}
                placeholder="বাংলায় সম্পূর্ণ নোটিশ..."
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Attachment Label (Optional)
              </label>
              <input
                type="text"
                value={form.attachmentName}
                onChange={(e) => setForm({ ...form, attachmentName: e.target.value })}
                placeholder="e.g., Exam-Routine-2027.txt"
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="flex items-end pb-1">
              <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.urgent}
                  onChange={(e) => setForm({ ...form, urgent: e.target.checked })}
                  className="w-4 h-4 rounded accent-[#0F2A4A]"
                />
                <span>Show in scrolling top ticker (Urgent)</span>
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors"
            >
              {editingId ? 'Save Changes' : 'Publish Notice'}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Notices Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4 whitespace-nowrap">Category</th>
                <th className="py-3 px-4 whitespace-nowrap">Date</th>
                <th className="py-3 px-4 whitespace-nowrap">Ticker</th>
                <th className="py-3 px-4 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {data.notices.map((notice) => (
                <tr key={notice.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 px-4 min-w-[240px]">
                    <p className="font-semibold text-[#0F2A4A] dark:text-white">{notice.title}</p>
                    {notice.titleBn && (
                      <p className="text-xs text-[#047857] dark:text-[#10B981] mt-0.5">{notice.titleBn}</p>
                    )}
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">{notice.summary}</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 whitespace-nowrap">{notice.category}</td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap">
                    {formatDisplayDate(notice.date)}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => updateNotice({ ...notice, urgent: !notice.urgent })}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md transition-colors ${
                        notice.urgent
                          ? 'bg-amber-100 text-[#92400E]'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-[#0F2A4A] dark:hover:text-white'
                      }`}
                    >
                      <Megaphone className="w-3 h-3" aria-hidden="true" />
                      <span>{notice.urgent ? 'On Ticker' : 'Hidden'}</span>
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(notice)}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-[#0F2A4A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        aria-label={`Edit ${notice.title}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteNotice(notice.id)}
                        className="p-2 text-slate-500 dark:text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                        aria-label={`Delete ${notice.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
