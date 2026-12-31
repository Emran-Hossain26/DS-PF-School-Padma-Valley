import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { Activity } from '../../types/school';
import { IMAGE_PRESETS, SCHOOL_IMAGES } from '../../data/seedData';
import { formatDisplayDate } from '../../utils/formatDate';
import { SafeImage } from '../common/SafeImage';

const EMPTY_FORM = {
  title: '',
  category: 'Science' as Activity['category'],
  date: new Date().toISOString().slice(0, 10),
  location: 'Padma Valley Campus',
  imageUrl: SCHOOL_IMAGES.scienceFair as string,
  summary: '',
  details: '',
  coordinator: '',
};

export const AdminActivitiesTab: React.FC = () => {
  const { data, addActivity, updateActivity, deleteActivity } = useSchoolStore();
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormOpen(true);
  };

  const openEdit = (act: Activity) => {
    setEditingId(act.id);
    setForm({
      title: act.title,
      category: act.category,
      date: act.date,
      location: act.location,
      imageUrl: act.imageUrl,
      summary: act.summary,
      details: act.details,
      coordinator: act.coordinator,
    });
    setFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) return;
    const payload = {
      ...form,
      title: form.title.trim(),
      summary: form.summary.trim(),
      details: form.details.trim() || form.summary.trim(),
      location: form.location.trim() || 'Upashahar Campus',
      coordinator: form.coordinator.trim() || 'Faculty Coordinator',
      imageUrl: form.imageUrl.trim() || SCHOOL_IMAGES.heroCampus,
    };
    if (editingId) {
      updateActivity({ ...payload, id: editingId });
    } else {
      addActivity(payload);
    }
    setFormOpen(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">
            Manage Activities & Events
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Publish co-curricular events, fairs, and sports fixtures to the public showcase.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0F2A4A] hover:bg-[#163A63] rounded-lg transition-colors whitespace-nowrap"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Activity</span>
        </button>
      </div>

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4 animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0F2A4A] dark:text-white">
              {editingId ? 'Edit Activity' : 'Publish Activity / Event'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-800"
              aria-label="Close form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Activity Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Inter-School Math Olympiad"
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as Activity['category'] })
                }
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:text-white"
              >
                <option value="Science">Science</option>
                <option value="Cultural">Cultural</option>
                <option value="Sports">Sports</option>
                <option value="Clubs">Clubs</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Event Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg tabular-nums focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Coordinator</label>
              <input
                type="text"
                value={form.coordinator}
                onChange={(e) => setForm({ ...form, coordinator: e.target.value })}
                placeholder="e.g., Tanvir Ahmed"
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Image URL or Choose Campus Preset
              </label>
              <input
                type="text"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="/src/assets/images/..."
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
              <div className="flex flex-wrap gap-2 mt-2">
                {IMAGE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setForm({ ...form, imageUrl: preset.url })}
                    className={`px-2.5 py-1 text-xs rounded-md border transition-colors ${
                      form.imageUrl === preset.url
                        ? 'bg-[#0F2A4A] text-white border-[#0F2A4A]'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-800'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Short Summary *
              </label>
              <input
                type="text"
                required
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Full Details
              </label>
              <textarea
                rows={3}
                value={form.details}
                onChange={(e) => setForm({ ...form, details: e.target.value })}
                className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors"
            >
              {editingId ? 'Save Changes' : 'Publish Activity'}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {data.activities.map((act) => (
          <div
            key={act.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col"
          >
            <div className="flex gap-4 p-4">
              <div className="w-24 h-20 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800">
                <SafeImage src={act.imageUrl} alt={act.title} fallbackLabel={act.title} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {act.category} · {formatDisplayDate(act.date)}
                </p>
                <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white mt-0.5 truncate">{act.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{act.summary}</p>
              </div>
            </div>
            <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400 truncate pr-2">{act.location}</span>
              <div className="inline-flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(act)}
                  className="px-2.5 py-1 text-slate-700 dark:text-slate-300 hover:bg-slate-200 rounded-md transition-colors inline-flex items-center gap-1"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => deleteActivity(act.id)}
                  className="px-2.5 py-1 text-red-600 hover:bg-red-50 rounded-md transition-colors inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
