import React, { useState, useMemo } from 'react';
import { ArrowUpRight, X, Search } from 'lucide-react';
import { useSchoolStore } from '../../store/useSchoolStore';
import { usePreferences } from '../../store/usePreferences';
import { BlogPost } from '../../types/school';
import { formatDisplayDate } from '../../utils/formatDate';
import { SafeImage } from '../common/SafeImage';
import { Pagination } from '../common/Pagination';

const PAGE_SIZE = 3;

const BLOG_CATEGORIES: Array<'All' | BlogPost['category']> = [
  'All',
  'Education Tips',
  'Student Achievements',
  'Teacher Insights',
  'Campus Life',
];

export const BlogSection: React.FC = () => {
  const { data } = useSchoolStore();
  const { lang, t } = usePreferences();
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [category, setCategory] = useState<'All' | BlogPost['category']>('All');
  const [query, setQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBlogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...data.blogs]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .filter((p) => (category === 'All' ? true : p.category === category))
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q)
      );
  }, [data.blogs, category, query]);

  const safePage = Math.min(currentPage, Math.max(1, Math.ceil(filteredBlogs.length / PAGE_SIZE)));
  const pagedBlogs = filteredBlogs.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const [leadPost, ...otherPosts] = pagedBlogs;

  return (
    <section
      id="blog"
      className="py-20 lg:py-24 bg-[#F8FAFC] dark:bg-slate-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-[#047857] dark:text-[#10B981] tracking-wide mb-2">
              {t('Journal & Insights', 'জার্নাল ও শিক্ষা ভাবনা')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white">
              {t('School Blog & Stories', 'স্কুল ব্লগ ও প্রতিবেদন')}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={t('Search articles...', 'লেখা খুঁজুন...')}
                aria-label="Search blog articles"
                className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              />
            </div>

            <div
              className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg overflow-x-auto"
              role="tablist"
              aria-label="Filter blog posts by category"
            >
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  onClick={() => {
                    setCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    category === cat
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

        {!leadPost ? (
          <div className="py-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
            {t('No blog articles match your filter.', 'আপনার ফিল্টারে কোনো লেখা পাওয়া যায়নি।')}
          </div>
        ) : (
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Lead Story */}
            <article
              onClick={() => setSelectedPost(leadPost)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedPost(leadPost);
                }
              }}
              tabIndex={0}
              role="button"
              className="lg:col-span-7 group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <SafeImage
                  src={leadPost.imageUrl}
                  alt={leadPost.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackLabel={leadPost.title}
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                    {leadPost.category} · {formatDisplayDate(leadPost.date)} · {leadPost.readTime}
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0F2A4A] dark:text-white group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors leading-snug text-balance">
                    {lang === 'bn' && leadPost.titleBn ? leadPost.titleBn : leadPost.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    {lang === 'bn' && leadPost.excerptBn ? leadPost.excerptBn : leadPost.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0F2A4A] dark:text-white">
                      {leadPost.author}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {leadPost.authorRole}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#047857] dark:text-[#10B981] whitespace-nowrap">
                    {t('Read Article', 'বিস্তারিত পড়ুন')}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>

            {/* Secondary Stories */}
            <div className="lg:col-span-5 divide-y divide-slate-200 dark:divide-slate-800 border-t lg:border-t-0 border-slate-200 dark:border-slate-800 flex flex-col justify-between">
              {otherPosts.length === 0 ? (
                <div className="py-10 text-sm text-slate-500 dark:text-slate-400">
                  {t(
                    'Only one article matches this filter.',
                    'এই বিভাগে একটি লেখা পাওয়া গেছে।'
                  )}
                </div>
              ) : (
                otherPosts.slice(0, 4).map((post) => (
                  <article
                    key={post.id}
                    onClick={() => setSelectedPost(post)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPost(post);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className="group py-5 first:pt-5 lg:first:pt-0 last:pb-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded-lg"
                  >
                    <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {post.category} · {formatDisplayDate(post.date)} · {post.readTime}
                    </p>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2A4A] dark:text-white group-hover:text-[#047857] dark:group-hover:text-[#10B981] transition-colors leading-snug">
                      {lang === 'bn' && post.titleBn ? post.titleBn : post.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {lang === 'bn' && post.excerptBn ? post.excerptBn : post.excerpt}
                    </p>
                    <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t('By', 'লিখেছেন')} {post.author}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        <Pagination
          currentPage={safePage}
          totalItems={filteredBlogs.length}
          pageSize={PAGE_SIZE}
          onPageChange={setCurrentPage}
          itemLabelEn="articles"
          itemLabelBn="টি লেখা"
        />
      </div>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 bg-[#091A2E]/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedPost(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
        >
          <article
            className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-slate-200 dark:border-slate-800 animate-modal-rise"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {selectedPost.category} · {formatDisplayDate(selectedPost.date)} ·{' '}
                {selectedPost.readTime}
              </p>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors"
                aria-label="Close article reader"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/8] bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <SafeImage
                src={selectedPost.imageUrl}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
                fallbackLabel={selectedPost.title}
              />
            </div>

            <div className="px-6 sm:px-10 py-8 sm:py-10 max-w-2xl mx-auto">
              <h3
                id="blog-modal-title"
                className="font-display text-2xl sm:text-4xl font-bold text-[#0F2A4A] dark:text-white leading-tight text-balance"
              >
                {lang === 'bn' && selectedPost.titleBn ? selectedPost.titleBn : selectedPost.title}
              </h3>

              <div className="mt-5 pb-6 border-b border-slate-200 dark:border-slate-800">
                <p className="text-sm font-semibold text-[#0F2A4A] dark:text-white">
                  {selectedPost.author}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedPost.authorRole}
                </p>
              </div>

              <div className="mt-6 space-y-5 text-[15.5px] text-slate-700 dark:text-slate-300 leading-[1.85]">
                {(lang === 'bn' && selectedPost.contentBn && selectedPost.contentBn.length > 0
                  ? selectedPost.contentBn
                  : selectedPost.content
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
};
