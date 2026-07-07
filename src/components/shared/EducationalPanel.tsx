
interface EducationalPanelProps {
  title?: string;
  children: React.ReactNode;
}

export default function EducationalPanel({
  title = 'How It Works',
  children,
}: EducationalPanelProps) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 h-full">
      <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-4">
        {title}
      </h3>
      <div className="text-foreground/80 text-sm leading-relaxed space-y-2">{children}</div>
    </div>
  );
}
