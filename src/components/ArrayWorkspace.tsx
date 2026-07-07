
import { useState, useCallback } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import ModulePanels from '@/components/shared/ModulePanels';

const BASE_ADDRESS = 0x1000;
const MAX_SIZE = 8;

export default function ArrayWorkspace() {
  const [cells, setCells] = useState<(number | null)[]>([10, 20, 30, 40, null, null, null, null]);
  const [value, setValue] = useState('');
  const [index, setIndex] = useState('');
  const [message, setMessage] = useState('Array initialized with 4 elements in contiguous memory.');
  const [history, setHistory] = useState<string[]>(['Array initialized with 4 elements in contiguous memory.']);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);

  const log = useCallback((entry: string) => {
    setMessage(entry);
    setHistory((prev) => [...prev, entry]);
  }, []);

  const count = cells.filter((c) => c !== null).length;

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const insertAt = async () => {
    const val = parseInt(value, 10);
    const idx = parseInt(index, 10);
    if (Number.isNaN(val) || Number.isNaN(idx)) {
      log('Enter a valid value and index.');
      return;
    }
    if (idx < 0 || idx >= MAX_SIZE) {
      log(`Index must be between 0 and ${MAX_SIZE - 1}.`);
      return;
    }
    if (count >= MAX_SIZE) {
      log('Array is full — cannot insert.');
      return;
    }

    setAnimating(true);
    log(`Inserting ${val} at index ${idx}… shifting elements right (O(n)).`);

    const next = [...cells];
    setHighlightIndex(idx);

    for (let i = count; i > idx; i--) {
      await sleep(350);
      next[i] = next[i - 1];
      setCells([...next]);
      setHighlightIndex(i - 1);
    }

    await sleep(350);
    next[idx] = val;
    setCells([...next]);
    setHighlightIndex(idx);
    log(`Inserted ${val} at index ${idx}. ${count - idx} element(s) shifted.`);
    setAnimating(false);
    setValue('');
    setIndex('');
  };

  const deleteAt = async () => {
    const idx = parseInt(index, 10);
    if (Number.isNaN(idx)) {
      log('Enter a valid index to delete.');
      return;
    }
    if (idx < 0 || idx >= count) {
      log(`No element at index ${idx}.`);
      return;
    }

    setAnimating(true);
    const removed = cells[idx];
    log(`Deleting ${removed} at index ${idx}… shifting elements left (O(n)).`);
    setHighlightIndex(idx);

    const next = [...cells];
    for (let i = idx; i < count - 1; i++) {
      await sleep(350);
      next[i] = next[i + 1];
      setCells([...next]);
      setHighlightIndex(i);
    }

    await sleep(350);
    next[count - 1] = null;
    setCells([...next]);
    setHighlightIndex(null);
    log(`Deleted ${removed} at index ${idx}.`);
    setAnimating(false);
    setIndex('');
  };

  return (
    <div className="min-h-screen bg-background text-foreground px-6 py-10">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">Module · Arrays</p>
          <h1 className="text-3xl font-bold text-foreground mb-2">Contiguous Memory Visualizer</h1>
          <p className="text-muted-foreground">Watch how insertions and deletions physically shift elements in memory.</p>
        </header>

        {/* Memory grid */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-8">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-6">Memory Block · Base {BASE_ADDRESS.toString(16).toUpperCase()}</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {cells.map((cell, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-mono text-slate-600">
                  {(BASE_ADDRESS + i * 4).toString(16).toUpperCase()}
                </span>
                <div
                  className={`w-16 h-16 rounded-xl border-2 flex items-center justify-center font-mono font-bold text-lg transition-all duration-300 ${
                    highlightIndex === i
                      ? 'border-cyan-400 bg-cyan-950/60 text-cyan-300 scale-110 shadow-[0_0_20px_rgba(34,211,238,0.3)]'
                      : cell !== null
                        ? 'border-blue-700 bg-blue-950/40 text-primary'
                        : 'border-border bg-muted/30 text-slate-600'
                  }`}
                >
                  {cell ?? '∅'}
                </div>
                <span className="text-xs text-muted-foreground">[{i}]</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Size: {count}/{MAX_SIZE} · Insertion/Deletion: O(n)
          </p>
        </div>

        {/* Controls */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Value</label>
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="e.g. 99"
                disabled={animating}
                className="bg-muted border border-border rounded-lg px-3 py-2 w-28 text-foreground focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Index</label>
              <input
                type="number"
                value={index}
                onChange={(e) => setIndex(e.target.value)}
                placeholder="e.g. 2"
                disabled={animating}
                className="bg-muted border border-border rounded-lg px-3 py-2 w-28 text-foreground focus:outline-none focus:border-primary"
              />
            </div>
            <button
              onClick={insertAt}
              disabled={animating}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 text-foreground px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Plus size={16} /> Insert
            </button>
            <button
              onClick={deleteAt}
              disabled={animating}
              className="flex items-center gap-2 bg-red-900/60 hover:bg-red-800 disabled:opacity-50 text-red-300 border border-red-800 px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        </div>

        <div className="bg-card/50 border border-border rounded-xl px-5 py-4 mb-2">
          <p className="text-foreground/80 text-sm">{message}</p>
        </div>

        <ModulePanels
          history={history}
          complexity={[
            { label: 'Access', average: 'O(1)', space: 'O(n)' },
            { label: 'Search', average: 'O(n)', space: 'O(1)' },
            { label: 'Insert', average: 'O(n)', space: 'O(1)' },
            { label: 'Delete', average: 'O(n)', space: 'O(1)' },
          ]}
          educational={
            <>
              <p>
                Arrays store elements in contiguous memory blocks. Each index maps to a fixed
                memory address, which makes random access instant.
              </p>
              <p className="text-muted-foreground">
                Inserting or deleting in the middle requires shifting every subsequent element —
                that is why those operations cost O(n) time.
              </p>
            </>
          }
        />
      </div>
    </div>
  );
}
