
import { useState, useCallback } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import ModulePanels from '@/components/shared/ModulePanels';

const MAX_SIZE = 6;

export default function StackWorkspace() {
  const [stack, setStack] = useState<number[]>([10, 20, 30]);
  const [value, setValue] = useState('');
  const [message, setMessage] = useState('Stack initialized. Top is the rightmost element (LIFO).');
  const [history, setHistory] = useState<string[]>(['Stack initialized. Top is the rightmost element (LIFO).']);
  const [highlightTop, setHighlightTop] = useState(false);

  const log = useCallback((entry: string) => {
    setMessage(entry);
    setHistory((prev) => [...prev, entry]);
  }, []);

  const push = () => {
    const val = parseInt(value, 10);
    if (Number.isNaN(val)) {
      log('Enter a valid number to push.');
      return;
    }
    if (stack.length >= MAX_SIZE) {
      log('Stack overflow — maximum size reached.');
      return;
    }
    setStack((prev) => [...prev, val]);
    setHighlightTop(true);
    setTimeout(() => setHighlightTop(false), 600);
    log(`Pushed ${val} onto the stack. New top: ${val}.`);
    setValue('');
  };

  const pop = () => {
    if (stack.length === 0) {
      log('Stack underflow — nothing to pop.');
      return;
    }
    const top = stack[stack.length - 1];
    setHighlightTop(true);
    setTimeout(() => {
      setStack((prev) => prev.slice(0, -1));
      setHighlightTop(false);
      log(`Popped ${top} from the stack.`);
    }, 400);
  };

  const slots = Array.from({ length: MAX_SIZE }, (_, i) => {
    const dataIndex = stack.length - 1 - i;
    return dataIndex >= 0 ? stack[dataIndex] : null;
  });

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <header className="mb-10">
          <p className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-2">Module · Stacks</p>
          <h1 className="text-3xl font-bold text-foreground mb-2">LIFO Stack Visualizer</h1>
          <p className="text-muted-foreground">Last-In, First-Out — elements are added and removed from the top only.</p>
        </header>

        <div className="flex gap-10 items-start justify-center">
          {/* Vertical stack */}
          <div className="flex flex-col items-center">
            <p className="text-xs text-amber-400 uppercase tracking-widest mb-3 font-semibold">↑ TOP</p>
            <div className="flex flex-col-reverse gap-2">
              {slots.map((cell, i) => {
                const isTop = i === 0 && cell !== null;
                return (
                  <div
                    key={i}
                    className={`w-32 h-14 rounded-xl border-2 flex items-center justify-center font-mono font-bold text-lg transition-all duration-300 ${
                      isTop && highlightTop
                        ? 'border-amber-400 bg-amber-950/60 text-amber-300 scale-105 shadow-[0_0_20px_rgba(251,191,36,0.3)]'
                        : cell !== null
                          ? 'border-amber-700 bg-amber-950/30 text-amber-300'
                          : 'border-border bg-muted/20 text-slate-600'
                    }`}
                  >
                    {cell ?? '—'}
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mt-3">BOTTOM</p>
          </div>

          {/* Controls */}
          <div className="bg-card border border-border rounded-2xl p-6 w-64">
            <div className="mb-4">
              <label className="block text-xs text-muted-foreground mb-1">Value</label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="e.g. 42"
                className="w-full bg-muted border border-border rounded-lg px-3 py-2 text-foreground focus:outline-none focus:border-amber-500"
              />
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={push}
                className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-foreground px-4 py-2.5 rounded-lg font-semibold transition-colors"
              >
                <ArrowUp size={16} /> Push
              </button>
              <button
                onClick={pop}
                className="flex items-center justify-center gap-2 bg-muted hover:bg-accent text-foreground px-4 py-2.5 rounded-lg font-semibold transition-colors"
              >
                <ArrowDown size={16} /> Pop
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center">Size: {stack.length}/{MAX_SIZE}</p>
          </div>
        </div>

        <div className="bg-card/50 border border-border rounded-xl px-5 py-4 mb-2">
          <p className="text-foreground/80 text-sm">{message}</p>
        </div>

        <ModulePanels
          history={history}
          complexity={[
            { label: 'Push', average: 'O(1)', space: 'O(1)' },
            { label: 'Pop', average: 'O(1)', space: 'O(1)' },
            { label: 'Peek', average: 'O(1)', space: 'O(n)' },
          ]}
          educational={
            <>
              <p>
                A stack follows LIFO — Last-In, First-Out. The most recently pushed element is
                always the first one removed.
              </p>
              <p className="text-muted-foreground">
                Stacks power undo systems, browser history, and recursive call stacks. All core
                operations run in constant time.
              </p>
            </>
          }
        />
      </div>
    </div>
  );
}
