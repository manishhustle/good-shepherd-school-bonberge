import { DIRECTOR_MESSAGE, IMAGE_PATHS } from '../data/schoolData';
import { SmartImage } from './SmartImage';

export function DirectorMessage() {
  return (
    <section
      id="leadership"
      className="py-16 sm:py-24 bg-[#F2EEE6]/55 border-b border-[#E5DFD3]"
    >
      <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E5DFD3] bg-white overflow-hidden shadow-[0_10px_30px_rgba(27,67,50,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Director Portrait */}
            <div className="md:col-span-5 relative min-h-[300px] md:min-h-[380px] bg-[#1B4332]">
              <SmartImage
                src={IMAGE_PATHS.director.primary}
                alt={`${DIRECTOR_MESSAGE.name} — ${DIRECTOR_MESSAGE.role}`}
                variant="portrait"
                initials={DIRECTOR_MESSAGE.initials}
                fallbackTitle={DIRECTOR_MESSAGE.name}
                fallbackSubtitle={DIRECTOR_MESSAGE.role}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>

            {/* Editorial Message */}
            <div className="md:col-span-7 flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-xs font-semibold tracking-wider text-[#B45309]">
                Message from Leadership
              </p>
              <blockquote className="mt-5 font-serif italic text-[20px] sm:text-[23px] leading-[1.5] text-[#1B4332]">
                “{DIRECTOR_MESSAGE.quote}”
              </blockquote>
              <div className="mt-7 border-t border-[#E5DFD3] pt-5">
                <p className="font-serif text-lg font-semibold text-[#1C1917]">
                  {DIRECTOR_MESSAGE.name}
                </p>
                <p className="mt-0.5 text-sm text-[#57534E]">
                  {DIRECTOR_MESSAGE.role} · Good Shepherd Nursery &amp; Primary School
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
