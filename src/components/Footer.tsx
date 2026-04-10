import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const year = new Date()?.getFullYear();

  return (
    <footer className="border-t border-slate-faint/20 bg-midnight px-6 md:px-12 py-14 pb-24 md:pb-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <AppLogo
          size={28}
          text="Frame"
          iconName="VideoCameraIcon"
          className="text-slate-dim"
        />

        {/* Links */}
        <div className="flex items-center gap-6 text-sm text-slate-dim">
          {['Process', 'Showreels', 'Pricing', 'Privacy', 'Terms']?.map((link, i) => (
            <React.Fragment key={link}>
              {i > 0 && <span className="text-slate-faint opacity-40">·</span>}
              <a
                href="#"
                className="hover:text-slate transition-colors duration-300 font-medium"
              >
                {link}
              </a>
            </React.Fragment>
          ))}
        </div>

        {/* Social + copyright */}
        <div className="flex items-center gap-5">
          {[
            { label: 'Twitter', icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-12.7 12.5S1.2 2.9 8.3 1.7c.9.1 1.9 3.2 2.3 4.1 1.7-1 3.5-1.2 5.1-.3L22 4Z"/></svg>
            )},
            { label: 'LinkedIn', icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            )},
          ]?.map((s) => (
            <a
              key={s?.label}
              href="#"
              aria-label={s?.label}
              className="text-slate-faint hover:text-teal transition-colors duration-300"
            >
              {s?.icon}
            </a>
          ))}
          <span className="text-slate-faint text-xs">© {year} Frame Studio</span>
        </div>
      </div>
    </footer>
  );
}