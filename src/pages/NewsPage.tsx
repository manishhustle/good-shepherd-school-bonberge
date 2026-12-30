import { useState } from 'react';
import { X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { useCms } from '../context/CmsContext';
import type { NewsArticle } from '../types/cms';

const CATEGORIES = ['All', 'Academics', 'Community', 'Announcements', 'Excursions'] as const;

export function NewsPage() {
  const { cms } = useCms();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const articles = [...cms.news]
    .filter((a) => filter === 'All' || a.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHeader
        kicker="News"
        breadcrumb="News"
        title="News & Announcements"
        subtitle="Official school updates published by administration."
      />

      <section className="py-14 sm:py-20 bg-[#ecf5f5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#d4e4e3] bg-white p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
                  filter === cat
                    ? 'bg-[#006d77] text-[#ecf5f5]'
                    : 'text-[#334155] hover:bg-[#ecf5f5] hover:text-[#006d77]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {articles.length === 0 ? (
            <div className="rounded-2xl border border-[#d4e4e3] bg-white p-10 sm:p-14 text-center">
              <h2 className="font-display text-2xl font-semibold text-[#006d77]">
                No published updates yet
              </h2>
              <p className="mt-2.5 mx-auto max-w-md text-[15px] leading-relaxed text-[#334155]">
                Official school news, announcements, and updates will appear here once published by
                school administration.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col rounded-2xl border border-[#d4e4e3] bg-white overflow-hidden"
                >
                  {article.image && (
                    <div className="aspect-[16/9] w-full bg-[#006d77]">
                      <SmartImage
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover object-top"
                        fallbackTitle={article.title}
                      />
                    </div>
                  )}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-[#334155]">
                    <span className="font-semibold text-[#11a99d]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.author}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#006d77] leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#334155] flex-1">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-5 w-fit text-sm font-semibold text-[#006d77] underline hover:text-[#11a99d] cursor-pointer"
                  >
                    Read full article
                  </button>
                </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#001524]/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 border border-[#d4e4e3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4e4e3] text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-xs font-semibold text-[#11a99d] tabular-nums">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.author}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#006d77] pr-10">
              {activeArticle.title}
            </h3>
            {activeArticle.image && (
              <div className="mt-5 aspect-[16/9] overflow-hidden rounded-xl bg-[#006d77]">
                <SmartImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <p className="mt-5 text-[15.5px] leading-[1.8] text-[#1e293b] whitespace-pre-line">
              {activeArticle.content}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
