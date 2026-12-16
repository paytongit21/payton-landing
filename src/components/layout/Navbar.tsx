'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BRAND, ROUTES } from '@/lib/constants';

const NAV_LINKS = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Coins', href: '/#coins' },
  { label: 'About', href: ROUTES.about },
  { label: 'Contact', href: ROUTES.contact },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-zinc-200/80'
          : 'bg-white border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 md:h-[72px] flex items-center justify-between">
        {/* Brand */}
        <Link href={ROUTES.home} className="flex items-center gap-2.5 group">
        <Image
  src="/images/favicon.png"
  alt={`${BRAND.name} logo`}
  width={34}
  height={34}
  priority // keep on Navbar only
  className="rounded-xl"
/>
          <span className="text-lg font-bold tracking-tight text-zinc-950">
            {BRAND.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active ? 'text-[#0052FF]' : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href={ROUTES.download}
            aria-label="Download via QR or App Store"
            className="p-2.5 rounded-xl border border-zinc-200 text-zinc-700 hover:text-[#0052FF] hover:border-[#0052FF]/40 transition-colors"
            title="Get the app"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.8}
                d="M3 3h6v6H3V3zm12 0h6v6h-6V3zM3 15h6v6H3v-6zm12 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-4 4h2v2h-2v-2zm4 0h2v2h-2v-2zm-2-2h2v2h-2v-2z"
              />
            </svg>
          </Link>

          <Link
            href={ROUTES.download}
            className="px-4 py-2.5 rounded-xl bg-[#0052FF] hover:bg-[#0045D8] text-white text-sm font-semibold transition-colors"
          >
            Get the app
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden p-2 rounded-xl border border-zinc-200 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50 transition-colors"
        >
          {mobileOpen ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-white border-b border-zinc-200 px-6 py-5 space-y-4"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-medium py-1.5 transition-colors ${
                    active ? 'text-[#0052FF]' : 'text-zinc-700 hover:text-zinc-950'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-zinc-100">
            <Link
              href={ROUTES.download}
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-xl bg-[#0052FF] hover:bg-[#0045D8] text-white text-sm font-semibold transition-colors"
            >
              Download {BRAND.name}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}