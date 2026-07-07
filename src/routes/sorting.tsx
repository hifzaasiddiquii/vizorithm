import { createFileRoute } from "@tanstack/react-router";
import { BarChart3 } from "lucide-react";
import SortingWorkspace from "@/components/SortingWorkspace";
import { PageHeader } from "@/components/ui-kit";

export const Route = createFileRoute("/sorting")({
  head: () => ({ meta: [{ title: "Sorting Visualizer — Vizorithm" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Visualize"
        title="Sorting"
        desc="Watch bubble, quick, merge, insertion and selection sort run step-by-step."
        icon={<BarChart3 className="h-3 w-3" />}
      />
      <SortingWorkspace />
    </div>
  ),
});
