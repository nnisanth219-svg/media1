'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';

const steps = [
{
  num: '01',
  title: 'Footage Discovery',
  body: 'Upload your raw clips — from any camera, any project, any year. We analyze for your strongest moments: the perfect cut, the cinematic frame, the movement that makes viewers lean forward.',
  tag: 'Asset Review',
  img: "https://images.unsplash.com/photo-1603796846097-bee99e4a601f?w=800&q=80",
  imgAlt: 'Video editor organizing footage clips on timeline in editing software'
},
{
  num: '02',
  title: 'Narrative Structure',
  body: 'Our creative directors craft your story arc — pacing, rhythm, the precise moment to hold on a shot versus when to cut. A reel that builds momentum and ends with impact.',
  tag: 'Story Editing',
  img: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&q=80",
  imgAlt: 'Creative director reviewing storyboard with filmmaker in production office'
},
{
  num: '03',
  title: 'Visual Finishing',
  body: 'We apply color grade consistency, motion graphics, and audio design: the subtle glow of golden hour footage, the punch of commercial work, the elegance of documentary frames.',
  tag: 'Color & Motion',
  img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
  imgAlt: 'Colorist adjusting video color on professional grading monitor'
},
{
  num: '04',
  title: 'Delivery Ready',
  body: 'Reels exported in multiple formats — horizontal for websites, vertical for social, 4K for presentations. With title cards, contact slates, and platform-optimized compression.',
  tag: 'Export & Package',
  img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
  imgAlt: 'Multiple devices displaying video content on clean desk setup'
}];


export default function ActTwoSection() {
  return (
    <section id="act-two" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden border-t border-slate-faint/20">
      {/* Indigo glow right */}
      <div
        className="absolute top-1/3 right-0 w-[400px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(79,70,229,0.08) 0%, transparent 70%)', filter: 'blur(80px)' }} />

      <div className="max-w-7xl mx-auto">
        {/* Act label */}
        <div className="reveal flex items-center gap-4 mb-10">
          <div className="w-12 h-[2px] bg-indigo rounded-full" />
          <span className="text-[11px] uppercase tracking-[0.25em] text-indigo font-sans font-medium">Phase Two</span>
        </div>

        {/* Heading */}
        <div className="reveal max-w-3xl mb-16" data-delay="80">
          <h2 className="font-display text-4xl md:text-6xl text-white leading-tight mb-5">
            From Raw Clips
            <span className="block font-light text-slate/70">to Showreel Ready.</span>
          </h2>
          <p className="text-slate-dim text-base md:text-lg font-light leading-relaxed">
            Behind the scenes of how we transform scattered footage into a cohesive
            reel that opens conversations with studios, agencies, and clients.
          </p>
        </div>

        {/* Steps — alternating layout */}
        <div className="space-y-6 md:space-y-5">
          {steps?.map((step, i) =>
          <div
            key={step?.num}
            className={`reveal bento-card border border-slate-faint/30 bg-midnight-light/40 overflow-hidden grid grid-cols-1 md:grid-cols-2 rounded-xl ${i % 2 === 1 ? 'md:[direction:rtl]' : ''}`}
            data-delay={i * 120}>

              {/* Image */}
              <div className="relative h-60 md:h-auto overflow-hidden md:[direction:ltr]">
                <AppImage
                src={step?.img}
                alt={step?.imgAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700" />

                <div className="absolute inset-0 bg-gradient-to-r from-midnight-light/70 to-transparent" />
                {/* Step number overlay */}
                <div className="absolute bottom-4 left-4 md:[direction:ltr]">
                  <span
                  className="font-display text-6xl font-light leading-none"
                  style={{ color: 'rgba(79,70,229,0.4)' }}>

                    {step?.num}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-7 md:p-10 flex flex-col justify-center md:[direction:ltr]">
                <span className="inline-block text-[10px] uppercase tracking-[0.22em] text-teal border border-teal/30 px-3 py-1 mb-4 w-fit rounded-sm font-medium">
                  {step?.tag}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-white mb-3">{step?.title}</h3>
                <p className="text-slate-dim font-light leading-relaxed text-sm md:text-base">{step?.body}</p>
              </div>
            </div>
          )}
        </div>

        {/* Behind-the-scenes collage strip */}
        <div className="reveal mt-10 grid grid-cols-4 gap-3 h-36 md:h-48 overflow-hidden rounded-lg" data-delay="200">
          {[
            { src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&q=80", alt: 'Camera lens close-up with cinematic bokeh' },
            { src: "https://images.unsplash.com/photo-1542744094-3a31f272c490?w=400&q=80", alt: 'Video editing timeline with color grading panel' },
            { src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&q=80", alt: 'Motion designer at workstation with dual monitors' },
            { src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80", alt: 'Professional cinema camera on film set' }
          ].map((img: {src: string; alt: string}, i: number) => (
            <div key={i} className="relative overflow-hidden group rounded-lg">
              <AppImage
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-indigo-dark/25 group-hover:bg-transparent transition-colors duration-500" />
            </div>
          ))}
        </div>
        <p className="text-center text-slate-dim text-xs tracking-wider uppercase mt-3 opacity-50">
          Production moments from Frame Studio — 2022–2025
        </p>
      </div>
    </section>);

}