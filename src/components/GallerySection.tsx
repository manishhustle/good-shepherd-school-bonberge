import { useState } from 'react';
import { X } from 'lucide-react';
import { SmartImage } from './SmartImage';
import { useCms } from '../context/CmsContext';
import type { GalleryAlbumItem } from '../types/cms';

type GalleryTab = 'All' | 'Graduation' | 'Field Trips' | 'Campus Life';
const TABS: GalleryTab[] = ['All', 'Graduation', 'Field Trips', 'Campus Life'];

export function GallerySection({ limit }: { limit?: number }) {
  const { cms } = useCms();
  const [activeTab, setActiveTab] = useState<GalleryTab>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryAlbumItem | null>(null);

  const filtered =
    activeTab === 'All'
      ? cms.gallery
      : cms.gallery.filter((item) => item.category === activeTab);
  const visibleItems = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#F2EEE6]/55 border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#B45309]">
              Campus Moments
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight text-[#1B4332]">
              Gallery of milestones, trips, and everyday learning.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Gallery albums"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#E5DFD3] bg-white p-1"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1B4332] text-[#FAF8F5]'
                      : 'text-[#57534E] hover:text-[#1B4332] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group flex flex-col text-left rounded-2xl border border-[#E5DFD3] bg-white overflow-hidden transition-colors hover:border-[#1B4332]/40 cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1B4332]">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackTitle={item.title}
                  fallbackSubtitle={item.category}
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#B45309] font-semibold">
                  <span>{item.category}</span>
                  {item.date && <span className="text-[#57534E] tabular-nums">{item.date}</span>}
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#1B4332]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#57534E]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10281E]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-white overflow-hidden border border-[#E5DFD3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1B4332] border border-[#E5DFD3] hover:bg-[#FAF8F5] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[4/3] w-full bg-[#1B4332]">
              <SmartImage
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-full w-full"
                imgClassName="h-full w-full object-contain bg-[#10281E]"
                fallbackTitle={selectedItem.title}
                fallbackSubtitle={selectedItem.category}
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[#B45309]">{selectedItem.category}</p>
              <h3
                id="gallery-modal-title"
                className="mt-1 font-serif text-2xl font-semibold text-[#1B4332]"
              >
                {selectedItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
