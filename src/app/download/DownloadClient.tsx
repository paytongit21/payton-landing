'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BRAND, ROUTES, STORE_URLS } from '@/lib/constants';

type Platform = 'detecting' | 'ios' | 'android' | 'desktop';

export default function DownloadClient() {
  const [platform, setPlatform] = useState<Platform>('detecting');
  const [redirectCountdown, setRedirectCountdown] = useState<number | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    const isAndroid = /Android/i.test(ua);
    const isIOS =
      /iPad|iPhone|iPod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (isIOS) {
      setPlatform('ios');
      setRedirectCountdown(4);
    } else if (isAndroid) {
      setPlatform('android');
      setRedirectCountdown(4);
    } else {
      setPlatform('desktop');
    }
  }, []);

  useEffect(() => {
    if (redirectCountdown === null) return;
    if (redirectCountdown <= 0) {
      if (platform === 'ios') window.location.assign(STORE_URLS.ios);
      if (platform === 'android') window.location.assign(STORE_URLS.android);
      return;
    }

    const timer = setTimeout(() => {
      setRedirectCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [redirectCountdown, platform]);

  const cancelAutoRedirect = () => setRedirectCountdown(null);

  return (
    <main className="min-h-[88vh] bg-[#09090B] text-white relative overflow-hidden flex items-center py-20">
      {/* Subtle Blue-Tinted Grid & Ambient Glow */}
      {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#0052FF14_1px,transparent_1px),linear-gradient(to_bottom,#0052FF14_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_65%,transparent_110%)]" /> */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -z-10 h-[400px] w-[560px] rounded-full bg-[#0052FF]/20 blur-[130px]" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 w-full">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/30 text-xs font-medium text-blue-200 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            <span>
              {platform === 'ios' && 'iOS detected'}
              {platform === 'android' && 'Android detected'}
              {(platform === 'desktop' || platform === 'detecting') &&
                'Available on iOS & Android'}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Download{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#0052FF]">
              {BRAND.name}
            </span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
            Convert BTC, USDT, USDC, ETH, and SOL to Naira with transparent rates and instant payouts to any Nigerian bank account.
          </p>
        </div>

        {/* Auto-Redirect Banner (Mobile Only) */}
        {redirectCountdown !== null && (platform === 'ios' || platform === 'android') && (
          <div className="max-w-lg mx-auto mb-8 p-4 rounded-2xl bg-[#0052FF]/15 border border-[#0052FF]/40 flex items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-blue-100">
              Opening {platform === 'ios' ? 'Apple App Store' : 'Google Play Store'} in{' '}
              <span className="font-mono font-bold text-white">{redirectCountdown}s</span>
            </p>
            <button
              type="button"
              onClick={cancelAutoRedirect}
              className="shrink-0 px-3 py-1.5 rounded-lg bg-[#09090B]/80 hover:bg-[#09090B] border border-[#0052FF]/40 text-xs font-medium text-blue-200 transition-colors"
            >
              Stay here
            </button>
          </div>
        )}

        {/* Main Card Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Store Selection Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Apple App Store */}
            <a
              href={STORE_URLS.ios}
              target="_blank"
              rel="noopener noreferrer"
              className={`group rounded-3xl p-7 border transition-all flex flex-col justify-between ${
                platform === 'ios'
                  ? 'bg-gradient-to-br from-[#0052FF] via-[#0046DD] to-[#0031A8] border-[#38BDF8]/40 shadow-[0_20px_50px_rgba(0,82,255,0.3)]'
                  : 'bg-[#0E121B] border-[#0052FF]/20 hover:border-[#0052FF]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                      platform === 'ios'
                        ? 'bg-white/15 text-white border border-white/20'
                        : 'bg-[#0052FF]/15 text-[#38BDF8] border border-[#0052FF]/30'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.34-.85 3.73-.7 1.61.14 2.8.72 3.63 1.93-3.06 1.83-2.52 5.92.51 7.23-.74 1.74-1.8 3.56-2.95 3.71zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                    </svg>
                  </div>
                  {platform === 'ios' && (
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold text-white">
                      Recommended
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-white mb-1.5">App Store</h2>
                <p
                  className={`text-sm mb-8 ${
                    platform === 'ios' ? 'text-blue-100/85' : 'text-zinc-400'
                  }`}
                >
                  For iPhone and iPad running iOS 15.0 or later.
                </p>
              </div>

              <div
                className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-center transition-colors ${
                  platform === 'ios'
                    ? 'bg-white text-[#0052FF] group-hover:bg-blue-50'
                    : 'bg-[#0052FF] text-white group-hover:bg-[#0045D8]'
                }`}
              >
                Download for iOS
              </div>
            </a>

            {/* Google Play Store */}
            <a
              href={STORE_URLS.android}
              target="_blank"
              rel="noopener noreferrer"
              className={`group rounded-3xl p-7 border transition-all flex flex-col justify-between ${
                platform === 'android'
                  ? 'bg-gradient-to-br from-[#0052FF] via-[#0046DD] to-[#0031A8] border-[#38BDF8]/40 shadow-[0_20px_50px_rgba(0,82,255,0.3)]'
                  : 'bg-[#0E121B] border-[#0052FF]/20 hover:border-[#0052FF]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                      platform === 'android'
                        ? 'bg-white/15 text-white border border-white/20'
                        : 'bg-[#0052FF]/15 text-[#38BDF8] border border-[#0052FF]/30'
                    }`}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.986 1.986 0 0 1-.585-1.415V3.23c0-.54.212-1.03.584-1.416zm11.139 11.14l3.142-3.14 2.655 1.53c1.07.616 1.07 1.617 0 2.234l-2.655 1.53-3.142-3.142-4.14-4.141 4.14 4.14zm-1.414 1.413l-8.583 8.584c.338.257.77.348 1.25.071l7.333-4.225 3.142-3.142-3.142-3.142zM4.734 2.14L12.068 6.36 8.925 9.5 4.734 2.14z" />
                    </svg>
                  </div>
                  {platform === 'android' && (
                    <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold text-white">
                      Recommended
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-white mb-1.5">Google Play</h2>
                <p
                  className={`text-sm mb-8 ${
                    platform === 'android' ? 'text-blue-100/85' : 'text-zinc-400'
                  }`}
                >
                  For Android devices running Android 8.0 or later.
                </p>
              </div>

              <div
                className={`w-full py-3.5 px-4 rounded-xl font-semibold text-sm text-center transition-colors ${
                  platform === 'android'
                    ? 'bg-white text-[#0052FF] group-hover:bg-blue-50'
                    : 'bg-[#09090B] border border-[#0052FF]/35 text-white group-hover:bg-[#0052FF]/15 group-hover:border-[#0052FF]/70'
                }`}
              >
                Download for Android
              </div>
            </a>
          </div>

          {/* Right Column: App Preview Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0E121B] border border-[#0052FF]/20 p-6 flex flex-col items-center justify-between overflow-hidden relative">
            <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#0052FF]/25 blur-[80px] pointer-events-none" />
            <div className="text-center mb-5 relative z-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-1">
                One Unified Wallet
              </p>
              <p className="text-sm text-zinc-400">
                Swap crypto, pay bills, and withdraw to your bank.
              </p>
            </div>
            <div className="relative w-[190px] h-[340px] rounded-[32px] overflow-hidden border border-[#0052FF]/35 shadow-[0_20px_45px_rgba(0,82,255,0.25)]">
              <Image
                src="/images/hero-dashboard.jpg"
                alt={`${BRAND.name} mobile app preview`}
                fill
                priority
                className="object-cover object-top"
                sizes="190px"
              />
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-10 text-center space-y-3">
          <p className="text-xs text-zinc-500">
            Protected by 4-digit transaction PIN, biometric lock, and ISO 27001 security controls.
          </p>
          <div>
            <Link
              href={ROUTES.home}
              className="text-xs font-medium text-zinc-400 hover:text-white underline underline-offset-4 transition-colors"
            >
              ← Return to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}