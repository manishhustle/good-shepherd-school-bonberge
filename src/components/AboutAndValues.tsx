import { getLocalizedValue } from '../data/schoolData';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';

const PENDING_STATEMENT = 'Official Statement Coming Soon — Editable in Staff CMS';

export function AboutAndValues() {
  const { language } = useLanguage();
  const { cms } = useCms();

  const missionText = getLocalizedValue(cms.siteContent.mission, language);
  const visionText = getLocalizedValue(cms.siteContent.vision, language);
  const valuesText = getLocalizedValue(cms.siteContent.coreValues, language);

  const items = [
    { label: 'Mission', text: missionText },
    { label: 'Vision', text: visionText },
    { label: 'Core Values', text: valuesText },
  ];

  return (
    <section id="mission-vision" className="border-b border-[#d4e4e3] bg-[#ecf5f5] px-5 py-14 md:px-8 md:py-16">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="font-display text-2xl font-bold text-[#006d77] md:text-[1.85rem]">
          Mission, Vision &amp; Core Values
        </h2>

        <div className="mt-7 grid grid-cols-1 divide-y divide-[#d4e4e3] border-t border-[#d4e4e3] md:grid-cols-3 md:divide-x md:divide-y-0">
          {items.map((item, idx) => (
            <article
              key={item.label}
              className={`py-7 md:py-8 ${idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'}`}
            >
              <h3 className="font-display text-lg font-bold text-[#006d77]">{item.label}</h3>
              <p
                className={`mt-2.5 whitespace-pre-line text-[0.95rem] leading-[1.7] ${
                  item.text ? 'text-[#334155]' : 'italic text-[#64748b]'
                }`}
              >
                {item.text || PENDING_STATEMENT}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
