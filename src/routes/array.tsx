import { createFileRoute } from "@tanstack/react-router";
import { Boxes } from "lucide-react";
import ArrayWorkspace from "@/components/ArrayWorkspace";
import { PageHeader } from "@/components/ui-kit";

export const Route = createFileRoute("/array")({
  head: () => ({ meta: [{ title: "Array Visualizer — Vizorithm" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Visualize"
        title="Array"
        desc="Insert, delete and index into a contiguous block of memory."
        icon={<Boxes className="h-3 w-3" />}
      />
      <ArrayWorkspace />
    </div>
  ),
});
