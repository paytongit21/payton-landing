'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND, CONTACT, ROUTES } from '@/lib/constants';

type FaqItem = {
  id: string;
  q: string;
  a: string;
};

const FAQS: FaqItem[] = [
  {
    id: 'payout-speed',
    q: `How fast does ${BRAND.name} pay out to my bank?`,
    a: `As soon as the blockchain network confirms your deposit, your Naira balance updates automatically. If auto-settlement is enabled, the transfer goes straight to your linked Nigerian bank account via NIBSS instant transfer within seconds.`,
  },
  {
    id: 'supported-banks',
    q: `Which Nigerian banks does ${BRAND.name} pay into?`,
    a: `${BRAND.name} pays into every bank and mobile money operator on the NIBSS network. Whether you bank with GTBank, Zenith, Access, UBA, Opay, Moniepoint, Kuda, or PalmPay, your payout routes directly to your account.`,
  },
  {
    id: 'coins-and-networks',
    q: 'Which coins and networks do you support?',
    a: `We support ${BRAND.supportedAssets.join(', ')} across major networks including Bitcoin, TRC20, ERC20, BEP20, Solana, and Base. Always check the network label next to your deposit address before sending.`,
  },
  {
    id: 'zero-dust',
    q: 'What does zero leftover dust mean?',
    a: 'Every conversion is calculated to the exact decimal so you can sell your full balance without leaving tiny, unspendable fractions sitting idle in your wallet.',
  },
  {
    id: 'kyc-verification',
    q: 'Do I need to verify my identity (KYC)?',
    a: 'Yes. To comply with Nigerian financial regulations and protect accounts against unauthorized activity, identity verification is required before withdrawing Naira to a bank account.',
  },
  {
    id: 'security-pin',
    q: 'How are my account and withdrawals protected?',
    a: `Withdrawals and sensitive actions require a 4-digit transaction PIN and device security controls. ${BRAND.name} support will never ask for your PIN, password, or recovery phrase.`,
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full py-24 md:py-28 bg-[#F8FAFC] text-zinc-950 border-t border-zinc-200/80"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Sticky Editorial Intro */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF]">
            Questions &amp; Answers
          </p>
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 leading-[1.12]"
          >
            Everything you might ask.
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            Straight answers on Naira bank payouts, supported networks, identity verification, and account safety.
          </p>
          <div className="pt-2 text-sm text-zinc-600">
            Still have a question?{' '}
            <Link
              href={ROUTES.contact}
              className="font-semibold text-[#0052FF] hover:underline"
            >
              Talk to our team
            </Link>{' '}
            or email{' '}
            <a
              href={CONTACT.mailtoUrl}
              className="font-mono text-xs font-medium text-zinc-900 hover:text-[#0052FF] transition-colors"
            >
              {CONTACT.supportEmail}
            </a>
            .
          </div>
        </div>

        {/* Right Column: Clean Hairline Accordion */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200/90 divide-y divide-zinc-200/80 px-6 md:px-8">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div key={faq.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full text-left py-5 flex items-center justify-between gap-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0052FF] rounded-lg"
                  >
                    <span
                      className={`text-base font-semibold transition-colors ${
                        isOpen
                          ? 'text-[#0052FF]'
                          : 'text-zinc-950 group-hover:text-[#0052FF]'
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-7 w-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'border-[#0052FF] bg-[#0052FF] text-white'
                          : 'border-zinc-200 text-zinc-600 group-hover:border-[#0052FF]/40 group-hover:text-[#0052FF]'
                      }`}
                    >
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.2}
                          d="M12 5v14M5 12h14"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pr-10 text-sm md:text-base text-zinc-600 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}