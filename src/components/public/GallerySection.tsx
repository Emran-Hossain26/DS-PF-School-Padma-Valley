import React, { useState, useEffect, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Play, Film, Images } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { GalleryCategory, VideoItem } from '../../types/school';
import { formatDisplayDate } from '../../utils/formatDate';
import { SafeImage } from '../common/SafeImage';
import { Pagination } from '../common/Pagination';

const PAGE_SIZE = 4;

const FILTERS: Array<'All' | GalleryCategory> = [
  'All',
  'Campus',
  'Sports',
  'Classroom',
  'Cultural Events',
];

export const GallerySection: React.FC = () => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();
  const [mediaTab, setMediaTab] = useState<'photos' | 'videos'>('photos');
  const [filter, setFilter] = useState<'All' | GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const items = useMemo(
    () =>
      data.gallery.filter((item) => (filter === 'All' ? true : item.category === filter)),
    [data.gallery, filter]
  );

  const videos = useMemo(
    () =>
      data.videos.filter((vid) => (filter === 'All' ? true : vid.category === filter)),
    [data.videos, filter]
  );

  const activeTotal = mediaTab === 'photos' ? items.length : videos.length;
  const safePage = Math.min(currentPage, Math.max(1, Math.ceil(activeTotal / PAGE_SIZE)));
  const pagedItems = items.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const pagedVideos = videos.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => {
    if (lightboxIdx === null && !activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
        setActiveVideo(null);
      }
      if (lightboxIdx !== null && e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % pagedItems.length));
      }
      if (lightboxIdx !== null && e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + pagedItems.length) % pagedItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, activeVideo, pagedItems.length]);

  const activeItem = lightboxIdx !== null ? pagedItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="py-20 lg:py-24 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Campus Moments', 'ক্যাম্পাসের মুহূর্তসমূহ')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('Photo & Video Gallery', 'ছবি ও ভিডিও গ্যালারি')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Media Type Switcher */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setMediaTab('photos');
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  mediaTab === 'photos'
                    ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Images className="w-3.5 h-3.5" aria-hidden="true" />
                {t(`Photos (${data.gallery.length})`, `ছবি (${data.gallery.length})`)}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMediaTab('videos');
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                  mediaTab === 'videos'
                    ? 'bg-[#0F2A4A] dark:bg-[#10B981] text-white dark:text-[#091A2E]'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                {t(`Videos (${data.videos.length})`, `ভিডিও (${data.videos.length})`)}
              </button>
            </div>

            {/* Category Filter */}
            <div
              className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto"
              role="tablist"
              aria-label="Filter gallery by category"
            >
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => {
                    setFilter(cat);
                    setCurrentPage(1);
                    setLightboxIdx(null);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    filter === cat
                      ? 'bg-white dark:bg-slate-900 text-[#0F2A4A] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0F2A4A] dark:hover:text-white'
                  }`}
                >
                  {cat === 'All' ? t('All', 'সকল') : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {mediaTab === 'photos' ? (
          items.length === 0 ? (
            <div className="py-16 text-center bg-[#F8FAFC] dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {t('No photos in this category yet.', 'এই বিভাগে এখনো কোনো ছবি যুক্ত হয়নি।')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pagedItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="group relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 text-left aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    fallbackLabel={item.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091A2E]/85 via-[#091A2E]/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-3.5 right-3.5 p-2 rounded-full bg-black/35 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xs text-white/80 font-medium tabular-nums">
                      {item.category} · {formatDisplayDate(item.date)}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white leading-snug">
                      {lang === 'bn' && item.titleBn ? item.titleBn : item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )
        ) : videos.length === 0 ? (
          <div className="py-16 text-center bg-[#F8FAFC] dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {t('No videos in this category yet.', 'এই বিভাগে এখনো কোনো ভিডিও যুক্ত হয়নি।')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pagedVideos.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="group relative rounded-2xl overflow-hidden bg-slate-900 text-left aspect-[16/10] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                <SafeImage
                  src={`https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                  alt={vid.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 opacity-90"
                  fallbackLabel={vid.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091A2E]/90 via-[#091A2E]/25 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#10B981] text-[#091A2E] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                    <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </div>
                {vid.duration && (
                  <span className="absolute top-3.5 right-3.5 px-2 py-0.5 rounded bg-black/65 text-white text-xs font-mono tabular-nums">
                    {vid.duration}
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs text-white/80 font-medium tabular-nums">
                    {vid.category} · {formatDisplayDate(vid.date)}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-white leading-snug">
                    {lang === 'bn' && vid.titleBn ? vid.titleBn : vid.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        <Pagination
          currentPage={safePage}
          totalItems={activeTotal}
          pageSize={PAGE_SIZE}
          onPageChange={(page) => {
            setCurrentPage(page);
            setLightboxIdx(null);
          }}
          itemLabelEn={mediaTab === 'photos' ? 'photos' : 'videos'}
          itemLabelBn={mediaTab === 'photos' ? 'টি ছবি' : 'টি ভিডিও'}
        />
      </div>

      {/* Photo Lightbox */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#091A2E]/92 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {pagedItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + pagedItems.length) % pagedItems.length);
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % pagedItems.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-xl overflow-hidden bg-black max-h-[72vh] flex items-center justify-center">
              <SafeImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full max-h-[72vh] object-contain"
                fallbackLabel={activeItem.title}
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
              <div>
                <p className="text-xs text-[#F59E0B] font-medium tabular-nums">
                  {activeItem.category} · {formatDisplayDate(activeItem.date)}
                </p>
                <h3 className="font-display text-xl font-bold mt-1">
                  {lang === 'bn' && activeItem.titleBn ? activeItem.titleBn : activeItem.title}
                </h3>
                <p className="text-sm text-slate-300 mt-1 max-w-2xl">{activeItem.caption}</p>
              </div>
              <p className="text-xs text-slate-400 tabular-nums shrink-0">
                {lightboxIdx + 1} / {pagedItems.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-[#091A2E]/92 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close video player"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-4xl w-full animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-2xl border border-white/10">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <div className="mt-4 text-white">
              <p className="text-xs text-[#F59E0B] font-medium tabular-nums">
                {activeVideo.category} · {formatDisplayDate(activeVideo.date)}
              </p>
              <h3 className="font-display text-xl font-bold mt-1">
                {lang === 'bn' && activeVideo.titleBn ? activeVideo.titleBn : activeVideo.title}
              </h3>
              <p className="text-sm text-slate-300 mt-1">{activeVideo.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
