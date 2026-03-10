import React, { useState } from 'react';

export default function AlgoInfo({ info }) {
  const [showDetails, setShowDetails] = useState(true);

  if (!info) return null;

  return (
    <div className="bg-card border border-edge rounded-md sm:rounded-lg lg:rounded-xl p-3 sm:p-4 lg:py-5 lg:px-6 shadow-[var(--shadow)]">
      <div
        className="flex items-center justify-between cursor-pointer select-none mb-3"
        onClick={() => setShowDetails((v) => !v)}
      >
        <h2 className="m-0 text-[0.95rem] sm:text-base lg:text-lg font-bold text-accent">
          {info.name}
        </h2>
        <span
          className={`text-base text-muted transition-transform duration-300 ${
            showDetails ? 'rotate-180' : ''
          }`}
        >
          ▾
        </span>
      </div>

      <div className="flex gap-2 sm:gap-3 mb-3 flex-wrap">
        <span className="py-1 px-2.5 sm:px-3 rounded-full text-[0.72rem] sm:text-[0.8rem] font-medium bg-danger/15 text-danger border border-danger/30">
          <strong className="mr-1">Time:</strong> {info.timeComplexity}
        </span>
        <span className="py-1 px-2.5 sm:px-3 rounded-full text-[0.72rem] sm:text-[0.8rem] font-medium bg-purple/15 text-purple border border-purple/30">
          <strong className="mr-1">Space:</strong> {info.spaceComplexity}
        </span>
      </div>

      <p className="m-0 mb-3 text-[0.78rem] sm:text-[0.82rem] lg:text-[0.88rem] text-muted leading-relaxed">
        {info.description}
      </p>

      {showDetails && (
        <div className="mb-4 animate-slide-down">
          {info.howItWorks && info.howItWorks.length > 0 && (
            <div className="mb-4">
              <h3 className="text-[0.82rem] sm:text-[0.9rem] font-bold text-content m-0 mb-2">
                How It Works
              </h3>
              <ol className="m-0 pl-5 flex flex-col gap-1">
                {info.howItWorks.map((step, i) => (
                  <li
                    key={i}
                    className="text-[0.75rem] sm:text-[0.78rem] lg:text-[0.82rem] text-muted leading-relaxed marker:text-accent marker:font-bold"
                  >
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {info.pseudocode && (
            <div className="mb-1">
              <h3 className="text-[0.82rem] sm:text-[0.9rem] font-bold text-content m-0 mb-2">
                Pseudocode
              </h3>
              <pre className="m-0 py-3 px-3 sm:px-4 bg-base border border-edge rounded-lg font-mono text-[0.68rem] sm:text-[0.72rem] lg:text-[0.78rem] leading-[1.7] text-accent overflow-x-auto whitespace-pre custom-scrollbar">
                {info.pseudocode}
              </pre>
            </div>
          )}
        </div>
      )}

      <div className="flex gap-3 sm:gap-5 flex-wrap">
        <span className="flex items-center gap-1.5 text-[0.7rem] sm:text-[0.78rem] text-muted">
          <span
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm inline-block"
            style={{ background: 'var(--bar-default)' }}
          ></span>
          Unsorted
        </span>
        <span className="flex items-center gap-1.5 text-[0.7rem] sm:text-[0.78rem] text-muted">
          <span
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm inline-block"
            style={{ background: 'var(--bar-compare)' }}
          ></span>
          Comparing
        </span>
        <span className="flex items-center gap-1.5 text-[0.7rem] sm:text-[0.78rem] text-muted">
          <span
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm inline-block"
            style={{ background: 'var(--bar-swap)' }}
          ></span>
          Swapping
        </span>
        <span className="flex items-center gap-1.5 text-[0.7rem] sm:text-[0.78rem] text-muted">
          <span
            className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-sm inline-block"
            style={{ background: 'var(--bar-sorted)' }}
          ></span>
          Sorted
        </span>
      </div>
    </div>
  );
}
