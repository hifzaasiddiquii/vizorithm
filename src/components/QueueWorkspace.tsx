
import { useState, useCallback } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import ModulePanels from '@/components/shared/ModulePanels';

const MAX_SIZE = 6;

export default function QueueWorkspace() {
  const [queue, setQueue] = useState<number[]>([10, 20, 30]);
  const [value, setValue] = useState('');
  const [message, setMessage] = useState('Queue initialized. Front is left, rear is right (FIFO).');
  const [history, setHistory] = useState<string[]>(['Queue initialized. Front is left, rear is right (FIFO).']);
  const [highlightFront, setHighlightFront] = useState(false);
  const [highlightRear, setHighlightRear] = useState(false);

  const log = useCallback((entry: string) => {
    setMessage(entry);
    setHistory((prev) => [...prev, entry]);
  }, []);

  const enqueue = () => {
    const val = parseInt(value, 10);
    if (Number.isNaN(val)) {
      log('Enter a valid number to enqueue.');
      return;
    }
    if (queue.length >= MAX_SIZE) {
      log('Queue full — cannot enqueue.');
      return;
    }
    setQueue((prev) => [...prev, val]);
    setHighlightRear(true);
    setTimeout(() => setHighlightRear(false), 600);
    log(`Enqueued ${val} at the rear.`);
    setValue('');
  };

  const dequeue = () => {
    if (queue.length === 0) {
      log('Queue empty — nothing to dequeue.');
      return;
    }
    const front = queue[0];
    setHighlightFront(true);
    setTimeout(() => {
      setQueue((prev) => prev.slice(1));
      setHighlightFront(false);
      log(`Dequeued ${front} from the front.`);
    }, 400);
  };

  const emptySlots = MAX_SIZE - queue.length;

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <p className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-2">Module · Queues</p>
          <h1 className="text-3xl font-bold text-foreground mb-2">FIFO Queue Visualizer</h1>
          <p className="text-muted-foreground">First-In, First-Out — elements enter at the rear and exit from the front.</p>
        </header>

        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-emerald-400 uppercase tracking-widest font-semibold flex items-center gap-1">
              <ArrowRight size={12} /> FRONT
            </span>
            <span className="text-xs text-emerald-400 uppercase tracking-widest font-semibold flex items-center gap-1">
              REAR <ArrowRight size={12} />
            </span>
          </div>

          <div className="flex gap-2 flex-wrap justify-center">
            {queue.map((cell, i) => {
              const isFront = i === 0;
              const isRear = i === queue.length - 1;
              const highlighted =
                (isFront && highlightFront) || (isRear && highlightRear);
              return (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-20 h-16 rounded-xl border-2 flex items-center justify-center font-mono font-bold text-lg transition-all duration-300 ${
                      highlighted
                        ? 'border-emerald-400 bg-emerald-950/60 text-emerald-300 scale-110 shadow-[0_0_20px_rgba(52,211,153,0.3)]'
                        : 'border-emerald-700 bg-emerald-950/30 text-emerald-300'
                    }`}
                  >
                    {cell}
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    {isFront ? 'front' : isRear ? 'rear' : ''}
                  </span>
                </div>
              );
            })}
            {Array.from({ length: emptySlots }).map((_, i) => (
              <div
                key={`empty-${i}`}
                className="w-20 h-16 rounded-xl border-2 border-dashed border-border bg-muted/20 flex items-center justify-center text-slate-600 font-mono"
              >
                —
              </div>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Size: {queue.length}/{MAX_SIZE} · Enqueue: O(1) · Dequeue: O(1)
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Value</label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="e.g. 99"
                className="bg-muted border border-border rounded-lg px-3 py-2 w-28 text-foreground focus:outline-none focus:border-emerald-500"
              />
            </div>
            <button
              onClick={enqueue}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <ArrowRight size={16} /> Enqueue
            </button>
            <button
              onClick={dequeue}
              className="flex items-center gap-2 bg-muted hover:bg-accent text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <ArrowLeft size={16} /> Dequeue
            </button>
          </div>
        </div>

        <div className="bg-card/50 border border-border rounded-xl px-5 py-4 mb-2">
          <p className="text-foreground/80 text-sm">{message}</p>
        </div>

        <ModulePanels
          history={history}
          complexity={[
            { label: 'Enqueue', average: 'O(1)', space: 'O(1)' },
            { label: 'Dequeue', average: 'O(1)', space: 'O(n)' },
            { label: 'Peek', average: 'O(1)', space: 'O(n)' },
          ]}
          educational={
            <>
              <p>
                A queue follows FIFO — First-In, First-Out. Elements join at the rear and leave
                from the front, like a line of people waiting.
              </p>
              <p className="text-muted-foreground">
                Queues model task schedulers, print spoolers, and breadth-first search. Enqueue
                and dequeue both run in constant time.
              </p>
            </>
          }
        />
      </div>
    </div>
  );
}
