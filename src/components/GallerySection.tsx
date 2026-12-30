import { useEffect, useState } from 'react';
import { Expand, Image as ImageIcon, X } from 'lucide-react';
import { SmartImage } from './SmartImage';
import { useCms } from '../context/CmsContext';
import type { GalleryAlbumItem } from '../types/cms';

type GalleryTab = 'All' | 'Graduation' | 'Field Trips' | 'Campus Life';
const TABS: GalleryTab[] = ['All', 'Graduation', 'Field Trips', 'Campus Life'];

export function GallerySection({ limit }: { limit?: number }) {
  const { cms } = useCms();
  const [activeTab, setActiveTab] = useState<GalleryTab>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryAlbumItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const filtered =
    activeTab === 'All'
      ? cms.gallery
      : cms.gallery.filter((item) => item.category === activeTab);
  const visibleItems = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="gallery" className="bg-[#ecf5f5] px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <h2 className="font-display text-[2.2rem] font-bold text-[#006d77] md:text-[2.75rem]">
            Our Campus Gallery
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[1.05rem] text-[#334155]/85">
            Real school photography managed directly from the Staff CMS.
          </p>
        </div>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Gallery albums"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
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
                className={`min-h-[38px] whitespace-nowrap rounded-full px-5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#006d77] text-white'
                    : 'border border-[#d4e4e3] bg-white text-[#334155] hover:border-[#11a99d] hover:text-[#11a99d]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-[#cbd5e1] bg-white px-6 py-16 text-center">
            <ImageIcon className="mx-auto h-10 w-10 text-[#94a3b8]" strokeWidth={1.5} />
            <h3 className="mt-4 font-display text-xl font-bold text-[#006d77]">
              Official Gallery Photos Pending Upload
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#64748b]">
              Authorized administrators can upload verified campus photos into albums via the Staff
              CMS (/admin).
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item, idx) => {
              const isFeature = idx === 0 && activeTab === 'All';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View ${item.title}`}
                  className={`group relative overflow-hidden rounded-2xl border border-[#d4e4e3] bg-white text-left shadow-[0_4px_16px_rgba(15,62,85,0.06)] transition-all duration-200 hover:border-[#11a99d]/60 cursor-pointer ${
                    isFeature ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#e2e8f0] ${
                      isFeature ? 'aspect-[16/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      fallbackTitle={item.title}
                      fallbackSubtitle={item.category}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001524]/82 via-[#001524]/12 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white">
                      <div>
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="mt-0.5 text-xs text-white/80">
                          {item.category}
                          {item.date ? ` · ${item.date}` : ''}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors group-hover:bg-[#11a99d]">
                        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#001524]/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#d4e4e3] px-5 py-3.5">
              <div>
                <h3 id="gallery-modal-title" className="text-base font-bold text-[#006d77]">
                  {selectedItem.title}
                </h3>
                <p className="text-xs text-[#64748b]">
                  {selectedItem.category}
                  {selectedItem.date ? ` · ${selectedItem.date}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#006d77] hover:bg-[#ecf5f5] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#001524]">
              <SmartImage
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full"
                imgClassName="max-h-[70vh] w-full object-contain bg-[#001524]"
                fallbackTitle={selectedItem.title}
                fallbackSubtitle={selectedItem.category}
              />
            </div>
            {selectedItem.caption && (
              <p className="px-6 py-4 text-sm leading-relaxed text-[#334155]">
                {selectedItem.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
