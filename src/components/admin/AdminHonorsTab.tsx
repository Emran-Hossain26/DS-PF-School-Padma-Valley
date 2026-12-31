import React, { useState } from 'react';
import { Plus, Trash2, Trophy, Quote } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';

export const AdminHonorsTab: React.FC = () => {
  const {
    data,
    addAchievement,
    deleteAchievement,
    addTestimonial,
    deleteTestimonial,
  } = useSchoolStore();

  const [achForm, setAchForm] = useState({
    year: '2026',
    title: '',
    recipient: '',
    organization: '',
  });

  const [testForm, setTestForm] = useState({
    quote: '',
    name: '',
    role: '',
    relation: 'Upashahar, Rajshahi',
  });

  const handleAddAch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!achForm.title.trim()) return;
    addAchievement({
      year: achForm.year.trim() || '2026',
      title: achForm.title.trim(),
      recipient: achForm.recipient.trim() || 'Padma Valley Students',
      organization: achForm.organization.trim() || 'Rajshahi Education Board',
    });
    setAchForm({ year: '2026', title: '', recipient: '', organization: '' });
  };

  const handleAddTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testForm.quote.trim() || !testForm.name.trim()) return;
    addTestimonial({
      quote: testForm.quote.trim(),
      name: testForm.name.trim(),
      role: testForm.role.trim() || 'Parent',
      relation: testForm.relation.trim() || 'Rajshahi',
    });
    setTestForm({ quote: '', name: '', role: '', relation: 'Upashahar, Rajshahi' });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
          Honors & Testimonials
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
          Manage awards, SSC achievements, and parent/alumni reviews.
        </p>
      </div>

      {/* Achievements */}
      <div className="space-y-4">
        <form onSubmit={handleAddAch} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#F59E0B]" /> Add School Achievement
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Year (e.g. 2026)"
              value={achForm.year}
              onChange={(e) => setAchForm({ ...achForm, year: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
            <input
              type="text"
              required
              placeholder="Award / Honor Title *"
              value={achForm.title}
              onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
            <input
              type="text"
              placeholder="Recipient (e.g. Class 9 Science Team)"
              value={achForm.recipient}
              onChange={(e) => setAchForm({ ...achForm, recipient: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
            <input
              type="text"
              placeholder="Awarding Organization"
              value={achForm.organization}
              onChange={(e) => setAchForm({ ...achForm, organization: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#047857] hover:bg-[#065F46] text-white rounded-lg">
            <Plus className="w-3.5 h-3.5" /> Add Achievement
          </button>
        </form>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
          {data.achievements.map((a) => (
            <div key={a.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[#0F2A4A] dark:text-white">{a.year} — {a.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{a.recipient} · {a.organization}</p>
              </div>
              <button type="button" onClick={() => deleteAchievement(a.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="space-y-4">
        <form onSubmit={handleAddTest} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white flex items-center gap-2">
            <Quote className="w-4 h-4 text-[#10B981]" /> Add Parent / Alumni Testimonial
          </h3>
          <textarea
            rows={2}
            required
            placeholder="Quote *"
            value={testForm.quote}
            onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
          />
          <div className="grid sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              placeholder="Name *"
              value={testForm.name}
              onChange={(e) => setTestForm({ ...testForm, name: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
            <input
              type="text"
              placeholder="Role (e.g. Parent of Class 5)"
              value={testForm.role}
              onChange={(e) => setTestForm({ ...testForm, role: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
            <input
              type="text"
              placeholder="Location / Batch"
              value={testForm.relation}
              onChange={(e) => setTestForm({ ...testForm, relation: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
            />
          </div>
          <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#047857] hover:bg-[#065F46] text-white rounded-lg">
            <Plus className="w-3.5 h-3.5" /> Add Testimonial
          </button>
        </form>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
          {data.testimonials.map((t) => (
            <div key={t.id} className="p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-1">“{t.quote}”</p>
                <p className="text-xs font-semibold text-[#0F2A4A] dark:text-white mt-0.5">{t.name} · {t.role}</p>
              </div>
              <button type="button" onClick={() => deleteTestimonial(t.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg shrink-0">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
