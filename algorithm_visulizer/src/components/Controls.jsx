import React from 'react';

export default function Controls({
  arraySize,
  speed,
  onSizeChange,
  onSpeedChange,
  onGenerate,
  onSort,
  onStop,
  isSorting,
}) {
  return (
    <div className="flex flex-col gap-2 sm:gap-3 py-3 px-3 sm:px-6 bg-card border-b border-edge">
      <div className="flex items-center gap-3 flex-wrap max-sm:flex-col">
        <button
          className="py-2.5 px-5 text-sm font-semibold border border-edge rounded-md bg-surface text-content cursor-pointer transition-all duration-150 touch-manipulation hover:bg-edge disabled:opacity-50 disabled:cursor-not-allowed max-sm:w-full sm:flex-1 md:flex-none"
          onClick={onGenerate}
          disabled={isSorting}
        >
          Generate New Array
        </button>
        {isSorting ? (
          <button
            className="py-2.5 px-5 text-sm font-semibold rounded-md border-0 text-white min-w-[100px] cursor-pointer transition-all duration-150 touch-manipulation bg-gradient-to-br from-danger-dark to-danger hover:shadow-[0_0_12px_rgba(248,81,73,0.35)] max-sm:w-full sm:flex-1 md:flex-none"
            onClick={onStop}
          >
            ■ Stop
          </button>
        ) : (
          <button
            className="py-2.5 px-5 text-sm font-semibold rounded-md border-0 text-white min-w-[100px] cursor-pointer transition-all duration-150 touch-manipulation bg-gradient-to-br from-success-dark to-success hover:shadow-[0_0_12px_rgba(63,185,80,0.3)] max-sm:w-full sm:flex-1 md:flex-none"
            onClick={onSort}
          >
            Sort!
          </button>
        )}
      </div>

      <div className="flex items-center gap-4 sm:gap-6 flex-wrap max-sm:flex-col max-sm:gap-2">
        <div className="flex flex-col gap-0.5 flex-1 min-w-[100px] max-sm:w-full sm:max-w-[200px]">
          <label className="text-xs text-muted font-medium">
            Size: <span className="text-accent font-bold">{arraySize}</span>
          </label>
          <input
            type="range"
            min="10"
            max="150"
            value={arraySize}
            onChange={(e) => onSizeChange(Number(e.target.value))}
            disabled={isSorting}
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-0.5 flex-1 min-w-[100px] max-sm:w-full sm:max-w-[200px]">
          <label className="text-xs text-muted font-medium">
            Speed: <span className="text-accent font-bold">{speed}ms</span>
          </label>
          <input
            type="range"
            min="1"
            max="200"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            disabled={isSorting}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
