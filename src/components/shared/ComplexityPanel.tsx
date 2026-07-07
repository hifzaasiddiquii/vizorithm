
export interface ComplexityEntry {
  label: string;
  best?: string;
  average?: string;
  worst?: string;
  space?: string;
}

interface ComplexityPanelProps {
  title?: string;
  entries: ComplexityEntry[];
}

export default function ComplexityPanel({
  title = 'Time Complexity',
  entries,
}: ComplexityPanelProps) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 h-full">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
        {title}
      </h3>
      <div className="space-y-4">
        {entries.map((entry) => (
          <div key={entry.label}>
            <p className="text-foreground font-semibold text-sm mb-1">{entry.label}</p>
            <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
              {entry.best && (
                <>
                  <dt className="text-muted-foreground">Best</dt>
                  <dd className="text-foreground/80 font-mono">{entry.best}</dd>
                </>
              )}
              {entry.average && (
                <>
                  <dt className="text-muted-foreground">Average</dt>
                  <dd className="text-foreground/80 font-mono">{entry.average}</dd>
                </>
              )}
              {entry.worst && (
                <>
                  <dt className="text-muted-foreground">Worst</dt>
                  <dd className="text-foreground/80 font-mono">{entry.worst}</dd>
                </>
              )}
              {entry.space && (
                <>
                  <dt className="text-muted-foreground">Space</dt>
                  <dd className="text-foreground/80 font-mono">{entry.space}</dd>
                </>
              )}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
