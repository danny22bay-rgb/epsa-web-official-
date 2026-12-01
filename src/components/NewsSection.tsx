import { useMemo, useState } from 'react';
import { ArrowUpRight, Newspaper, Search, Send, X } from 'lucide-react';
import {
  EPSA_CONTACT,
  EPSA_NEWS,
  type NewsArticle,
  type NewsCategory,
} from '../data/epsaData';

const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'Partnerships',
  'Global IPSF',
  'Advocacy',
  'Chapters',
];

export function NewsSection() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EPSA_NEWS.filter((item) => {
      const catMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const leadArticle = filteredNews[0] ?? null;
  const secondaryArticles = filteredNews.slice(1, 3);
  const archiveArticles = filteredNews.slice(3);

  return (
    <section
      id="news"
      className="py-16 lg:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-blue-700 tracking-wide">
              Media &amp; Publications Subcommittee
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight mt-2"
              style={{ textWrap: 'balance' }}
            >
              News Updates &amp; Official Dispatches
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Verified updates on national internships, IPSF global standing, research competitions, and student advocacy initiatives.
            </p>
            <a
              href={EPSA_CONTACT.newsTelegramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 underline underline-offset-4"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Follow EPSA News on Telegram ({EPSA_CONTACT.newsTelegram})</span>
            </a>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dispatches..."
              aria-label="Search EPSA news updates"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:bg-white"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-6 flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter news updates by category"
        >
          {NEWS_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  active
                    ? 'bg-blue-700 text-white border-blue-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {filteredNews.length === 0 ? (
          <div className="mt-10 p-12 border border-slate-200 rounded-xl text-center text-sm text-slate-500">
            No news dispatches match your current search or filter.
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Tier 1 + Tier 2: Lead Story + Secondary Features */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {leadArticle && (
                <article className="lg:col-span-7 border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                  {leadArticle.image && !failedImages[leadArticle.id] ? (
                    <div
                      className={`aspect-[16/10] w-full overflow-hidden ${
                        leadArticle.id === 'news-ipsf-full-membership-2026'
                          ? 'bg-teal-950 flex items-center justify-center p-2'
                          : leadArticle.id === 'news-abol-magazine-first-edition'
                            ? 'bg-slate-950 flex items-center justify-center p-2'
                            : leadArticle.id === 'news-mega-digital-library-phase-1'
                              ? 'bg-sky-50 flex items-center justify-center p-2'
                              : 'bg-slate-100'
                      }`}
                    >
                      <img
                        src={leadArticle.image}
                        alt={leadArticle.title}
                        className={`w-full h-full ${
                          leadArticle.id === 'news-ipsf-full-membership-2026' ||
                          leadArticle.id === 'news-abol-magazine-first-edition' ||
                          leadArticle.id === 'news-mega-digital-library-phase-1'
                            ? 'object-contain'
                            : 'object-cover'
                        }`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [leadArticle.id]: true,
                          }))
                        }
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/10] w-full bg-gradient-to-br from-slate-100 to-blue-50 flex flex-col items-center justify-center p-8 text-center">
                      <Newspaper className="w-9 h-9 text-blue-700 mb-2" />
                      <p className="text-sm font-semibold text-slate-800">
                        {leadArticle.category}
                      </p>
                    </div>
                  )}

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-blue-700">
                        {leadArticle.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.readTime}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 mt-3 leading-snug">
                      {leadArticle.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {leadArticle.excerpt}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveArticle(leadArticle)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer py-1"
                    >
                      <span>Read Full Dispatch</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              )}

              <div className="lg:col-span-5 space-y-6">
                {secondaryArticles.map((article) => (
                  <article
                    key={article.id}
                    className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between"
                  >
                    {article.image && !failedImages[article.id] && (
                      <div
                        className={`aspect-[16/9] w-full overflow-hidden border-b border-slate-100 ${
                          article.id === 'news-ipsf-full-membership-2026'
                            ? 'bg-teal-950 flex items-center justify-center p-2'
                            : 'bg-slate-100'
                        }`}
                      >
                        <img
                          src={article.image}
                          alt={article.title}
                          className={`w-full h-full ${
                            article.id === 'news-ipsf-full-membership-2026'
                              ? 'object-contain'
                              : 'object-cover'
                          }`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [article.id]: true,
                            }))
                          }
                        />
                      </div>
                    )}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-medium text-blue-700">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.publishedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-slate-900 mt-2.5 leading-snug">
                          {article.title}
                        </h3>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {article.excerpt}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer self-start py-1"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Tier 3: Compact Archive Rows */}
            {archiveArticles.length > 0 && (
              <div className="border-t border-slate-200 pt-8">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">
                  More Association Dispatches
                </h3>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
                  {archiveArticles.map((article) => (
                    <div
                      key={article.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-medium text-blue-700">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.publishedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h4 className="font-display text-lg font-semibold text-slate-900">
                          {article.title}
                        </h4>
                        <p className="text-sm text-slate-600">
                          {article.excerpt}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer py-2"
                      >
                        <span>Read Dispatch</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-[1px]"
        >
          <article className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-blue-700">
                  {activeArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article reader"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3
              id="news-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 mt-6 leading-snug"
            >
              {activeArticle.title}
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              By {activeArticle.author}
            </p>

            {activeArticle.gallery && activeArticle.gallery.length > 0 ? (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeArticle.gallery.map((item) => (
                  <figure key={item.src}>
                    <img
                      src={item.src}
                      alt={item.caption}
                      className="w-full aspect-[4/3] object-cover rounded-lg border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                    <figcaption className="mt-1.5 text-xs italic text-slate-500">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              activeArticle.image &&
              !failedImages[activeArticle.id] && (
                <figure className="mt-6">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className={`w-full rounded-lg border border-slate-200 ${
                      activeArticle.id === 'news-ipsf-full-membership-2026'
                        ? 'max-h-[460px] object-contain bg-teal-950'
                        : activeArticle.id === 'news-abol-magazine-first-edition'
                          ? 'max-h-[480px] object-contain bg-slate-950'
                          : activeArticle.id === 'news-mega-digital-library-phase-1'
                            ? 'max-h-[440px] object-contain bg-sky-50'
                            : 'aspect-[16/10] object-cover'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  {activeArticle.imageCaption && (
                    <figcaption className="mt-2 text-xs italic text-slate-500">
                      {activeArticle.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )
            )}

            <div className="mt-6 space-y-4 max-w-prose text-base text-slate-700 leading-[1.75]">
              {activeArticle.body.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={
                    index === 0
                      ? 'first-letter:text-4xl first-letter:font-display first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:text-slate-900'
                      : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {activeArticle.externalUrl && (
              <div className="mt-7 pt-5 border-t border-slate-200">
                <a
                  href={activeArticle.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-700 text-white text-sm font-semibold rounded-lg hover:bg-blue-800 transition-colors min-h-[44px]"
                >
                  <span>{activeArticle.externalLabel || 'Read Publication'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </article>
        </div>
      )}
    </section>
  );
}
