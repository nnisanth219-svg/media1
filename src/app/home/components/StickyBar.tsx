'use client';

import React from 'react';

interface StickyBarProps {
  visible: boolean;
}

export default function StickyBar({ visible }: StickyBarProps) {
  return (
    <div
      className={`sticky-bar fixed bottom-0 left-0 w-full z-50 border-t border-indigo/40 bg-midnight/95 backdrop-blur-md px-6 py-3 ${visible ? 'visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: promise */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-end gap-[2px] h-6">
            {[40,70,50,85,45,65,55,80].map((h, i) => (
              <div
                key={i}
                className="w-[2px] rounded-full wave-bar wave-bar-teal"
                style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }}
              />
            ))}
          </div>
          <span className="text-slate-dim text-sm font-light">
            Build your showreel in <span className="text-teal font-semibold">under 72 hours.</span>
          </span>
        </div>

        {/* Right: CTAs */}
        <div className="flex items-center gap-3 ml-auto">
          <a
            href="#act-three"
            className="hidden sm:flex items-center gap-2 text-xs text-slate-dim hover:text-slate transition-colors uppercase tracking-wider font-medium"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            View Examples
          </a>
          <a
            href="#app-cta"
            className="btn-shimmer flex items-center gap-2 px-5 py-2.5 text-midnight font-semibold text-xs uppercase tracking-widest rounded-md"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            Start Free
          </a>
        </div>
      </div>
    </div>
  );
}