type PageHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
};

const PageHeader = ({ eyebrow, title, subtitle }: PageHeaderProps) => {
  return (
    <section className="bg-chocolate text-ivory py-16 md:py-24 border-b border-champagne/25">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-champagne font-medium mb-3">
          {eyebrow}
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export default PageHeader;
