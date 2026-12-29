interface SectionProps {
  id: string;
  title: string;
  Icon: React.ComponentType<{ $className?: string }>;
  description?: string;
  children: React.ReactNode;
}

function Section({ id, title, Icon, description, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-b border-zinc-200 last:border-b-0 dark:border-zinc-800"
    >
      <div className="section-shell py-10 xl:py-14">
        <div className="mb-6 space-y-3 lg:mb-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true">
              <Icon $className="size-9" />
            </span>
            <h2 id={`${id}-title`} className="section-title">
              {title}
            </h2>
          </div>
          {description && <p className="text-body max-w-2xl">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

export default Section;
