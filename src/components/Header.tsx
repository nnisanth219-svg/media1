'use client';

import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-midnight/90 backdrop-blur-md border-b border-slate-faint/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            size={32}
            text="Frame"
            iconName="VideoCameraIcon"
            className="text-white"
          />
        </div>

        {/* Nav – minimal */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-dim">
          {[
            { label: 'Process', href: '#act-two' },
            { label: 'Showreels', href: '#act-three' },
            { label: 'Start Free', href: '#app-cta' },
          ]?.map((item) => (
            <a
              key={item?.label}
              href={item?.href}
              className="relative group hover:text-slate transition-colors duration-300 tracking-wide font-medium"
            >
              {item?.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-indigo group-hover:w-full transition-all duration-300 rounded-full" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#app-cta"
          className="btn-shimmer px-5 py-2.5 text-midnight font-semibold text-xs uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300 rounded-md"
        >
          Get Started
        </a>
      </div>
    </header>
  );
}