interface EditorialSectionHeaderProps {
  indexLabel: string;
  title: string;
  description?: string;
}

export function EditorialSectionHeader({
  indexLabel,
  title,
  description,
}: EditorialSectionHeaderProps) {
  return (
    <div className="mb-10 space-y-3">
      <div className="flex items-center gap-4">
        <span className="shrink-0 font-mono text-xs tracking-wider text-primary uppercase">
          {indexLabel}
        </span>
        <div aria-hidden="true" className="h-px flex-1 bg-border" />
      </div>

      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-md text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}
