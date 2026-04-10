'use client';

import React, { useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const TimelineViz: React.FC<{active?: boolean;}> = ({ active = true }) => {
  const segments = [15, 25, 40, 20, 35, 50, 30, 45, 25, 55, 35, 40, 30, 50, 25, 45, 35, 30, 40, 35];
  return (
    <div className="flex items-end gap-[2px] h-10">
      {segments.map((h, i) =>
      <div
        key={i}
        className="wave-bar rounded-sm"
        style={{
          height: `${h}%`,
          width: i % 3 === 0 ? '4px' : '3px',
          animationDelay: `${i * 0.05}s`,
          animationPlayState: active ? 'running' : 'paused',
          background: i % 5 === 0 ? 'var(--teal-light)' : i % 3 === 0 ? 'var(--indigo-light)' : 'var(--indigo)'
        }} />

      )}
    </div>);

};

export default function HeroSection() {
  const [headlineVisible, setHeadlineVisible] = useState(false);
  const [subVisible, setSubVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHeadlineVisible(true), 400);
    const t2 = setTimeout(() => setSubVisible(true), 1800);
    const t3 = setTimeout(() => setCtaVisible(true), 2400);
    return () => {clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);};
  }, []);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-end overflow-hidden">
      {/* ── Background Image ── */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1920&q=80"
          alt="Creative professional at workstation with multiple monitors showing video editing timeline"
          fill
          className="object-cover object-center scale-105"
          priority />

        {/* Indigo tint overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/80 via-indigo-dark/15 to-midnight/95" />
        {/* Spotlight cone from top-right */}
        <div
          className="absolute top-0 right-1/4 w-[700px] h-[600px] pointer-events-none"
          style={{
            background: 'conic-gradient(from 190deg at 50% 0%, transparent 0deg, rgba(20,184,166,0.06) 20deg, rgba(20,184,166,0.1) 35deg, rgba(20,184,166,0.06) 50deg, transparent 70deg)',
            transform: 'rotate(-10deg)'
          }} />

        {/* Scan line */}
        <div className="scan-line" />
        {/* Grain */}
        <div className="grain-overlay" />
      </div>

      {/* ── Activity Meter – top-right corner ── */}
      <div className="absolute top-24 right-8 md:right-14 z-20 flex flex-col items-end gap-2">
        <div className="flex items-end gap-1 h-8 opacity-50">
          {[55, 75, 40, 85, 60, 70, 45, 80].map((h, i) =>
          <div
            key={i}
            className="w-[3px] rounded-full"
            style={{
              height: `${h}%`,
              background: h > 75 ? 'var(--teal)' : h > 55 ? 'var(--indigo)' : 'var(--slate-dim)',
              animationName: i % 2 === 0 ? 'vuLeft' : 'vuRight',
              animationDuration: '2s',
              animationTimingFunction: 'ease-in-out',
              animationIterationCount: 'infinite',
              animationDelay: `${i * 0.15}s`
            }} />

          )}
        </div>
        <span className="text-[10px] tracking-[0.2em] uppercase text-slate-dim font-sans opacity-60">LIVE ●</span>
      </div>

      {/* ── Hero Content ── */}
      <div className="relative z-10 w-full px-6 md:px-12 pb-20 md:pb-28 max-w-7xl mx-auto">
        {/* Badge */}
        <div
          className="mb-6 inline-flex items-center gap-3 px-4 py-1.5 border border-indigo/40 bg-indigo-dark/20 backdrop-blur-sm rounded-sm"
          style={{ opacity: headlineVisible ? 1 : 0, transition: 'opacity 0.6s ease', transitionDelay: '0.2s' }}>

          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo" />
          </span>
          <span className="text-[11px] uppercase tracking-[0.22em] text-slate font-sans font-medium">
            Trusted by 2,400+ Creators
          </span>
        </div>

        {/* Headline — typewriter */}
        <div className="overflow-hidden mb-5">
          <h1
            className="font-display text-5xl md:text-7xl lg:text-[6.5rem] text-white leading-[0.95] tracking-tight"
            style={{
              opacity: headlineVisible ? 1 : 0,
              transition: 'opacity 0.4s ease'
            }}>

            <span className="block typewriter-text md:inline">
              Your Work
            </span>
            <br className="hidden md:block" />
            <span
              className="block font-display font-light text-slate"
              style={{
                opacity: headlineVisible ? 1 : 0,
                transition: 'opacity 0.6s ease 1s'
              }}>

              Deserves to Be Seen.
            </span>
          </h1>
        </div>

        {/* Timeline visualization under headline */}
        <div
          className="mb-8"
          style={{ opacity: subVisible ? 1 : 0, transition: 'opacity 0.8s ease' }}>

          <TimelineViz active={subVisible} />
        </div>

        {/* Sub */}
        <p
          className="max-w-xl text-slate/85 text-base md:text-lg font-light leading-relaxed mb-10"
          style={{
            opacity: subVisible ? 1 : 0,
            transform: subVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1)'
          }}>

          We help filmmakers, motion designers, and visual artists craft showreels
          that open doors. Upload your raw footage — receive a polished reel
          ready for directors, studios, and clients in 72 hours.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4"
          style={{
            opacity: ctaVisible ? 1 : 0,
            transform: ctaVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1)'
          }}>

          <a
            href="#app-cta"
            className="btn-shimmer group flex items-center justify-center gap-3 px-8 py-4 text-midnight font-semibold text-sm uppercase tracking-widest teal-glow hover:scale-[1.02] transition-transform duration-300 rounded-md">

            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="2" width="14" height="20" rx="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
            Build Your Reel
          </a>
          <a
            href="#act-three"
            className="group flex items-center justify-center gap-3 px-8 py-4 border border-slate/30 text-slate text-sm uppercase tracking-widest hover:border-slate/60 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm rounded-md">

            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            Watch Showreels
          </a>
        </div>

        {/* Scroll cue */}
        <div className="mt-14 flex items-center gap-3 text-slate-dim opacity-50">
          <div className="w-[1px] h-10 bg-gradient-to-b from-transparent to-slate-dim" />
          <span className="text-[10px] uppercase tracking-[0.25em] font-sans">Scroll to Explore</span>
        </div>
      </div>

      {/* Bottom fade to midnight */}
      <div className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-midnight to-transparent z-10 pointer-events-none" />
    </section>);

}