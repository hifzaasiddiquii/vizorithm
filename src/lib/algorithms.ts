export type Algo = {
  slug: string;
  name: string;
  category: string;
  time: { best: string; avg: string; worst: string };
  space: string;
  stable?: boolean;
  inPlace?: boolean;
  recursive?: boolean;
  tags: string[];
  blurb: string;
};

export const ALGORITHMS: Algo[] = [
  {
    slug: "bubble-sort",
    name: "Bubble Sort",
    category: "Sorting",
    time: { best: "O(n)", avg: "O(n²)", worst: "O(n²)" },
    space: "O(1)",
    stable: true,
    inPlace: true,
    recursive: false,
    tags: ["sort", "beginner"],
    blurb: "Repeatedly swap adjacent out-of-order elements.",
  },
  {
    slug: "quick-sort",
    name: "Quick Sort",
    category: "Sorting",
    time: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)" },
    space: "O(log n)",
    stable: false,
    inPlace: true,
    recursive: true,
    tags: ["sort", "divide-conquer"],
    blurb: "Partition around a pivot, recurse on both sides.",
  },
  {
    slug: "merge-sort",
    name: "Merge Sort",
    category: "Sorting",
    time: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)" },
    space: "O(n)",
    stable: true,
    inPlace: false,
    recursive: true,
    tags: ["sort", "divide-conquer", "stable"],
    blurb: "Divide, recursively sort, then merge halves.",
  },
  {
    slug: "heap-sort",
    name: "Heap Sort",
    category: "Sorting",
    time: { best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)" },
    space: "O(1)",
    stable: false,
    inPlace: true,
    recursive: false,
    tags: ["sort", "heap"],
    blurb: "Build a max-heap then repeatedly extract the max.",
  },
  {
    slug: "binary-search",
    name: "Binary Search",
    category: "Searching",
    time: { best: "O(1)", avg: "O(log n)", worst: "O(log n)" },
    space: "O(1)",
    tags: ["search"],
    blurb: "Halve the search space on a sorted array each step.",
  },
  {
    slug: "bfs",
    name: "Breadth-First Search",
    category: "Graph",
    time: { best: "O(V+E)", avg: "O(V+E)", worst: "O(V+E)" },
    space: "O(V)",
    tags: ["graph", "queue"],
    blurb: "Explore neighbours level by level using a queue.",
  },
  {
    slug: "dfs",
    name: "Depth-First Search",
    category: "Graph",
    time: { best: "O(V+E)", avg: "O(V+E)", worst: "O(V+E)" },
    space: "O(V)",
    tags: ["graph", "stack", "recursion"],
    blurb: "Explore as deep as possible before backtracking.",
  },
  {
    slug: "dijkstra",
    name: "Dijkstra's Algorithm",
    category: "Graph",
    time: { best: "O(E log V)", avg: "O(E log V)", worst: "O(E log V)" },
    space: "O(V)",
    tags: ["graph", "shortest-path", "heap"],
    blurb: "Shortest path from a source in a non-negative weighted graph.",
  },
  {
    slug: "kadane",
    name: "Kadane's Algorithm",
    category: "Dynamic Programming",
    time: { best: "O(n)", avg: "O(n)", worst: "O(n)" },
    space: "O(1)",
    tags: ["dp", "array"],
    blurb: "Maximum contiguous subarray sum in linear time.",
  },
  {
    slug: "knapsack",
    name: "0/1 Knapsack",
    category: "Dynamic Programming",
    time: { best: "O(nW)", avg: "O(nW)", worst: "O(nW)" },
    space: "O(nW)",
    tags: ["dp"],
    blurb: "Choose items to maximise value under a weight limit.",
  },
];

export const CATEGORIES = [
  "Arrays",
  "Strings",
  "Linked List",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "Greedy",
  "Backtracking",
  "Sliding Window",
  "Binary Search",
  "Recursion",
  "Stack",
  "Queue",
  "Heap",
  "Trie",
  "Segment Tree",
  "Math",
  "Bit Manipulation",
];
