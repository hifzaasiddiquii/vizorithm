import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  desc,
  icon,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="mb-8">
      {eyebrow && (
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
          {icon}
          {eyebrow}
        </div>
      )}
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      {desc && <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">{desc}</p>}
    </div>
  );
}

export function GlassCard({
  children,
  className,
  as: As = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: any;
  [key: string]: any;
}) {
  return (
    <As
      {...rest}
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-sm ring-1 ring-black/5",
        className,
      )}
    >
      {children}
    </As>
  );
}

export function GradientButton({
  children,
  className,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...rest}
      className={cn(
        "glow-primary group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary to-indigo-500 px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
}
