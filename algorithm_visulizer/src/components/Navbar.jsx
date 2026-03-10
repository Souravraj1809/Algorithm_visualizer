import React, { useState } from 'react';

const ALGORITHMS = [
  { key: 'bubble', label: 'Bubble Sort' },
  { key: 'insertion', label: 'Insertion Sort' },
  { key: 'selection', label: 'Selection Sort' },
  { key: 'quick', label: 'Quick Sort' },
  { key: 'merge', label: 'Merge Sort' },
];

export default function Navbar({ selectedAlgo, onSelectAlgo, isSorting }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (key) => {
    onSelectAlgo(key);
    setMenuOpen(false);
  };

  return (
    <nav className="flex flex-col bg-card border-b border-edge">
      <div className="flex items-center justify-between py-3 px-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⚡</span>
          <div className="flex flex-col leading-tight">
            <h1 className="text-[clamp(1rem,2.5vw,1.25rem)] font-bold m-0 whitespace-nowrap gradient-text">
              Algorithm Visualizer
            </h1>
            <span className="text-[0.65rem] font-medium text-muted italic tracking-wide">
              Visualize it, not memorize it
            </span>
          </div>
        </div>
        <button
          className="block md:hidden bg-transparent border border-edge rounded-md p-2 w-9 h-9 relative shrink-0 cursor-pointer"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle algorithms menu"
        >
          <span className={`hamburger ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>
      <div
        className={`gap-1.5 flex-wrap px-3 pb-3 sm:px-6 ${
          menuOpen ? 'flex animate-slide-down' : 'hidden md:flex'
        }`}
      >
        {ALGORITHMS.map((algo) => (
          <button
            key={algo.key}
            className={`px-3.5 py-1.5 text-[0.82rem] font-semibold border rounded-md cursor-pointer transition-all duration-150 whitespace-nowrap max-sm:px-2.5 max-sm:text-xs ${
              selectedAlgo === algo.key
                ? 'bg-accent text-white border-accent'
                : 'bg-surface text-muted border-edge hover:bg-edge hover:text-content'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
            onClick={() => handleSelect(algo.key)}
            disabled={isSorting}
          >
            {algo.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
