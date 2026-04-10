'use client';

import React from 'react';

export default function AppCtaSection() {
  return (
    <section id="app-cta" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden border-t border-slate-faint/20">
      {/* Stage-light cone from above */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] pointer-events-none"
        style={{
          background: 'conic-gradient(from 170deg at 50% 0%, transparent 0deg, rgba(20,184,166,0.06) 20deg, rgba(20,184,166,0.1) 35deg, rgba(20,184,166,0.06) 50deg, transparent 70deg)',
        }}
      />
      {/* Indigo glow */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(79,70,229,0.15) 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <div className="grain-overlay" />
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="reveal inline-flex items-center gap-3 px-4 py-1.5 border border-teal/30 bg-teal/10 mb-8 rounded-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
          </svg>
          <span className="text-[11px] uppercase tracking-[0.22em] text-teal font-sans font-medium">72-Hour Turnaround</span>
        </div>

        {/* Heading */}
        <h2 className="reveal font-display text-4xl md:text-6xl lg:text-7xl text-white leading-tight mb-5" data-delay="80">
          Raw Footage.
          <span className="block font-light text-slate/70">Polished Showreel.</span>
        </h2>

        <p className="reveal text-slate-dim text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-12" data-delay="160">
          Upload clips from any project — any camera, any year. Seventy-two hours later,
          a professionally edited reel arrives — color-graded, scored, and ready to send
          to studios, agencies, and clients. No editing suite. No freelancer hunt. No delays.
        </p>

        {/* App promise steps */}
        <div className="reveal grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mb-12" data-delay="200">
          {[
            { icon: '📁', step: 'Upload', desc: 'Any clips, any format' },
            { icon: '✏️', step: 'Brief', desc: 'Tell us your goals' },
            { icon: '�', step: 'Receive', desc: 'Showreel in 72 hrs' },
          ].map((s) => (
            <div key={s.step} className="flex flex-col items-center gap-2">
              <span className="text-3xl">{s.icon}</span>
              <p className="text-white text-sm font-semibold">{s.step}</p>
              <p className="text-slate-dim text-xs">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Primary CTA */}
        <div className="reveal flex flex-col sm:flex-row gap-4 justify-center mb-8" data-delay="240">
          <a
            href="#"
            className="btn-shimmer group flex items-center justify-center gap-3 px-10 py-5 text-midnight font-semibold text-base uppercase tracking-widest teal-glow hover:scale-[1.02] transition-transform duration-300 rounded-md"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2"/>
              <line x1="12" y1="18" x2="12.01" y2="18"/>
            </svg>
            Start Your Reel
          </a>
        </div>

        {/* App store badges */}
        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-6" data-delay="280">
          {/* App Store */}
          <a
            href="#"
            className="flex items-center gap-3 px-6 py-3 border border-slate-faint/40 bg-midnight-light/60 hover:border-slate/50 hover:bg-midnight-light transition-all duration-300 group rounded-md"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--slate)" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
            </svg>
            <div className="text-left">
              <p className="text-slate-dim text-[10px] uppercase tracking-wider">Download on the</p>
              <p className="text-slate text-sm font-semibold group-hover:text-white transition-colors">App Store</p>
            </div>
          </a>

          {/* Google Play */}
          <a
            href="#"
            className="flex items-center gap-3 px-6 py-3 border border-slate-faint/40 bg-midnight-light/60 hover:border-slate/50 hover:bg-midnight-light transition-all duration-300 group rounded-md"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--slate)" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.18 23.76c.3.17.64.24.99.19l13.12-7.57-2.83-2.83-11.28 10.21zM.5 1.62C.19 1.95 0 2.44 0 3.06v17.88c0 .62.19 1.11.5 1.44l.08.07 10.01-10.01v-.24L.58 1.55l-.08.07zM20.49 10.46l-2.71-1.56-3.16 3.16 3.16 3.16 2.74-1.58c.78-.45.78-1.18-.03-1.18zM4.17.24L17.29 7.8 14.46 10.63 3.18.42c.31-.23.7-.28.99-.18z"/>
            </svg>
            <div className="text-left">
              <p className="text-slate-dim text-[10px] uppercase tracking-wider">Get it on</p>
              <p className="text-slate text-sm font-semibold group-hover:text-white transition-colors">Google Play</p>
            </div>
          </a>
        </div>

        <p className="reveal text-slate-faint text-xs tracking-wide" data-delay="300">
          Free to start · First reel cut at no cost · Available iOS & Android
        </p>
      </div>
    </section>
  );
}