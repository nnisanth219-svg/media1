'use client';

import React, { useEffect, useRef, useState } from 'react';
import AppImage from '@/components/ui/AppImage';

/* ── Animated counter ── */
const Counter: React.FC<{target: number;suffix?: string;duration?: number;}> = ({
  target, suffix = '', duration = 1800
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(ease * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

/* ── Mini showreel preview player ── */
const MiniPlayer: React.FC<{title: string;creator: string;category: string;}> = ({ title, creator, category }) => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const toggle = () => {
    if (playing) {
      clearInterval(intervalRef.current!);
      setPlaying(false);
    } else {
      setPlaying(true);
      intervalRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            clearInterval(intervalRef.current!);
            setPlaying(false);
            return 0;
          }
          return p + 0.5;
        });
      }, 150);
    }
  };

  useEffect(() => () => clearInterval(intervalRef.current!), []);

  const barHeights = [30, 55, 70, 40, 85, 50, 65, 38, 75, 45, 80, 35, 60, 90, 48, 62, 55, 78, 42, 68];

  return (
    <div className="bento-card border border-slate-faint/30 bg-midnight-light/60 p-6 flex flex-col gap-4 rounded-xl">
      {/* Category tag */}
      <span className="text-[10px] uppercase tracking-[0.2em] text-teal font-medium">{category}</span>

      {/* Title */}
      <div>
        <h4 className="font-display text-lg text-white mb-0.5">{title}</h4>
        <p className="text-slate-dim text-xs">{creator}</p>
      </div>

      {/* Waveform visual */}
      <div className="flex items-end gap-[2px] h-10">
        {barHeights.map((h, i) =>
        <div
          key={i}
          className="flex-1 rounded-full transition-all duration-300"
          style={{
            height: `${h}%`,
            background: i / barHeights.length < progress / 100 ?
            'var(--teal)' :
            'var(--slate-faint)',
            animationName: playing ? i % 2 === 0 ? 'vuLeft' : 'vuRight' : 'none',
            animationDuration: '1.4s',
            animationTimingFunction: 'ease-in-out',
            animationIterationCount: 'infinite',
            animationDelay: `${i * 0.05}s`
          }} />

        )}
      </div>

      {/* Progress bar */}
      <div className="w-full h-[3px] bg-slate-faint rounded-full overflow-hidden">
        <div
          className="h-full bg-teal rounded-full transition-all duration-150"
          style={{ width: `${progress}%` }} />

      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={toggle}
          className="w-10 h-10 rounded-full border border-teal/50 flex items-center justify-center text-teal hover:bg-teal hover:text-midnight transition-all duration-300 teal-glow"
          aria-label={playing ? 'Pause' : 'Play preview'}>

          {playing ?
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg> :

          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3" /></svg>
          }
        </button>
        <span className="text-slate-dim text-xs">30 sec preview · No signup</span>
        <span className="text-[10px] text-slate-dim opacity-60">
          {Math.floor(progress * 0.3)}s / 30s
        </span>
      </div>
    </div>);

};

const reels = [
{ title: 'Neon Horizons', creator: 'Alex Chen', category: 'Commercial', views: 124000, growth: '+420%' },
{ title: 'Still Waters', creator: 'Maya Okafor', category: 'Documentary', views: 89000, growth: '+380%' },
{ title: 'Kinetic Flow', creator: 'Jordan Blake', category: 'Motion Design', views: 156000, growth: '+550%' }];


export default function ActThreeSection() {
  return (
    <section id="act-three" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden border-t border-slate-faint/20">
      {/* Teal glow center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(20,184,166,0.06) 0%, transparent 70%)', filter: 'blur(80px)' }} />


      <div className="max-w-7xl mx-auto">
        {/* Act label */}
        <div className="reveal flex items-center gap-4 mb-10">
          <div className="w-12 h-[2px] bg-indigo rounded-full" />
          <span className="text-[11px] uppercase tracking-[0.25em] text-indigo font-sans font-medium">Phase Three</span>
        </div>

        {/* Heading */}
        <div className="reveal max-w-3xl mb-14" data-delay="80">
          <h2 className="font-display text-4xl md:text-6xl text-white leading-tight mb-5">
            Reels That Landed
            <span className="block font-light text-slate/70">The Gig.</span>
          </h2>
          <p className="text-slate-dim text-base md:text-lg font-light leading-relaxed">
            Watch thirty seconds. No account required. Let the craft speak
            before you ever click Get Started.
          </p>
        </div>

        {/* In-page players */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-5 mb-14" data-delay="100">
          {reels.map((reel) =>
          <MiniPlayer key={reel.title} title={reel.title} creator={reel.creator} category={reel.category} />
          )}
        </div>

        {/* View stats — climbing numbers */}
        <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-faint/20 border border-slate-faint/20 mb-14 rounded-lg overflow-hidden" data-delay="200">
          {reels.map((reel) =>
          <div key={reel.title} className="bg-midnight-light/40 p-7 group hover:bg-indigo-dark/20 transition-colors duration-500">
              <div className="flex items-end gap-2 mb-2">
                <p className="font-display text-3xl md:text-5xl text-white">
                  <Counter target={reel.views} />
                </p>
                <span className="text-teal text-sm font-semibold mb-2">{reel.growth}</span>
              </div>
              <p className="text-slate-dim text-xs uppercase tracking-wider">{reel.title}</p>
              <p className="text-slate-faint text-[11px] mt-1">views · 60 days post-launch</p>
            </div>
          )}
        </div>

        {/* Feature testimonial — large */}
        <div className="reveal relative border border-slate-faint/30 bg-midnight-light/40 overflow-hidden rounded-xl" data-delay="150">
          <div className="grid grid-cols-1 md:grid-cols-5">
            {/* Image */}
            <div className="md:col-span-2 relative h-72 md:h-auto">
              <AppImage
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Maya Okafor, documentary filmmaker, reviewing footage in editing suite"
                fill
                className="object-cover" />

              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-midnight-light/80" />
            </div>
            {/* Quote */}
            <div className="md:col-span-3 p-10 md:p-12 flex flex-col justify-center">
              <div className="font-display text-[4rem] leading-none text-indigo opacity-30 mb-2 select-none">"</div>
              <p className="font-display font-light text-xl md:text-2xl text-slate leading-relaxed mb-6">
                My reel went live on Monday. By Thursday, a production company
                in London reached out. They said the pacing in the first ten seconds
                told them everything they needed to know. Frame did what I couldn't do alone.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-[2px] bg-teal rounded-full" />
                <div>
                  <p className="text-white text-sm font-semibold">Maya Okafor</p>
                  <p className="text-slate-dim text-xs mt-0.5">Still Waters · 89,000 views · Now directing at CineWorks</p>
                </div>
              </div>
            </div>
          </div>
          {/* Grain */}
          <div className="grain-overlay" />
        </div>
      </div>
    </section>);

}