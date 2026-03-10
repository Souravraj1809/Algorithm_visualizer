import React, { useRef, useState, useEffect } from 'react';

// Fixed ceiling for bar height scaling — matches generateRandomArray range (10..410)
const VALUE_CEILING = 410;

export default function ArrayBars({ array, barColors, arraySize }) {
  const containerRef = useRef(null);
  const [dims, setDims] = useState({ w: 800, h: 400 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      setDims({ w: Math.max(width - 32, 100), h: Math.max(height - 32, 80) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const gap = arraySize > 100 ? 0 : arraySize > 50 ? 1 : 2;
  const totalGap = gap * (arraySize - 1);
  const barWidth = Math.max(2, (dims.w - totalGap) / arraySize);
  const showValues = barWidth >= 20 && arraySize <= 30;

  return (
    <div
      className="flex items-end justify-center h-[clamp(180px,35vh,280px)] sm:h-[clamp(200px,40vh,350px)] lg:h-[clamp(250px,45vh,500px)] p-1 sm:p-2 lg:p-4 bg-card rounded-md sm:rounded-lg lg:rounded-xl border border-edge shadow-[var(--shadow)] overflow-hidden"
      ref={containerRef}
    >
      {array.map((value, idx) => (
        <div
          key={idx}
          className="rounded-t-sm relative flex justify-center shrink-0 transition-[height] duration-[50ms] ease-in-out"
          style={{
            height: `${Math.max(2, (value / VALUE_CEILING) * dims.h)}px`,
            width: `${barWidth}px`,
            marginRight: idx < array.length - 1 ? `${gap}px` : '0',
            backgroundColor: barColors[idx] || 'var(--bar-default)',
          }}
        >
          {showValues && (
            <span className="absolute -top-4 text-[0.5rem] sm:text-[0.6rem] text-muted font-semibold whitespace-nowrap">
              {value}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
