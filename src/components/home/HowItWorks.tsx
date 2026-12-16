'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { BRAND, ROUTES } from '@/lib/constants';

const STEPS = [
  {
    number: '01',
    phase: 'Deposit',
    title: 'Copy your dedicated address',
    description:
      'Pick the asset you want to convert—BTC, USDT, USDC, ETH, or SOL—and copy your permanent Payton address. The supported network is shown clearly beside it so you never send on the wrong chain.',
    detail: 'Reusable address per coin',
  },
  {
    number: '02',
    phase: 'Convert',
    title: 'Send from any wallet or exchange',
    description:
      'Transfer from Binance, Bybit, Trust Wallet, MetaMask, or any external wallet. The moment the network confirms your deposit, your balance updates automatically with zero manual refreshing.',
    detail: 'Exact-balance conversion, zero dust',
  },
  {
    number: '03',
    phase: 'Payout',
    title: 'Receive Naira in your bank',
    description:
      'Skip P2P vendors, escrow chats, and payment delays. Withdraw directly to your linked Nigerian bank account over NIBSS instant transfer—or spend straight from your balance on everyday bills.',
    detail: 'Direct to any Nigerian bank',
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="w-full bg-white text-zinc-950 py-24 md:py-28"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-3">
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.08] text-zinc-950 mb-4"
            >
              Three steps from crypto{' '}
              <span className="text-[#0052FF]">to your bank.</span>
            </h2>
            <p className="text-base md:text-lg text-zinc-600 leading-relaxed">
              No order books, no P2P strangers, and no waiting for someone to click release.
            </p>
          </div>

          <Link
            href={ROUTES.download}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052FF] hover:text-[#0045D8] transition-colors shrink-0"
          >
            Start with {BRAND.name} <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Open 3-Column Progression (Hairlines, No Boxes) */}
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {STEPS.map((step, index) => (
            <motion.li
              key={step.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              className="group border-t border-zinc-200 pt-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-mono text-xs font-bold text-[#0052FF]">
                    {step.number}
                  </span>
                  <span className="h-px w-5 bg-zinc-300 group-hover:bg-[#0052FF] transition-colors" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {step.phase}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-zinc-950 mb-3">
                  {step.title}
                </h3>

                <p className="text-sm md:text-base text-zinc-600 leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <p className="text-xs font-medium text-zinc-500 pt-4 border-t border-zinc-100">
                {step.detail}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}