import { useRouter } from '../context/RouterContext';

interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

export function PageHeader({ kicker, title, subtitle, breadcrumb }: PageHeaderProps) {
  const { navigate } = useRouter();
  const crumbLabel = breadcrumb || kicker.split('·')[0].trim();

  return (
    <section className="border-b border-[#d4e4e3] bg-[#ecf5f5] py-9 md:py-12">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#716557]">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-[#006d77] underline hover:no-underline cursor-pointer"
          >
            Home
          </button>
          <span className="mx-2 text-[#a0d6d3]" aria-hidden="true">
            /
          </span>
          <span className="text-[#001524]">{crumbLabel}</span>
        </nav>

        <h1 className="mt-3 max-w-3xl font-sans text-[clamp(1.9rem,3vw,2.65rem)] font-medium leading-[1.16] tracking-[-0.015em] text-[#006d77] text-balance">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2.5 max-w-[65ch] text-[1rem] leading-[1.6] text-[#001524]/85">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
