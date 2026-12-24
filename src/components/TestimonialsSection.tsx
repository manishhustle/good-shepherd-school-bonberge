import { TESTIMONIALS } from '../data/schoolData';
import { SmartImage } from './SmartImage';

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#F2EEE6]/55 border-b border-[#E5DFD3]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#B45309]">
            Parent &amp; Alumni Voices
          </p>
          <h2 className="mt-2 font-serif text-[clamp(1.85rem,3.2vw,2.65rem)] font-semibold leading-tight text-[#1B4332]">
            Stories from the families who know us best.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-white p-7 sm:p-8"
            >
              <blockquote className="font-serif italic text-[16.5px] sm:text-[17px] leading-[1.68] text-[#1C1917]">
                “{item.quote}”
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-3.5 border-t border-[#E5DFD3] pt-5">
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  variant="portrait"
                  initials={item.initials}
                  className="h-12 w-12 rounded-full shrink-0 border border-[#E5DFD3]"
                  imgClassName="h-full w-full object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="font-serif text-[16px] font-semibold text-[#1B4332] leading-snug">
                    {item.name}
                  </p>
                  <p className="text-[12.5px] text-[#57534E] leading-snug">
                    {item.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
