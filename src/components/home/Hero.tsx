'use client';

import { motion, type Variants } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { BRAND, ROUTES } from '@/lib/constants';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

export default function Hero() {
  return (
    <section className="relative w-full bg-white text-zinc-950 overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
        {/* --- Left Column: Direct Copy & Store CTAs --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          <motion.p
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-5"
          >
            Crypto to Naira, direct to your bank
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl font-bold tracking-tight text-zinc-950 leading-[1.04] mb-6"
          >
            Crypto to Naira,{' '}
            <span className="text-[#0052FF]">straight to your bank.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-zinc-600 leading-relaxed max-w-lg mb-9"
          >
            Send {BRAND.supportedAssets.join(', ')} from any wallet or exchange. Convert at transparent rates with zero leftover dust and receive Naira in seconds—no P2P merchants, no waiting.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto mb-10"
          >
            <Link
              href={ROUTES.download}
              className="flex items-center justify-center px-7 py-4 bg-[#0052FF] hover:bg-[#0045D8] text-white font-semibold text-sm rounded-xl transition-colors"
            >
              <svg className="w-5 h-5 mr-2.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.34-.85 3.73-.7 1.61.14 2.8.72 3.63 1.93-3.06 1.83-2.52 5.92.51 7.23-.74 1.74-1.8 3.56-2.95 3.71zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Download on iOS
            </Link>

            <Link
              href={ROUTES.download}
              className="flex items-center justify-center px-7 py-4 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-sm rounded-xl transition-colors"
            >
              <svg className="w-5 h-5 mr-2.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a1.986 1.986 0 0 1-.585-1.415V3.23c0-.54.212-1.03.584-1.416zm11.139 11.14l3.142-3.14 2.655 1.53c1.07.616 1.07 1.617 0 2.234l-2.655 1.53-3.142-3.142-4.14-4.141 4.14 4.14zm-1.414 1.413l-8.583 8.584c.338.257.77.348 1.25.071l7.333-4.225 3.142-3.142-3.142-3.142zM4.734 2.14L12.068 6.36 8.925 9.5 4.734 2.14z" />
              </svg>
              Get on Android
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-500"
          >
            <span>Works with every NIBSS bank</span>
            <span className="text-zinc-300">•</span>
            <span>Zero leftover dust</span>
            <span className="text-zinc-300">•</span>
            <span>PIN &amp; biometric security</span>
          </motion.div>
        </motion.div>

        {/* --- Right Column: Clean Product Showcase --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-6 relative flex justify-center lg:justify-end"
        >
          {/* Soft Blue-Tinted Backdrop Panel */}
          <div className="relative w-full max-w-[460px] rounded-[36px] bg-[#F4F7FF] border border-[#0052FF]/10 pt-10 px-8 pb-0 flex justify-center overflow-hidden">
            {/* Real App Screen */}
            <div className="relative w-[260px] sm:w-[285px] h-[490px] sm:h-[530px] rounded-t-[40px] overflow-hidden shadow-[0_24px_60px_rgba(0,82,255,0.16)] ring-1 ring-zinc-900/10 bg-white">
              <Image
                src="/images/hero-dashboard.jpg"
                alt={`${BRAND.name} mobile app dashboard`}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 640px) 260px, 285px"
              />
            </div>

            {/* Realistic NIBSS Credit Notification */}
            <div className="hidden sm:flex absolute left-5 bottom-8 bg-white/95 backdrop-blur-md border border-zinc-200/90 px-4 py-3 rounded-2xl shadow-[0_14px_34px_rgba(15,23,42,0.12)] items-center gap-3 z-20 max-w-[270px]">
              <div className="h-9 w-9 rounded-xl bg-[#0052FF] text-white flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-bold text-zinc-950 truncate">Bank Credit Alert</p>
                  <span className="text-[11px] text-zinc-400 shrink-0">now</span>
                </div>
                <p className="text-xs font-semibold text-emerald-600 font-mono mt-0.5">
                  +₦1,520,000.00
                </p>
                <p className="text-[11px] text-zinc-500 truncate">
                  From {BRAND.name} • Instant NIBSS
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}