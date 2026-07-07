
import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Shuffle } from 'lucide-react';
import ModulePanels from '@/components/shared/ModulePanels';
import {
  ALGORITHM_INFO,
  generateRandomArray,
  generateSortSteps,
  type BarHighlight,
  type SortAlgorithm,
  type SortFrame,
} from '@/lib/sortingAlgorithms';

const BAR_COLORS: Record<BarHighlight, string> = {
  default: 'bg-primary border-primary',
  compare: 'bg-yellow-400 border-yellow-300',
  swap: 'bg-green-500 border-green-400',
  sorted: 'bg-primary/70 border-blue-300',
};

export default function SortingWorkspace() {
  const initial = useRef(generateRandomArray());
  const [initialArray, setInitialArray] = useState<number[]>(initial.current);
  const [array, setArray] = useState<number[]>(() => [...initial.current]);
  const [highlights, setHighlights] = useState<Record<number, BarHighlight>>({});
  const [algorithm, setAlgorithm] = useState<SortAlgorithm>('bubble');
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [speed, setSpeed] = useState(350);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [history, setHistory] = useState<string[]>(['Generated a random array for sorting.']);

  const stepsRef = useRef<SortFrame[]>([]);
  const stepIndexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playingRef = useRef(false);

  const addHistory = useCallback((entry: string) => {
    setHistory((prev) => [...prev, entry]);
  }, []);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const applyFrame = (frame: SortFrame) => {
    setArray(frame.array);
    setHighlights(frame.highlights);
    setComparisons(frame.comparisons);
    setSwaps(frame.swaps);
    setCurrentStep(frame.step);
    addHistory(frame.message);
  };

  const finishPlayback = () => {
    clearTimer();
    playingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
  };

  const runNextStep = useCallback(() => {
    if (stepIndexRef.current >= stepsRef.current.length) {
      finishPlayback();
      return;
    }

    const frame = stepsRef.current[stepIndexRef.current];
    applyFrame(frame);
    stepIndexRef.current += 1;

    timerRef.current = setTimeout(runNextStep, speed);
  }, [speed]);

  useEffect(() => () => clearTimer(), []);

  useEffect(() => {
    if (playingRef.current && !isPaused) {
      clearTimer();
      timerRef.current = setTimeout(runNextStep, speed);
    }
  }, [speed, isPaused, runNextStep]);

  const generateNewArray = () => {
    clearTimer();
    playingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    stepsRef.current = [];
    stepIndexRef.current = 0;

    const next = generateRandomArray();
    setInitialArray(next);
    setArray([...next]);
    setHighlights({});
    setComparisons(0);
    setSwaps(0);
    setCurrentStep(0);
    addHistory(`Generated a new random array with ${next.length} elements.`);
  };

  const play = () => {
    if (playingRef.current && isPaused) {
      setIsPaused(false);
      playingRef.current = true;
      timerRef.current = setTimeout(runNextStep, speed);
      addHistory(`Resumed ${ALGORITHM_INFO[algorithm].label}.`);
      return;
    }

    if (playingRef.current) return;

    stepsRef.current = generateSortSteps(algorithm, initialArray);
    stepIndexRef.current = 0;
    playingRef.current = true;
    setIsPlaying(true);
    setIsPaused(false);
    addHistory(`Started ${ALGORITHM_INFO[algorithm].label} on ${initialArray.length} elements.`);
    timerRef.current = setTimeout(runNextStep, speed);
  };

  const pause = () => {
    if (!playingRef.current) return;
    clearTimer();
    setIsPaused(true);
    addHistory(`Paused at step ${currentStep}.`);
  };

  const reset = () => {
    clearTimer();
    playingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    stepsRef.current = [];
    stepIndexRef.current = 0;
    setArray([...initialArray]);
    setHighlights({});
    setComparisons(0);
    setSwaps(0);
    setCurrentStep(0);
    addHistory('Reset array to its original unsorted state.');
  };

  const maxValue = Math.max(...array, 1);
  const algoInfo = ALGORITHM_INFO[algorithm];

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
            Module · Sorting
          </p>
          <h1 className="text-3xl font-bold text-foreground mb-2">Sorting Algorithm Visualizer</h1>
          <p className="text-muted-foreground">
            Watch comparisons, swaps, and sorted regions unfold in real time.
          </p>
        </header>

        {/* Bar chart */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-6">
          {array.length === 0 ? (
            <p className="text-center text-muted-foreground py-24">Generate an array to begin sorting.</p>
          ) : (
            <div className="flex items-end justify-center gap-1.5 h-64 px-2">
              {array.map((value, index) => (
                <div
                  key={`${index}-${value}`}
                  className="flex flex-col items-center justify-end flex-1 max-w-14 min-w-6 h-full"
                >
                  <span className="text-[10px] text-muted-foreground mb-1 font-mono">{value}</span>
                  <div
                    className={`w-full rounded-t-lg border-2 transition-all duration-300 ${BAR_COLORS[highlights[index] ?? 'default']}`}
                    style={{ height: `${Math.max((value / maxValue) * 100, 8)}%` }}
                    aria-label={`Value ${value} at index ${index}`}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-4 mt-6 text-xs">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-yellow-400" /> Comparing
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-green-500" /> Swapped
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-primary/70" /> Sorted
            </span>
          </div>
        </div>

        {/* Live stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Comparisons', value: comparisons },
            { label: 'Swaps', value: swaps },
            { label: 'Current Step', value: currentStep },
            { label: 'Algorithm', value: algoInfo.label },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-xl px-4 py-3"
            >
              <p className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              <p className="text-lg font-bold text-foreground mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Controls */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <label htmlFor="algorithm" className="block text-xs text-muted-foreground mb-1">
                Algorithm
              </label>
              <select
                id="algorithm"
                value={algorithm}
                disabled={isPlaying && !isPaused}
                onChange={(e) => {
                  clearTimer();
                  playingRef.current = false;
                  setIsPlaying(false);
                  setIsPaused(false);
                  stepsRef.current = [];
                  stepIndexRef.current = 0;
                  setArray([...initialArray]);
                  setHighlights({});
                  setComparisons(0);
                  setSwaps(0);
                  setCurrentStep(0);
                  const next = e.target.value as SortAlgorithm;
                  setAlgorithm(next);
                  addHistory(`Switched algorithm to ${ALGORITHM_INFO[next].label}.`);
                }}
                className="bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-violet-500 min-w-40"
              >
                <option value="bubble">Bubble Sort</option>
                <option value="selection">Selection Sort</option>
                <option value="insertion">Insertion Sort</option>
              </select>
            </div>

            <div className="min-w-48">
              <label htmlFor="speed" className="block text-xs text-muted-foreground mb-1">
                Speed ({speed}ms per step)
              </label>
              <input
                id="speed"
                type="range"
                min={80}
                max={800}
                step={20}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full accent-violet-500"
              />
            </div>

            <button
              onClick={generateNewArray}
              disabled={isPlaying && !isPaused}
              className="flex items-center gap-2 bg-muted hover:bg-accent disabled:opacity-50 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Shuffle size={16} /> Generate New Array
            </button>
            <button
              onClick={play}
              disabled={isPlaying && !isPaused}
              className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Play size={16} /> Play
            </button>
            <button
              onClick={pause}
              disabled={!isPlaying || isPaused}
              className="flex items-center gap-2 bg-muted hover:bg-accent disabled:opacity-50 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Pause size={16} /> Pause
            </button>
            <button
              onClick={reset}
              disabled={isPlaying && !isPaused}
              className="flex items-center gap-2 bg-muted hover:bg-muted disabled:opacity-50 text-foreground border border-border px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        <ModulePanels
          history={history}
          complexity={[
            {
              label: algoInfo.label,
              best: algoInfo.complexity.best,
              average: algoInfo.complexity.average,
              worst: algoInfo.complexity.worst,
              space: algoInfo.complexity.space,
            },
          ]}
          educational={
            <>
              <p>{algoInfo.explanation}</p>
              <p className="text-muted-foreground">
                Yellow bars indicate elements being compared. Green bars show a swap in progress.
                Blue bars mark elements already in their final sorted position.
              </p>
            </>
          }
        />
      </div>
    </div>
  );
}
