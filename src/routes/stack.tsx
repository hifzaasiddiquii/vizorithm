import { createFileRoute } from "@tanstack/react-router";
import { Layers } from "lucide-react";
import StackWorkspace from "@/components/StackWorkspace";
import { PageHeader } from "@/components/ui-kit";

export const Route = createFileRoute("/stack")({
  head: () => ({ meta: [{ title: "Stack Visualizer — Vizorithm" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Visualize"
        title="Stack"
        desc="Push and pop values — visualize last-in-first-out in action."
        icon={<Layers className="h-3 w-3" />}
      />
      <StackWorkspace />
    </div>
  ),
});
