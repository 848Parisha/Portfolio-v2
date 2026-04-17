type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-faint">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-medium tracking-tight text-text sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-[1.85] text-muted sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}