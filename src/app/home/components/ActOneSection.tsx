'use client';

import React from 'react';

const pullQuotes = [
  {
    quote: "I spent six months collecting footage. Three more learning After Effects. My reel still looked like a PowerPoint. Recruiters watched three seconds.",
    author: "Damon Serrano",
    title: "Freelance cinematographer, 8 years shooting",
    delay: 0,
  },
  {
    quote: "My professor said \'build a portfolio\' on Monday. By Wednesday I had Premiere installed. By Friday I had sixty clips and zero cohesion.",
    author: "Priya Lakhani",
    title: "Film school grad, zero industry callbacks",
    delay: 150,
  },
  {
    quote: "Four short films. Two documentaries. A thousand hours of footage. And my website played like a funeral slideshow. Silent. Forgotten.",
    author: "Yuki Tanaka",
    title: "Indie filmmaker, The Sakura Diaries",
    delay: 300,
  },
];

const PullQuoteCard: React.FC<{ quote: string; author: string; title: string; delay: number; large?: boolean }> = ({
  quote, author, title, delay, large,
}) => (
  <div
    className={`reveal bento-card relative border border-slate-faint/40 bg-midnight-light/50 backdrop-blur-sm p-8 md:p-10 rounded-lg ${large ? 'md:col-span-2' : ''}`}
    data-delay={delay}
  >
    {/* Decorative quote mark */}
    <div
      className="absolute top-5 left-6 font-display text-[5rem] leading-none text-indigo opacity-20 select-none pointer-events-none"
      aria-hidden
    >
      "
    </div>
    <p className={`font-display font-light ${large ? 'text-xl md:text-2xl' : 'text-lg md:text-xl'} text-slate leading-relaxed relative z-10 pt-6`}>
      {quote}
    </p>
    <div className="mt-6 flex items-center gap-3">
      <div className="w-8 h-[2px] bg-indigo rounded-full" />
      <div>
        <p className="text-sm font-semibold text-white">{author}</p>
        <p className="text-xs text-slate-dim mt-0.5">{title}</p>
      </div>
    </div>
  </div>
);

export default function ActOneSection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden border-t border-slate-faint/20">
      {/* Background glow */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(79,70,229,0.1) 0%, transparent 70%)', filter: 'blur(60px)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Act label */}
        <div className="reveal flex items-center gap-4 mb-10">
          <div className="w-12 h-[2px] bg-indigo rounded-full" />
          <span className="text-[11px] uppercase tracking-[0.25em] text-indigo font-sans font-medium">Phase One</span>
        </div>

        {/* Section heading */}
        <div className="reveal max-w-3xl mb-14" data-delay="100">
          <h2 className="font-display text-4xl md:text-6xl text-white leading-tight mb-5">
            The Portfolio
            <span className="block font-light text-slate/70"> Nobody Watched.</span>
          </h2>
          <p className="text-slate-dim text-base md:text-lg font-light leading-relaxed">
            Every day, talented creators with extraordinary work watch their careers stall.
            Not from lack of skill — from reels that fail to capture attention in the first
            five seconds. The talent was there. The presentation was not.
          </p>
        </div>

        {/* Pull quotes grid — asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
          <PullQuoteCard {...pullQuotes[0]} large delay={0} />
          <div className="flex flex-col gap-5">
            <PullQuoteCard {...pullQuotes[1]} delay={150} />
            <PullQuoteCard {...pullQuotes[2]} delay={300} />
          </div>
        </div>

        {/* Stat bar */}
        <div className="reveal grid grid-cols-3 gap-px bg-slate-faint/20 border border-slate-faint/20 rounded-lg overflow-hidden" data-delay="200">
          {[
            { num: '78%', label: 'of creative reels lose viewers in the first 8 seconds' },
            { num: '4 sec', label: 'average attention span for unedited portfolios' },
            { num: '1 in 200', label: 'self-edited reels land freelance contracts' },
          ].map((s, i) => (
            <div key={i} className="bg-midnight-light/50 px-6 md:px-8 py-7 group hover:bg-indigo-dark/20 transition-colors duration-500">
              <p className="font-display text-3xl md:text-5xl text-indigo mb-2">{s.num}</p>
              <p className="text-slate-dim text-xs md:text-sm font-light leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}