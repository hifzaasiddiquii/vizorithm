import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Sparkles,
  BookOpen,
  Code2,
  Brain,
  LayoutDashboard,
  Home,
  Boxes,
  Layers,
  ArrowRightLeft,
  BarChart3,
  GitBranch,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PRIMARY_NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/recommend", label: "Recommend", icon: Sparkles },
  { to: "/explain", label: "Explain", icon: BookOpen },
  { to: "/pseudocode", label: "Pseudocode", icon: Code2 },
  { to: "/quiz", label: "Quiz", icon: Brain },
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
] as const;

const VISUALIZERS = [
  { to: "/array", label: "Array", icon: Boxes },
  { to: "/stack", label: "Stack", icon: Layers },
  { to: "/queue", label: "Queue", icon: ArrowRightLeft },
  { to: "/sorting", label: "Sorting", icon: BarChart3 },
  { to: "/tree", label: "BST", icon: GitBranch },
] as const;

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <div className="glow-primary flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-indigo-500 text-primary-foreground">
        <Sparkles className="h-5 w-5" />
      </div>
      <div className="leading-tight">
        <div className="text-sm font-bold tracking-tight text-foreground">Vizorithm</div>
        <div className="text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
          Learn · Visualize
        </div>
      </div>
    </Link>
  );
}

function NavLink({
  to,
  label,
  Icon,
  active,
  onClick,
}: {
  to: string;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "group flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
        active
          ? "bg-accent text-accent-foreground shadow-sm"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      <Icon
        className={cn(
          "h-4 w-4 shrink-0 transition",
          active ? "text-primary" : "group-hover:text-primary",
        )}
      />
      <span>{label}</span>
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <div className="relative min-h-screen text-foreground">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-4 lg:px-8">
          <Brand />
          <nav className="hidden items-center gap-1 md:flex">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                label={item.label}
                Icon={item.icon}
                active={isActive(item.to)}
              />
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="border-t border-border bg-background/95 backdrop-blur md:hidden">
            <div className="mx-auto max-w-[1400px] space-y-1 px-4 py-3">
              {[...PRIMARY_NAV, ...VISUALIZERS].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  label={item.label}
                  Icon={item.icon}
                  active={isActive(item.to)}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
            </div>
          </div>
        )}
      </header>

      <div className="mx-auto flex max-w-[1400px] gap-6 px-4 py-6 lg:px-8">
        {/* Sidebar for visualizers */}
        <aside className="sticky top-24 hidden h-[calc(100vh-7rem)] w-56 shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card/80 backdrop-blur md:flex">
          <div className="border-b border-border px-4 py-3">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Visualizers
            </div>
          </div>
          <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
            {VISUALIZERS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                label={item.label}
                Icon={item.icon}
                active={isActive(item.to)}
              />
            ))}
          </nav>
          <div className="border-t border-border p-3 text-[11px] text-muted-foreground">
            Interactive data structures
          </div>
        </aside>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
