'use client';

import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import ActOneSection from './components/ActOneSection';
import ActTwoSection from './components/ActTwoSection';
import ActThreeSection from './components/ActThreeSection';
import AppCtaSection from './components/AppCtaSection';
import StickyBar from './components/StickyBar';

export default function HomePage() {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyBar(window.scrollY > window.innerHeight * 0.85);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const delay = (e.target as HTMLElement).dataset.delay || '0';
            setTimeout(() => e.target.classList.add('visible'), parseInt(delay));
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className="bg-midnight min-h-screen overflow-x-hidden">
      <Header />
      <HeroSection />
      <ActOneSection />
      <ActTwoSection />
      <ActThreeSection />
      <AppCtaSection />
      <Footer />
      <StickyBar visible={showStickyBar} />
    </main>
  );
}