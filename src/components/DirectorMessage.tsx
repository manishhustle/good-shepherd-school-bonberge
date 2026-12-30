import { Church } from 'lucide-react';
import { FOUNDING_LEADERSHIP, IMAGE_PATHS, SCHOOL_INFO } from '../data/schoolData';
import { SmartImage } from './SmartImage';
import { SchoolCrest } from './SchoolCrest';
import { useCms } from '../context/CmsContext';
import { isSafeUrl } from '../utils/security';

export function FoundersSection() {
  const { cms } = useCms();

  const foundersPhotoUrl =
    cms.siteContent.foundersPhotoUrl && isSafeUrl(cms.siteContent.foundersPhotoUrl)
      ? cms.siteContent.foundersPhotoUrl
      : '';

  return (
    <section id="founding-story" className="border-b border-[#d4e4e3] bg-white px-5 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1160px]">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            {foundersPhotoUrl ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#d4e4e3] bg-[#006d77]">
                <SmartImage
                  src={foundersPhotoUrl}
                  alt={FOUNDING_LEADERSHIP.names}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-top"
                  fallbackTitle={FOUNDING_LEADERSHIP.body}
                  fallbackSubtitle={FOUNDING_LEADERSHIP.names}
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-[#d4e4e3] bg-[#ecf5f5] p-6 text-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#d4e4e3] bg-white text-[#11a99d]">
                    <Church className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <SchoolCrest className="h-12 w-10" />
                </div>
                <p className="mt-4 font-display text-base font-bold text-[#006d77]">
                  {FOUNDING_LEADERSHIP.body}
                </p>
                <p className="mt-1 text-xs text-[#64748b] tabular-nums">
                  Est. 2001/2002 · Pioneer P6 Cohort: 2006
                </p>
              </div>
            )}
          </div>

          <div className="md:col-span-8">
            <h2 className="font-display text-2xl font-bold text-[#006d77] md:text-[1.85rem]">
              Founding Story (2001/2002–2006)
            </h2>
            <p className="mt-4 max-w-[66ch] text-[1rem] leading-[1.75] text-[#334155]">
              {SCHOOL_INFO.name} opened in 2001/2002 under the foundation body of{' '}
              <strong className="font-semibold text-[#006d77]">{FOUNDING_LEADERSHIP.body}</strong>,
              led by{' '}
              <strong className="font-semibold text-[#006d77]">{FOUNDING_LEADERSHIP.names}</strong>,
              following the 1994 Genocide against the Tutsi in Rwanda.
            </p>
            <p className="mt-3.5 max-w-[66ch] text-[1rem] leading-[1.75] text-[#334155]">
              It began as a free charity school in partnership with volunteers so school-going-age
              children—including orphans of the genocide and children from underprivileged
              families—could study at zero cost. In 2006, the school’s pioneer Primary 6 candidates
              sat for Rwanda’s national examinations.
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-5 border-t border-[#d4e4e3] pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium text-[#64748b]">Foundation Body</dt>
                <dd className="mt-1 text-sm font-semibold text-[#006d77]">
                  {FOUNDING_LEADERSHIP.body}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#64748b]">Founders</dt>
                <dd className="mt-1 text-sm font-semibold text-[#006d77]">
                  {FOUNDING_LEADERSHIP.names}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HeadteacherCard() {
  const { cms } = useCms();

  const headteacherPhotoUrl =
    cms.siteContent.headteacherPhotoUrl && isSafeUrl(cms.siteContent.headteacherPhotoUrl)
      ? cms.siteContent.headteacherPhotoUrl
      : IMAGE_PATHS.leadershipPodium.primary;

  const headteacherDisplayName = cms.siteContent.headteacherName.trim() || 'Current Headteacher';

  return (
    <section id="leadership" className="bg-white px-5 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="font-display text-2xl font-bold text-[#006d77] md:text-[1.85rem]">
          School Leadership
        </h2>

        <div className="mt-7 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#d4e4e3] bg-[#006d77]">
              <SmartImage
                src={headteacherPhotoUrl}
                alt={`Current Headteacher, ${SCHOOL_INFO.shortName}`}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
                fallbackTitle={headteacherDisplayName}
                fallbackSubtitle={`Current Headteacher, ${SCHOOL_INFO.shortName}`}
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <h3 className="font-display text-2xl font-bold text-[#006d77]">
              {headteacherDisplayName}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#11a99d]">
              Current Headteacher, {SCHOOL_INFO.shortName}
            </p>
            <p className="mt-3.5 max-w-[60ch] text-[0.98rem] leading-[1.7] text-[#334155]">
              Oversees daily school administration, instructional coordination, learner welfare, and
              parent communication at {SCHOOL_INFO.shortName}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DirectorMessage() {
  return (
    <>
      <FoundersSection />
      <HeadteacherCard />
    </>
  );
}
