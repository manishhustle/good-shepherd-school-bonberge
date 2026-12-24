import { useState } from 'react';
import { X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { useCms } from '../context/CmsContext';
import { useRouter } from '../context/RouterContext';
import type { NewsArticle } from '../types/cms';

const CATEGORIES = ['All', 'Academics', 'Community', 'Announcements', 'Excursions'] as const;

export function NewsPage() {
  const { cms } = useCms();
  const { navigate } = useRouter();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const articles = [...cms.news]
    .filter((a) => filter === 'All' || a.category === filter)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHeader
        kicker="News & Announcements"
        title="Latest stories from BonBerge"
        subtitle="Celebrations, excursion highlights, national exam achievements, and important announcements published by our school team."
      />

      <section className="py-14 sm:py-20 bg-[#FAF8F5]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5DFD3] bg-white p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-[13px] font-semibold cursor-pointer ${
                  filter === cat
                    ? 'bg-[#1B4332] text-[#FAF8F5]'
                    : 'text-[#57534E] hover:bg-[#FAF8F5] hover:text-[#1B4332]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {articles.length === 0 ? (
            <div className="rounded-2xl border border-[#E5DFD3] bg-white p-10 sm:p-14 text-center">
              <h2 className="font-serif text-2xl font-semibold text-[#1B4332]">
                No published updates yet
              </h2>
              <p className="mt-2.5 mx-auto max-w-md text-[15px] leading-relaxed text-[#57534E]">
                Official school news, announcements, and photos will appear here once published by school staff.
              </p>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#143326] transition-colors cursor-pointer"
              >
                Publish via Staff CMS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col rounded-2xl border border-[#E5DFD3] bg-white overflow-hidden"
                >
                  {article.image && (
                    <div className="aspect-[16/9] w-full bg-[#1B4332]">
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
                  <div className="flex items-center gap-2 text-xs text-[#57534E]">
                    <span className="font-semibold text-[#B45309]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.author}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1B4332] leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#57534E] flex-1">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-5 w-fit text-sm font-semibold text-[#1B4332] underline hover:text-[#B45309] cursor-pointer"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10281E]/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 border border-[#E5DFD3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DFD3] text-[#1B4332] hover:bg-[#FAF8F5] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-xs font-semibold text-[#B45309] tabular-nums">
              {activeArticle.category} · {activeArticle.date} · {activeArticle.author}
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#1B4332] pr-10">
              {activeArticle.title}
            </h3>
            {activeArticle.image && (
              <div className="mt-5 aspect-[16/9] overflow-hidden rounded-xl bg-[#1B4332]">
                <SmartImage
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top"
                />
              </div>
            )}
            <p className="mt-5 text-[15.5px] leading-[1.8] text-[#1C1917] whitespace-pre-line">
              {activeArticle.content}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
