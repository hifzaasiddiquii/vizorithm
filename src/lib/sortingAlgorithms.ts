export type BarHighlight = 'default' | 'compare' | 'swap' | 'sorted';

export type SortAlgorithm = 'bubble' | 'selection' | 'insertion';

export interface SortFrame {
  array: number[];
  highlights: Record<number, BarHighlight>;
  comparisons: number;
  swaps: number;
  step: number;
  message: string;
}

function makeFrame(
  array: number[],
  highlights: Record<number, BarHighlight>,
  comparisons: number,
  swaps: number,
  step: number,
  message: string,
): SortFrame {
  return {
    array: [...array],
    highlights: { ...highlights },
    comparisons,
    swaps,
    step,
    message,
  };
}

export function generateRandomArray(minSize = 5, maxSize = 20): number[] {
  const size = Math.floor(Math.random() * (maxSize - minSize + 1)) + minSize;
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

export function generateBubbleSortSteps(input: number[]): SortFrame[] {
  const arr = [...input];
  const steps: SortFrame[] = [];
  let comparisons = 0;
  let swaps = 0;
  let step = 0;

  steps.push(makeFrame(arr, {}, comparisons, swaps, step++, 'Starting Bubble Sort.'));

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      comparisons++;
      steps.push(
        makeFrame(
          arr,
          { [j]: 'compare', [j + 1]: 'compare' },
          comparisons,
          swaps,
          step++,
          `Comparing adjacent elements ${arr[j]} and ${arr[j + 1]}.`,
        ),
      );

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        steps.push(
          makeFrame(
            arr,
            { [j]: 'swap', [j + 1]: 'swap' },
            comparisons,
            swaps,
            step++,
            `Swapped ${arr[j]} and ${arr[j + 1]} — larger value bubbles right.`,
          ),
        );
      }
    }

    const sortedHighlights: Record<number, BarHighlight> = {
      [arr.length - 1 - i]: 'sorted',
    };
    steps.push(
      makeFrame(
        arr,
        sortedHighlights,
        comparisons,
        swaps,
        step++,
        `Element at index ${arr.length - 1 - i} is now in its final position.`,
      ),
    );
  }

  const allSorted = Object.fromEntries(
    arr.map((_, index) => [index, 'sorted' as BarHighlight]),
  );
  steps.push(
    makeFrame(arr, allSorted, comparisons, swaps, step, 'Bubble Sort complete — array is sorted.'),
  );

  return steps;
}

export function generateSelectionSortSteps(input: number[]): SortFrame[] {
  const arr = [...input];
  const steps: SortFrame[] = [];
  let comparisons = 0;
  let swaps = 0;
  let step = 0;

  steps.push(makeFrame(arr, {}, comparisons, swaps, step++, 'Starting Selection Sort.'));

  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;
    steps.push(
      makeFrame(
        arr,
        { [i]: 'compare' },
        comparisons,
        swaps,
        step++,
        `Searching for the minimum element starting at index ${i}.`,
      ),
    );

    for (let j = i + 1; j < arr.length; j++) {
      comparisons++;
      steps.push(
        makeFrame(
          arr,
          { [minIndex]: 'compare', [j]: 'compare' },
          comparisons,
          swaps,
          step++,
          `Comparing current minimum ${arr[minIndex]} with ${arr[j]}.`,
        ),
      );

      if (arr[j] < arr[minIndex]) {
        minIndex = j;
        steps.push(
          makeFrame(
            arr,
            { [minIndex]: 'compare' },
            comparisons,
            swaps,
            step++,
            `New minimum found: ${arr[minIndex]} at index ${minIndex}.`,
          ),
        );
      }
    }

    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      swaps++;
      steps.push(
        makeFrame(
          arr,
          { [i]: 'swap', [minIndex]: 'swap' },
          comparisons,
          swaps,
          step++,
          `Swapped ${arr[minIndex]} into position ${i}.`,
        ),
      );
    }

    const sortedThrough: Record<number, BarHighlight> = {};
    for (let k = 0; k <= i; k++) sortedThrough[k] = 'sorted';
    steps.push(
      makeFrame(
        arr,
        sortedThrough,
        comparisons,
        swaps,
        step++,
        `Sorted portion now spans indices 0 through ${i}.`,
      ),
    );
  }

  const allSorted = Object.fromEntries(
    arr.map((_, index) => [index, 'sorted' as BarHighlight]),
  );
  steps.push(
    makeFrame(
      arr,
      allSorted,
      comparisons,
      swaps,
      step,
      'Selection Sort complete — array is sorted.',
    ),
  );

  return steps;
}

export function generateInsertionSortSteps(input: number[]): SortFrame[] {
  const arr = [...input];
  const steps: SortFrame[] = [];
  let comparisons = 0;
  let swaps = 0;
  let step = 0;

  steps.push(makeFrame(arr, { 0: 'sorted' }, comparisons, swaps, step++, 'Starting Insertion Sort.'));

  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push(
      makeFrame(
        arr,
        { [i]: 'compare' },
        comparisons,
        swaps,
        step++,
        `Inserting ${key} into the sorted portion on the left.`,
      ),
    );

    while (j >= 0) {
      comparisons++;
      steps.push(
        makeFrame(
          arr,
          { [j]: 'compare', [j + 1]: 'compare' },
          comparisons,
          swaps,
          step++,
          `Comparing ${key} with ${arr[j]}.`,
        ),
      );

      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        swaps++;
        steps.push(
          makeFrame(
            arr,
            { [j]: 'swap', [j + 1]: 'swap' },
            comparisons,
            swaps,
            step++,
            `Shifted ${arr[j + 1]} one position to the right.`,
          ),
        );
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    steps.push(
      makeFrame(
        arr,
        { [j + 1]: 'swap' },
        comparisons,
        swaps,
        step++,
        `Placed ${key} at index ${j + 1}.`,
      ),
    );

    const sortedThrough: Record<number, BarHighlight> = {};
    for (let k = 0; k <= i; k++) sortedThrough[k] = 'sorted';
    steps.push(
      makeFrame(
        arr,
        sortedThrough,
        comparisons,
        swaps,
        step++,
        `Sorted portion now spans indices 0 through ${i}.`,
      ),
    );
  }

  const allSorted = Object.fromEntries(
    arr.map((_, index) => [index, 'sorted' as BarHighlight]),
  );
  steps.push(
    makeFrame(
      arr,
      allSorted,
      comparisons,
      swaps,
      step,
      'Insertion Sort complete — array is sorted.',
    ),
  );

  return steps;
}

export function generateSortSteps(
  algorithm: SortAlgorithm,
  input: number[],
): SortFrame[] {
  switch (algorithm) {
    case 'bubble':
      return generateBubbleSortSteps(input);
    case 'selection':
      return generateSelectionSortSteps(input);
    case 'insertion':
      return generateInsertionSortSteps(input);
  }
}

export const ALGORITHM_INFO: Record<
  SortAlgorithm,
  { label: string; explanation: string; complexity: { best: string; average: string; worst: string; space: string } }
> = {
  bubble: {
    label: 'Bubble Sort',
    explanation:
      'Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. Larger values gradually "bubble" toward the end of the array.',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  },
  selection: {
    label: 'Selection Sort',
    explanation:
      'Selection Sort finds the minimum element in the unsorted portion and swaps it into the next correct position, building a sorted prefix one element at a time.',
    complexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  },
  insertion: {
    label: 'Insertion Sort',
    explanation:
      'Insertion Sort builds a sorted portion by taking each element and shifting larger neighbors to the right until the correct insertion point is found.',
    complexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)', space: 'O(1)' },
  },
};
