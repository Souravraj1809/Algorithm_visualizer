import { useState, useCallback, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Controls from './components/Controls';
import ArrayBars from './components/ArrayBars';
import AlgoInfo from './components/AlgoInfo';
import History from './components/History';
import { bubbleSortAnimations, bubbleSortInfo } from './algorithms/bubbleSort';
import { insertionSortAnimations, insertionSortInfo } from './algorithms/insertionSort';
import { selectionSortAnimations, selectionSortInfo } from './algorithms/selectionSort';
import { quickSortAnimations, quickSortInfo } from './algorithms/quickSort';
import { mergeSortAnimations, mergeSortInfo } from './algorithms/mergeSort';

const ALGO_MAP = {
  bubble: { getAnimations: bubbleSortAnimations, info: bubbleSortInfo },
  insertion: { getAnimations: insertionSortAnimations, info: insertionSortInfo },
  selection: { getAnimations: selectionSortAnimations, info: selectionSortInfo },
  quick: { getAnimations: quickSortAnimations, info: quickSortInfo },
  merge: { getAnimations: mergeSortAnimations, info: mergeSortInfo },
};

const HISTORY_KEY = 'algo-visualizer-history';
const MAX_HISTORY = 50;

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
  } catch {
    /* storage full – silently fail */
  }
}

function generateRandomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 400) + 10);
}

export default function App() {
  const [arraySize, setArraySize] = useState(50);
  const [speed, setSpeed] = useState(20);
  const [selectedAlgo, setSelectedAlgo] = useState('bubble');
  const [array, setArray] = useState(() => generateRandomArray(50));
  const [barColors, setBarColors] = useState({});
  const [isSorting, setIsSorting] = useState(false);
  const [history, setHistory] = useState(loadHistory);
  const timeoutsRef = useRef([]);
  const sortStartRef = useRef(null);
  const pendingReplayRef = useRef(false);

  const resetColors = useCallback(() => {
    setBarColors({});
  }, []);

  const handleGenerate = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    setIsSorting(false);
    const newArr = generateRandomArray(arraySize);
    setArray(newArr);
    resetColors();
  }, [arraySize, resetColors]);

  const handleSizeChange = useCallback(
    (newSize) => {
      setArraySize(newSize);
      const newArr = generateRandomArray(newSize);
      setArray(newArr);
      resetColors();
    },
    [resetColors]
  );

  const handleStop = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    setIsSorting(false);
    resetColors();
  }, [resetColors]);

  const handleSort = useCallback(() => {
    if (isSorting) return;

    const algo = ALGO_MAP[selectedAlgo];
    if (!algo) return;

    const animations = algo.getAnimations(array);
    setIsSorting(true);
    resetColors();
    sortStartRef.current = Date.now();

    const currentArray = array.slice();
    const currentColors = {};

    animations.forEach((animation, i) => {
      const timeout = setTimeout(() => {
        if (animation.type === 'compare') {
          Object.keys(currentColors).forEach((key) => {
            if (currentColors[key] === 'var(--bar-compare)') {
              delete currentColors[key];
            }
          });
          const [a, b] = animation.indices;
          currentColors[a] = 'var(--bar-compare)';
          currentColors[b] = 'var(--bar-compare)';
          setBarColors({ ...currentColors });
        } else if (animation.type === 'swap') {
          const [a, b] = animation.indices;
          [currentArray[a], currentArray[b]] = [currentArray[b], currentArray[a]];
          currentColors[a] = 'var(--bar-swap)';
          currentColors[b] = 'var(--bar-swap)';
          setArray([...currentArray]);
          setBarColors({ ...currentColors });

          const resetTimeout = setTimeout(() => {
            if (currentColors[a] === 'var(--bar-swap)') delete currentColors[a];
            if (currentColors[b] === 'var(--bar-swap)') delete currentColors[b];
            setBarColors({ ...currentColors });
          }, speed * 0.5);
          timeoutsRef.current.push(resetTimeout);
        } else if (animation.type === 'overwrite') {
          currentArray[animation.index] = animation.value;
          currentColors[animation.index] = 'var(--bar-swap)';
          setArray([...currentArray]);
          setBarColors({ ...currentColors });

          const resetTimeout = setTimeout(() => {
            if (currentColors[animation.index] === 'var(--bar-swap)')
              delete currentColors[animation.index];
            setBarColors({ ...currentColors });
          }, speed * 0.5);
          timeoutsRef.current.push(resetTimeout);
        } else if (animation.type === 'sorted') {
          currentColors[animation.index] = 'var(--bar-sorted)';
          setBarColors({ ...currentColors });
        }

        if (i === animations.length - 1) {
          const doneTimeout = setTimeout(() => {
            setIsSorting(false);
            // Record in history
            const duration = Date.now() - (sortStartRef.current || Date.now());
            const entry = {
              id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
              algorithm: selectedAlgo,
              arraySize,
              speed,
              duration,
              timestamp: new Date().toISOString(),
            };
            setHistory((prev) => {
              const updated = [entry, ...prev].slice(0, MAX_HISTORY);
              saveHistory(updated);
              return updated;
            });
          }, speed);
          timeoutsRef.current.push(doneTimeout);
        }
      }, i * speed);

      timeoutsRef.current.push(timeout);
    });

    if (animations.length === 0) {
      setIsSorting(false);
    }
  }, [array, arraySize, isSorting, selectedAlgo, speed, resetColors]);

  useEffect(() => {
    window.scrollTo(0, 0);
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    saveHistory([]);
  }, []);

  const handleReplay = useCallback(
    (entry) => {
      if (isSorting) return;
      // Stop any running animation
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
      setSelectedAlgo(entry.algorithm);
      setArraySize(entry.arraySize);
      setSpeed(entry.speed);
      const newArr = generateRandomArray(entry.arraySize);
      setArray(newArr);
      resetColors();
      pendingReplayRef.current = true;
    },
    [isSorting, resetColors]
  );

  // Auto-trigger sort after replay state is applied
  useEffect(() => {
    if (pendingReplayRef.current && !isSorting) {
      pendingReplayRef.current = false;
      // Small delay to ensure state is flushed to DOM
      const t = setTimeout(() => {
        handleSort();
      }, 50);
      return () => clearTimeout(t);
    }
  }, [array, selectedAlgo, speed, arraySize, isSorting, handleSort]);

  const algoInfo = ALGO_MAP[selectedAlgo]?.info;

  return (
    <div className="flex flex-col min-h-dvh bg-base text-content overflow-x-hidden">
      <Navbar
        selectedAlgo={selectedAlgo}
        onSelectAlgo={setSelectedAlgo}
        isSorting={isSorting}
      />
      <Controls
        arraySize={arraySize}
        speed={speed}
        onSizeChange={handleSizeChange}
        onSpeedChange={setSpeed}
        onGenerate={handleGenerate}
        onSort={handleSort}
        onStop={handleStop}
        isSorting={isSorting}
      />
      <main className="flex-1 flex flex-col p-2 gap-3 sm:p-3 sm:gap-4 md:p-4 lg:p-6 lg:gap-6">
        <ArrayBars array={array} barColors={barColors} arraySize={arraySize} />
        <AlgoInfo info={algoInfo} />
        <History
          history={history}
          onClear={handleClearHistory}
          onReplay={handleReplay}
        />
      </main>
      <footer className="text-center py-3 px-3 text-[0.78rem] text-muted border-t border-edge bg-card max-sm:text-[0.7rem] max-sm:py-2">
        Built with React + Vite &nbsp;|&nbsp; Algorithm Visualizer
      </footer>
    </div>
  );
}
