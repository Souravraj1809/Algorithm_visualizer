import React, { useState } from 'react';

const ALGO_LABELS = {
  bubble: 'Bubble Sort',
  insertion: 'Insertion Sort',
  selection: 'Selection Sort',
  quick: 'Quick Sort',
  merge: 'Merge Sort',
};

function formatTime(isoString) {
  const d = new Date(isoString);
  const now = new Date();
  const diffMs = now - d;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;

  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDuration(ms) {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

export default function History({ history, onClear, onReplay }) {
  const [isOpen, setIsOpen] = useState(false);

  const headerCls =
    'flex items-center justify-between py-3 px-3 sm:py-4 sm:px-5 cursor-pointer select-none transition-colors duration-150 hover:bg-surface';

  const chevronCls = (open) =>
    `text-base text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`;

  if (!history || history.length === 0) {
    return (
      <div className="bg-card border border-edge rounded-md sm:rounded-lg lg:rounded-xl shadow-[var(--shadow)] overflow-hidden">
        <div className={headerCls} onClick={() => setIsOpen((v) => !v)}>
          <div className="flex items-center gap-2">
            <span className="text-lg">🕒</span>
            <h3 className="m-0 text-sm sm:text-base font-bold text-content">Sort History</h3>
            <span className="bg-accent text-white text-[0.7rem] font-bold py-0.5 px-2 rounded-full min-w-[22px] text-center">
              0
            </span>
          </div>
          <span className={chevronCls(isOpen)}>▾</span>
        </div>
        {isOpen && (
          <div className="border-t border-edge py-3 px-3 sm:px-5 animate-history-slide">
            <p className="text-muted text-sm text-center py-4 m-0">
              No sorting runs yet. Hit &quot;Sort!&quot; to get started.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-card border border-edge rounded-md sm:rounded-lg lg:rounded-xl shadow-[var(--shadow)] overflow-hidden">
      <div className={headerCls} onClick={() => setIsOpen((v) => !v)}>
        <div className="flex items-center gap-2">
          <span className="text-lg">🕒</span>
          <h3 className="m-0 text-sm sm:text-base font-bold text-content">Sort History</h3>
          <span className="bg-accent text-white text-[0.7rem] font-bold py-0.5 px-2 rounded-full min-w-[22px] text-center">
            {history.length}
          </span>
        </div>
        <span className={chevronCls(isOpen)}>▾</span>
      </div>

      {isOpen && (
        <div className="border-t border-edge py-3 px-3 sm:px-5 animate-history-slide">
          <div className="flex justify-end mb-3">
            <button
              className="bg-transparent text-muted border border-edge text-xs py-1 px-3 rounded-md cursor-pointer transition-all duration-150 hover:bg-danger/10 hover:text-danger hover:border-danger/30"
              onClick={onClear}
            >
              Clear All
            </button>
          </div>

          <div className="flex flex-col gap-2 max-h-[200px] sm:max-h-[320px] overflow-y-auto custom-scrollbar">
            {history.map((entry, idx) => (
              <div
                key={entry.id || idx}
                className="bg-surface border border-edge rounded-lg p-3 sm:p-4 transition-colors duration-150 hover:border-accent"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[0.88rem] font-semibold text-accent">
                    {ALGO_LABELS[entry.algorithm] || entry.algorithm}
                  </span>
                  <span className="text-[0.72rem] text-muted">
                    {formatTime(entry.timestamp)}
                  </span>
                </div>
                <div className="flex gap-3 sm:gap-4 flex-wrap mb-2">
                  <span className="text-xs text-muted">
                    <strong className="text-content mr-0.5">Size:</strong> {entry.arraySize}
                  </span>
                  <span className="text-xs text-muted">
                    <strong className="text-content mr-0.5">Speed:</strong> {entry.speed}ms
                  </span>
                  <span className="text-xs text-muted">
                    <strong className="text-content mr-0.5">Duration:</strong>{' '}
                    {formatDuration(entry.duration)}
                  </span>
                </div>
                <button
                  className="bg-transparent text-accent border border-accent text-[0.72rem] font-semibold py-1 px-2.5 rounded cursor-pointer transition-all duration-150 hover:bg-accent hover:text-white"
                  onClick={() => onReplay(entry)}
                >
                  ▶ Replay
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
