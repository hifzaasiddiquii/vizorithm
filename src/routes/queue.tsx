import { createFileRoute } from "@tanstack/react-router";
import { ArrowRightLeft } from "lucide-react";
import QueueWorkspace from "@/components/QueueWorkspace";
import { PageHeader } from "@/components/ui-kit";

export const Route = createFileRoute("/queue")({
  head: () => ({ meta: [{ title: "Queue Visualizer — Vizorithm" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Visualize"
        title="Queue"
        desc="Enqueue at the rear, dequeue from the front — first-in-first-out."
        icon={<ArrowRightLeft className="h-3 w-3" />}
      />
      <QueueWorkspace />
    </div>
  ),
});
