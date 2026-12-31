import React, { useState } from 'react';
import { Upload, Trash2, Plus, Film, Images } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { GalleryCategory } from '../../types/school';
import { IMAGE_PRESETS } from '../../data/seedData';
import { formatDisplayDate } from '../../utils/formatDate';
import { SafeImage } from '../common/SafeImage';

const CATEGORIES: GalleryCategory[] = ['Campus', 'Sports', 'Classroom', 'Cultural Events'];

function extractYoutubeId(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{6,})/);
  return match ? match[1] : trimmed;
}

export const AdminGalleryTab: React.FC = () => {
  const { data, addGalleryItem, deleteGalleryItem, addVideoItem, deleteVideoItem, showToast } = useSchoolStore();
  const [subTab, setSubTab] = useState<'photos' | 'videos'>('photos');

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('Campus');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState<string>(IMAGE_PRESETS[0].url);

  const [vidTitle, setVidTitle] = useState('');
  const [vidCat, setVidCat] = useState<GalleryCategory>('Campus');
  const [vidInput, setVidInput] = useState('');
  const [vidDuration, setVidDuration] = useState('03:30');
  const [vidCaption, setVidCaption] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.8 * 1024 * 1024) {
      showToast('Please select an image smaller than 1.8 MB for preview.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
        showToast('Photo preview loaded');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;
    addGalleryItem({
      title: title.trim(),
      category,
      date: new Date().toISOString().slice(0, 10),
      imageUrl: imageUrl.trim(),
      caption: caption.trim() || `${category} moment at Padma Valley Model School.`,
    });
    setTitle('');
    setCaption('');
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    const ytId = extractYoutubeId(vidInput);
    if (!vidTitle.trim() || !ytId) return;
    addVideoItem({
      title: vidTitle.trim(),
      category: vidCat,
      date: new Date().toISOString().slice(0, 10),
      youtubeId: ytId,
      duration: vidDuration.trim() || undefined,
      caption: vidCaption.trim() || `${vidCat} video highlight from Padma Valley Model School.`,
    });
    setVidTitle('');
    setVidInput('');
    setVidCaption('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F2A4A] dark:text-white">Manage Gallery & Videos</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Upload campus photos or embed YouTube videos for the public gallery.
          </p>
        </div>

        <div className="inline-flex bg-slate-200 dark:bg-slate-800 p-1 rounded-lg gap-1">
          <button
            type="button"
            onClick={() => setSubTab('photos')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md ${
              subTab === 'photos' ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Images className="w-3.5 h-3.5" /> Photos ({data.gallery.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('videos')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md ${
              subTab === 'videos' ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Film className="w-3.5 h-3.5" /> Videos ({data.videos.length})
          </button>
        </div>
      </div>

      {subTab === 'photos' ? (
        <>
          <form
            onSubmit={handleAddPhoto}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 grid lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Photo Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Prize Distribution Ceremony"
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#10B981] dark:bg-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as GalleryCategory)}
                    className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 dark:text-white"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Image URL or Local Upload</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Paste image URL..."
                    className="flex-1 px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F2A4A] dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg cursor-pointer whitespace-nowrap shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>Upload File</span>
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="sr-only" />
                  </label>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setImageUrl(preset.url)}
                      className="px-2 py-1 text-xs rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Caption</label>
                <input
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Short description shown in lightbox view"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
                />
              </div>

              <button type="submit" className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg">
                <Plus className="w-4 h-4" /> Add Photo to Gallery
              </button>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Live Preview</p>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <SafeImage src={imageUrl} alt="Gallery preview" fallbackLabel="Preview" />
              </div>
            </div>
          </form>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {data.gallery.map((item) => (
              <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-slate-100 dark:bg-slate-800">
                  <SafeImage src={item.imageUrl} alt={item.title} fallbackLabel={item.title} />
                </div>
                <div className="p-3 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F2A4A] dark:text-white truncate">{item.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">{item.category} · {formatDisplayDate(item.date)}</p>
                  </div>
                  <button type="button" onClick={() => deleteGalleryItem(item.id)} className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <form onSubmit={handleAddVideo} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-[#0F2A4A] dark:text-white">Add YouTube Video</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Video Title *"
                value={vidTitle}
                onChange={(e) => setVidTitle(e.target.value)}
                className="px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <select
                value={vidCat}
                onChange={(e) => setVidCat(e.target.value as GalleryCategory)}
                className="px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 dark:text-white"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <input
                type="text"
                required
                placeholder="YouTube URL or Video ID (e.g. aqz-KE-bpKQ) *"
                value={vidInput}
                onChange={(e) => setVidInput(e.target.value)}
                className="px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Duration (e.g. 03:24)"
                value={vidDuration}
                onChange={(e) => setVidDuration(e.target.value)}
                className="px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
              <input
                type="text"
                placeholder="Short Caption"
                value={vidCaption}
                onChange={(e) => setVidCaption(e.target.value)}
                className="sm:col-span-2 px-3.5 py-2 text-sm border border-slate-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white"
              />
            </div>
            <button type="submit" className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg">
              <Plus className="w-4 h-4" /> Add Video
            </button>
          </form>

          <div className="grid sm:grid-cols-2 gap-4">
            {data.videos.map((v) => (
              <div key={v.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F2A4A] dark:text-white truncate">{v.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {v.category} · ID: {v.youtubeId} {v.duration ? `· ${v.duration}` : ''}
                  </p>
                </div>
                <button type="button" onClick={() => deleteVideoItem(v.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
