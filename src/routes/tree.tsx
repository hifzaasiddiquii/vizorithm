import { createFileRoute } from "@tanstack/react-router";
import { GitBranch } from "lucide-react";
import TreeWorkspace from "@/components/TreeWorkspace";
import { PageHeader } from "@/components/ui-kit";

export const Route = createFileRoute("/tree")({
  head: () => ({ meta: [{ title: "BST Visualizer — Vizorithm" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Visualize"
        title="Binary Search Tree"
        desc="Insert, search and traverse a live BST — see rotations and paths as they happen."
        icon={<GitBranch className="h-3 w-3" />}
      />
      <TreeWorkspace />
    </div>
  ),
});
