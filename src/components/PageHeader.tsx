interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
}

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <section className="bg-[#F2EEE6]/60 border-b border-[#E5DFD3] py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-wider text-[#B45309]">{kicker}</p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#1B4332] max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7] text-[#57534E]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
