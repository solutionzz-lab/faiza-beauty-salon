type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
};

const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) => {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-2xl ${alignment} mb-12`}>
      <p
        className={`text-xs uppercase tracking-[0.28em] font-medium mb-3 ${
          light ? "text-champagne" : "text-champagne"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight ${
          light ? "text-ivory" : "text-chocolate"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? "text-ivory/80" : "text-chocolate-light"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
