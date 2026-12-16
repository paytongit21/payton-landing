'use client';

import { motion } from 'framer-motion';
import { BRAND } from '@/lib/constants';

type TestimonialItem = {
  quote: string;
  author: string;
  role: string;
  location: string;
  useCase: string;
  initials: string;
};

const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: `Converting USDT and BTC into Naira used to mean waiting on peer-to-peer merchants and hoping nothing got delayed. ${BRAND.name} settles straight to my bank account in seconds with clear rates.`,
    author: 'Emeka O.',
    role: 'Financial Analyst',
    location: 'Lagos',
    useCase: 'Direct Bank Payouts',
    initials: 'EO',
  },
  {
    quote:
      'When I convert smaller SOL and ETH balances into Naira or pay utility bills, it clears immediately and down to the exact decimal. No leftover dust and no guessing if a transfer went through.',
    author: 'Amina B.',
    role: 'Product Designer',
    location: 'Abuja',
    useCase: 'Exact Conversions',
    initials: 'AB',
  },
  {
    quote:
      'Instant balance updates and PIN-protected withdrawals make it easy to move between crypto and Naira for day-to-day business expenses without worrying about counterparty risk.',
    author: 'Tunde A.',
    role: 'Operations Lead',
    location: 'Enugu',
    useCase: 'Business Settlements',
    initials: 'TA',
  },
];

export default function Testimonials() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="w-full py-24 md:py-28 bg-white text-zinc-950 border-t border-zinc-200/80"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-3">
            Customer Stories
          </p>
          <h2
            id="testimonials-heading"
            className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 mb-4"
          >
            Trusted across <span className="text-[#0052FF]">Nigeria.</span>
          </h2>
          <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
            Used by freelancers, remote earners, and business operators who need reliable crypto-to-Naira settlements without P2P friction.
          </p>
        </div>

        {/* Open 3-Column Editorial Grid (Hairlines, No Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {TESTIMONIALS.map((item, index) => (
            <motion.article
              key={`${item.author}-${index}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
              className="border-t border-zinc-200 pt-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-xs font-semibold text-[#0052FF]">
                    {item.useCase}
                  </span>
                  <span className="text-xs text-zinc-500">{item.location}</span>
                </div>

                <blockquote className="text-zinc-700 text-sm md:text-base leading-relaxed mb-8">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="pt-5 border-t border-zinc-100 flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="h-10 w-10 rounded-full bg-[#F4F7FF] border border-[#0052FF]/15 flex items-center justify-center font-mono text-xs font-semibold text-[#0052FF] shrink-0"
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-950">{item.author}</p>
                  <p className="text-xs text-zinc-500">
                    {item.role} • {item.location}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}