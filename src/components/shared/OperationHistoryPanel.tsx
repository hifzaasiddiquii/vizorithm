
interface OperationHistoryPanelProps {
  history: string[];
  emptyMessage?: string;
}

export default function OperationHistoryPanel({
  history,
  emptyMessage = 'Operations will appear here as you interact with the visualizer.',
}: OperationHistoryPanelProps) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 h-full">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
        Operation History
      </h3>
      {history.length === 0 ? (
        <p className="text-muted-foreground text-sm leading-relaxed">{emptyMessage}</p>
      ) : (
        <ul className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {[...history].reverse().map((entry, i) => (
            <li
              key={`${history.length - i}-${entry.slice(0, 24)}`}
              className="text-sm text-foreground/80 border-l-2 border-blue-600/50 pl-3 py-1 hover:text-foreground transition-colors"
            >
              <span className="text-muted-foreground text-xs mr-2">#{history.length - i}</span>
              {entry}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
