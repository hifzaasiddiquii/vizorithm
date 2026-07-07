export interface TreeNode {
  id: string;
  value: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

export type NodeHighlight = 'default' | 'visited' | 'found' | 'inserting' | 'traversal';

let nodeCounter = 0;

export function resetNodeCounter() {
  nodeCounter = 0;
}

export function createNode(value: number): TreeNode {
  nodeCounter += 1;
  return { id: `node-${nodeCounter}`, value, left: null, right: null };
}

export function cloneTree(node: TreeNode | null): TreeNode | null {
  if (!node) return null;
  return {
    ...node,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

export function insertNode(root: TreeNode | null, value: number): TreeNode {
  if (!root) return createNode(value);

  const next = cloneTree(root)!;
  let current = next;

  while (true) {
    if (value === current.value) return next;
    if (value < current.value) {
      if (!current.left) {
        current.left = createNode(value);
        return next;
      }
      current = current.left;
    } else {
      if (!current.right) {
        current.right = createNode(value);
        return next;
      }
      current = current.right;
    }
  }
}

export function searchPath(root: TreeNode | null, value: number): string[] {
  const path: string[] = [];
  let current = root;

  while (current) {
    path.push(current.id);
    if (value === current.value) return path;
    if (value < current.value) {
      current = current.left;
    } else {
      current = current.right;
    }
  }

  return path;
}

export function treeContains(root: TreeNode | null, value: number): boolean {
  let current = root;
  while (current) {
    if (value === current.value) return true;
    current = value < current.value ? current.left : current.right;
  }
  return false;
}

export interface InsertStep {
  tree: TreeNode | null;
  highlights: Record<string, NodeHighlight>;
  message: string;
}

export function buildInsertSteps(root: TreeNode | null, value: number): InsertStep[] {
  const steps: InsertStep[] = [];

  if (!root) {
    const tree = createNode(value);
    steps.push({
      tree,
      highlights: { [tree.id]: 'inserting' },
      message: `Inserted ${value} as the root of the tree.`,
    });
    return steps;
  }

  let working = cloneTree(root)!;
  steps.push({
    tree: working,
    highlights: {},
    message: `Inserting ${value} into the BST.`,
  });

  let current = working;

  while (true) {
    if (value === current.value) {
      steps.push({
        tree: working,
        highlights: { [current.id]: 'found' },
        message: `${value} already exists in the tree.`,
      });
      return steps;
    }

    if (value < current.value) {
      steps.push({
        tree: working,
        highlights: { [current.id]: 'visited' },
        message: `${value} is smaller than ${current.value}, so it moves left.`,
      });

      if (!current.left) {
        current.left = createNode(value);
        steps.push({
          tree: working,
          highlights: { [current.left.id]: 'inserting', [current.id]: 'visited' },
          message: `${value} becomes the left child of ${current.value}.`,
        });
        return steps;
      }

      current = current.left;
    } else {
      steps.push({
        tree: working,
        highlights: { [current.id]: 'visited' },
        message: `${value} is greater than ${current.value}, so it moves right.`,
      });

      if (!current.right) {
        current.right = createNode(value);
        steps.push({
          tree: working,
          highlights: { [current.right.id]: 'inserting', [current.id]: 'visited' },
          message: `${value} becomes the right child of ${current.value}.`,
        });
        return steps;
      }

      current = current.right;
    }
  }
}

export function buildSearchSteps(root: TreeNode | null, value: number): InsertStep[] {
  const steps: InsertStep[] = [];

  if (!root) {
    steps.push({
      tree: null,
      highlights: {},
      message: 'Tree is empty — nothing to search.',
    });
    return steps;
  }

  steps.push({
    tree: root,
    highlights: {},
    message: `Searching for ${value} in the BST.`,
  });

  let current: TreeNode | null = root;

  while (current) {
    steps.push({
      tree: root,
      highlights: { [current.id]: 'visited' },
      message:
        value === current.value
          ? `Found ${value} at a node.`
          : value < current.value
            ? `${value} is smaller than ${current.value}, moving left.`
            : `${value} is greater than ${current.value}, moving right.`,
    });

    if (value === current.value) {
      steps.push({
        tree: root,
        highlights: { [current.id]: 'found' },
        message: `${value} found in the tree.`,
      });
      return steps;
    }

    current = value < current.value ? current.left : current.right;
  }

  steps.push({
    tree: root,
    highlights: {},
    message: `${value} was not found in the tree.`,
  });

  return steps;
}

export function inorderTraversal(root: TreeNode | null): string[] {
  const ids: string[] = [];
  function walk(node: TreeNode | null) {
    if (!node) return;
    walk(node.left);
    ids.push(node.id);
    walk(node.right);
  }
  walk(root);
  return ids;
}

export function preorderTraversal(root: TreeNode | null): string[] {
  const ids: string[] = [];
  function walk(node: TreeNode | null) {
    if (!node) return;
    ids.push(node.id);
    walk(node.left);
    walk(node.right);
  }
  walk(root);
  return ids;
}

export function postorderTraversal(root: TreeNode | null): string[] {
  const ids: string[] = [];
  function walk(node: TreeNode | null) {
    if (!node) return;
    walk(node.left);
    walk(node.right);
    ids.push(node.id);
  }
  walk(root);
  return ids;
}

export interface NodePosition {
  x: number;
  y: number;
}

export function computeLayout(
  root: TreeNode | null,
  horizontalSpacing = 56,
  verticalSpacing = 72,
): Map<string, NodePosition> {
  const positions = new Map<string, NodePosition>();
  let xCounter = 0;

  function inorder(node: TreeNode | null, depth: number) {
    if (!node) return;
    inorder(node.left, depth + 1);
    positions.set(node.id, { x: xCounter * horizontalSpacing, y: depth * verticalSpacing });
    xCounter += 1;
    inorder(node.right, depth + 1);
  }

  inorder(root, 0);

  if (positions.size > 0) {
    const xs = [...positions.values()].map((p) => p.x);
    const centerOffset = (Math.min(...xs) + Math.max(...xs)) / 2;
    positions.forEach((pos, id) => {
      positions.set(id, { x: pos.x - centerOffset, y: pos.y + 48 });
    });
  }

  return positions;
}

export function collectEdges(
  root: TreeNode | null,
  positions: Map<string, NodePosition>,
): Array<{ from: NodePosition; to: NodePosition }> {
  const edges: Array<{ from: NodePosition; to: NodePosition }> = [];

  function walk(node: TreeNode | null) {
    if (!node) return;
    const from = positions.get(node.id);
    if (from) {
      if (node.left) {
        const to = positions.get(node.left.id);
        if (to) edges.push({ from, to });
      }
      if (node.right) {
        const to = positions.get(node.right.id);
        if (to) edges.push({ from, to });
      }
    }
    walk(node.left);
    walk(node.right);
  }

  walk(root);
  return edges;
}

export function countNodes(root: TreeNode | null): number {
  if (!root) return 0;
  return 1 + countNodes(root.left) + countNodes(root.right);
}

export function generateRandomTreeValues(minCount = 5, maxCount = 8): number[] {
  const count = Math.floor(Math.random() * (maxCount - minCount + 1)) + minCount;
  const values = new Set<number>();
  while (values.size < count) {
    values.add(Math.floor(Math.random() * 90) + 10);
  }
  return [...values];
}

export function buildTreeFromValues(values: number[]): TreeNode | null {
  resetNodeCounter();
  return values.reduce<TreeNode | null>((root, value) => insertNode(root, value), null);
}
