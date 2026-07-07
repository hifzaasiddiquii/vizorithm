
import { useCallback, useState } from 'react';
import { GitBranch, Search, Trash2, Shuffle } from 'lucide-react';
import ModulePanels from '@/components/shared/ModulePanels';
import {
  buildInsertSteps,
  buildSearchSteps,
  buildTreeFromValues,
  collectEdges,
  computeLayout,
  countNodes,
  generateRandomTreeValues,
  inorderTraversal,
  postorderTraversal,
  preorderTraversal,
  resetNodeCounter,
  type NodeHighlight,
  type TreeNode,
} from '@/lib/bst';

const NODE_STYLES: Record<NodeHighlight, string> = {
  default: 'fill-blue-950 stroke-blue-500 text-blue-200',
  visited: 'fill-yellow-950 stroke-yellow-400 text-yellow-200',
  found: 'fill-green-950 stroke-green-400 text-green-200',
  inserting: 'fill-cyan-950 stroke-cyan-400 text-cyan-200',
  traversal: 'fill-violet-950 stroke-violet-400 text-violet-200',
};

const NODE_RADIUS = 22;
const SVG_WIDTH = 720;
const SVG_HEIGHT = 360;

export default function TreeWorkspace() {
  const [root, setRoot] = useState<TreeNode | null>(() =>
    buildTreeFromValues([50, 30, 70, 20, 40, 60, 80]),
  );
  const [highlights, setHighlights] = useState<Record<string, NodeHighlight>>({});
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<string[]>(['Initialized BST with sample nodes.']);
  const [animating, setAnimating] = useState(false);

  const addHistory = useCallback((entry: string) => {
    setHistory((prev) => [...prev, entry]);
  }, []);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const runSteps = async (
    steps: Array<{ tree: TreeNode | null; highlights: Record<string, NodeHighlight>; message: string }>,
    finalTree?: TreeNode | null,
  ) => {
    setAnimating(true);
    for (const step of steps) {
      setHighlights(step.highlights);
      addHistory(step.message);
      await sleep(650);
    }
    if (finalTree !== undefined) setRoot(finalTree);
    else if (steps.length > 0) setRoot(steps[steps.length - 1].tree);
    setHighlights({});
    setAnimating(false);
  };

  const runTraversal = async (label: string, ids: string[]) => {
    if (!root) {
      addHistory('Tree is empty — no traversal to perform.');
      return;
    }
    if (ids.length === 0) return;

    setAnimating(true);
    addHistory(`Starting ${label} traversal.`);
    for (const id of ids) {
      setHighlights({ [id]: 'traversal' });
      await sleep(550);
    }
    setHighlights({});
    addHistory(`${label} traversal complete.`);
    setAnimating(false);
  };

  const handleInsert = async () => {
    const value = parseInt(inputValue, 10);
    if (Number.isNaN(value)) {
      addHistory('Enter a valid number to insert.');
      return;
    }

    const steps = buildInsertSteps(root, value);
    const finalTree = steps[steps.length - 1]?.tree ?? root;
    await runSteps(steps, finalTree);
    setInputValue('');
  };

  const handleSearch = async () => {
    const value = parseInt(inputValue, 10);
    if (Number.isNaN(value)) {
      addHistory('Enter a valid number to search.');
      return;
    }

    await runSteps(buildSearchSteps(root, value));
    setInputValue('');
  };

  const handleClear = () => {
    if (animating) return;
    resetNodeCounter();
    setRoot(null);
    setHighlights({});
    addHistory('Cleared the entire tree.');
  };

  const handleGenerateRandom = async () => {
    if (animating) return;
    resetNodeCounter();
    const values = generateRandomTreeValues();
    const tree = buildTreeFromValues(values);
    setRoot(tree);
    setHighlights({});
    addHistory(`Generated random tree with values: ${values.join(', ')}.`);
  };

  const positions = computeLayout(root);
  const edges = collectEdges(root, positions);
  const nodeCount = countNodes(root);

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <p className="text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Module · Binary Search Tree
          </p>
          <h1 className="text-3xl font-bold text-foreground mb-2">BST Visualizer</h1>
          <p className="text-muted-foreground">
            Insert, search, and traverse nodes with animated path highlighting.
          </p>
        </header>

        {/* Tree canvas */}
        <div className="bg-card border border-border rounded-2xl p-4 mb-6 overflow-x-auto">
          {!root ? (
            <div className="flex flex-col items-center justify-center h-80 text-muted-foreground">
              <GitBranch size={40} className="mb-3 opacity-40" />
              <p>Tree is empty. Insert a node or generate a random tree.</p>
            </div>
          ) : (
            <svg
              viewBox={`${-SVG_WIDTH / 2} 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              className="w-full h-80"
              role="img"
              aria-label="Binary search tree visualization"
            >
              {edges.map((edge, i) => (
                <line
                  key={`edge-${i}`}
                  x1={edge.from.x}
                  y1={edge.from.y}
                  x2={edge.to.x}
                  y2={edge.to.y}
                  stroke="#334155"
                  strokeWidth={2}
                  className="transition-all duration-300"
                />
              ))}

              {[...positions.entries()].map(([id, pos]) => {
                const node = findNode(root, id);
                if (!node) return null;
                const highlight = highlights[id] ?? 'default';
                return (
                  <g key={id} transform={`translate(${pos.x}, ${pos.y})`}>
                    <circle
                      r={NODE_RADIUS}
                      className={`transition-all duration-300 ${NODE_STYLES[highlight]}`}
                      strokeWidth={2}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="fill-current text-sm font-bold pointer-events-none"
                    >
                      {node.value}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}

          <p className="text-center text-sm text-muted-foreground mt-2">
            Nodes: {nodeCount} · Left subtree &lt; parent &lt; right subtree
          </p>
        </div>

        {/* Controls */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <label htmlFor="tree-value" className="block text-xs text-muted-foreground mb-1">
                Value
              </label>
              <input
                id="tree-value"
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="e.g. 42"
                disabled={animating}
                className="bg-muted border border-border rounded-lg px-3 py-2 w-28 text-foreground focus:outline-none focus:border-cyan-500"
              />
            </div>
            <button
              onClick={handleInsert}
              disabled={animating}
              className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              Insert
            </button>
            <button
              onClick={handleSearch}
              disabled={animating}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Search size={16} /> Search
            </button>
            <button
              onClick={handleClear}
              disabled={animating}
              className="flex items-center gap-2 bg-red-900/60 hover:bg-red-800 disabled:opacity-50 text-red-300 border border-red-800 px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Trash2 size={16} /> Clear Tree
            </button>
            <button
              onClick={handleGenerateRandom}
              disabled={animating}
              className="flex items-center gap-2 bg-muted hover:bg-accent disabled:opacity-50 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Shuffle size={16} /> Generate Random
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
            <span className="text-xs text-muted-foreground uppercase tracking-widest self-center mr-2">
              Traversals
            </span>
            {[
              { label: 'Inorder', fn: () => runTraversal('Inorder', inorderTraversal(root)) },
              { label: 'Preorder', fn: () => runTraversal('Preorder', preorderTraversal(root)) },
              { label: 'Postorder', fn: () => runTraversal('Postorder', postorderTraversal(root)) },
            ].map(({ label, fn }) => (
              <button
                key={label}
                onClick={fn}
                disabled={animating || !root}
                className="px-3 py-1.5 rounded-lg text-sm font-medium bg-muted hover:bg-muted disabled:opacity-50 text-violet-300 border border-border transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ModulePanels
          history={history}
          complexity={[
            { label: 'Insert', average: 'O(log n)', worst: 'O(n)', space: 'O(1)' },
            { label: 'Search', average: 'O(log n)', worst: 'O(n)', space: 'O(1)' },
            { label: 'Traversal', average: 'O(n)', worst: 'O(n)', space: 'O(h)' },
          ]}
          educational={
            <>
              <p>
                A Binary Search Tree stores values where every left child is smaller and every
                right child is larger than its parent.
              </p>
              <p className="text-muted-foreground">
                Insert and search walk from the root, comparing at each node. Yellow highlights
                show the path taken; green marks a found node; violet animates traversal order.
              </p>
            </>
          }
        />
      </div>
    </div>
  );
}

function findNode(root: TreeNode | null, id: string): TreeNode | null {
  if (!root) return null;
  if (root.id === id) return root;
  return findNode(root.left, id) ?? findNode(root.right, id);
}
