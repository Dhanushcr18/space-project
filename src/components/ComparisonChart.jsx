export default function ComparisonChart({
  title,
  badge,
  badgeTone = 'text-primary',
  labelA,
  valueA,
  percentA,
  labelB,
  valueB,
  percentB,
  subtitleA,
  subtitleB,
}) {
  return (
    <article className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between gap-gutter-sm">
        <h3 className="font-headline text-headline-sm text-on-surface">{title}</h3>
        <span className={`font-mono text-mono-sm ${badgeTone} tabular-nums shrink-0`}>
          {badge}
        </span>
      </div>
      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between font-mono text-mono-sm gap-gutter-sm">
          <span className="text-primary">
            {labelA}
            {subtitleA && (
              <span className="text-on-surface-variant font-body ml-1.5 text-[11px]">
                ({subtitleA})
              </span>
            )}
          </span>
          <span className="text-on-surface tabular-nums shrink-0">{valueA}</span>
        </div>
        <div className="w-full h-3 rounded-full bg-surface-container-lowest overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300 ease-surface-enter"
            style={{ width: `${percentA}%` }}
          />
        </div>

        <div className="flex items-center justify-between font-mono text-mono-sm pt-gutter-xs gap-gutter-sm">
          <span className="text-secondary">
            {labelB}
            {subtitleB && (
              <span className="text-on-surface-variant font-body ml-1.5 text-[11px]">
                ({subtitleB})
              </span>
            )}
          </span>
          <span className="text-on-surface tabular-nums shrink-0">{valueB}</span>
        </div>
        <div className="w-full h-3 rounded-full bg-surface-container-lowest overflow-hidden">
          <div
            className="h-full rounded-full bg-secondary transition-all duration-300 ease-surface-enter"
            style={{ width: `${percentB}%` }}
          />
        </div>
      </div>
    </article>
  );
}
