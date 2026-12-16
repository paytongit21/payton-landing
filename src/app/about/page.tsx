import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, ROUTES } from '@/lib/constants';

export const metadata: Metadata = {
  title: `About ${BRAND.name} | Instant Crypto-to-Naira Settlement`,
  description: `Operated in Nigeria by ${BRAND.legalName}. Learn how ${BRAND.name} delivers direct Naira bank payouts, transparent rates, and instant balance updates.`,
};

const METRICS = [
  { label: 'Bank Settlement', value: 'Instant', note: 'Direct to Nigerian banks' },
  { label: 'Pricing Model', value: 'Zero Dust', note: 'Convert exact balances' },
  {
    label: 'Supported Assets',
    value: `${BRAND.supportedAssets.length} Core`,
    note: BRAND.supportedAssets.join(', '),
  },
  { label: 'Support Desk', value: '24/7', note: 'Direct human assistance' },
];

const PLATFORM_PILLARS = [
  {
    index: '01',
    title: 'Real-Time Balance Updates',
    description: `No manual refreshing or guessing when a deposit will clear. The moment the network confirms your transfer, your ${BRAND.name} balance reflects it immediately.`,
  },
  {
    index: '02',
    title: 'Direct Bank Payouts',
    description:
      'Crypto is only useful when you can spend it. Through regulated Nigerian banking rails, your Naira withdrawals settle directly to your account—without P2P delays or third-party risk.',
  },
  {
    index: '03',
    title: 'Exact-Balance Conversions',
    description: `Every swap across ${BRAND.supportedAssets.join(', ')} is calculated to the final decimal. Liquidate your full balance without leaving unspendable fractions behind.`,
  },
];

const SECURITY_STANDARDS = [
  {
    label: 'Account Protection',
    title: 'PIN & Hardware Controls',
    detail:
      'Every withdrawal is gated by a mandatory 4-digit transaction PIN, biometric lock support, and encrypted session management so your funds stay strictly under your control.',
  },
  {
    label: 'Fiat Infrastructure',
    title: 'Regulated Settlement Rails',
    detail:
      'We settle exclusively through licensed Nigerian financial channels, ensuring transparent conversion rates and reliable NIBSS bank transfers.',
  },
  {
    label: 'Identity & Compliance',
    title: 'Verified Onboarding (KYC)',
    detail: `Operated by ${BRAND.legalName}, our tiered identity verification keeps bad actors off the platform and prevents unnecessary holds on legitimate transfers.`,
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* --- Hero Section --- */}
      <section className="w-full bg-white pt-16 pb-20 md:pt-24 md:pb-24 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-5">
            About {BRAND.name}
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.06] text-zinc-950 max-w-3xl mb-6">
            A cleaner way to convert{' '}
            <span className="text-[#0052FF]">crypto to Naira.</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-600 max-w-2xl leading-relaxed mb-16">
            {BRAND.name} is a Nigerian digital asset platform built to remove the friction, delays, and counterparty risk between holding cryptocurrency and spending Naira in the real world.
          </p>

          {/* Open Hairline Metric Strip */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-8 pt-10 border-t border-zinc-200">
            {METRICS.map((item) => (
              <div key={item.label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                  {item.label}
                </dt>
                <dd className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 mb-1">
                  {item.value}
                </dd>
                <p className="text-xs text-zinc-500">{item.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* --- Mission Section --- */}
      <section className="w-full bg-[#F8FAFC] py-20 md:py-24 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-3">
              Our Mission
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 leading-[1.12]">
              Why we built {BRAND.name}.
            </h2>
          </div>

          <div className="md:col-span-7 space-y-5 text-zinc-600 text-base md:text-lg leading-relaxed">
            <p>
              For freelancers, remote workers, and businesses in Nigeria, turning crypto into spendable Naira has usually meant dealing with unreliable peer-to-peer merchants, unclear spreads, and slow bank transfers.
            </p>
            <p>
              We built {BRAND.name} to replace that friction with direct infrastructure. By pairing transparent rates with instant local bank payouts, you can receive crypto, convert to Naira, pay everyday bills, or withdraw to any Nigerian bank account from one place.
            </p>
          </div>
        </div>
      </section>

      {/* --- Platform Pillars --- */}
      <section className="w-full bg-white py-20 md:py-28 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-3">
              The Platform
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950">
              Built for speed and reliability.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
            {PLATFORM_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-t border-zinc-200 pt-7 space-y-3"
              >
                <span className="block font-mono text-xs font-bold text-[#0052FF]">
                  {pillar.index}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950">
                  {pillar.title}
                </h3>
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Security & Compliance --- */}
      <section className="w-full bg-[#F8FAFC] py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-3">
              Security &amp; Compliance
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 mb-4">
              Your funds, strictly protected.
            </h2>
            <p className="text-base md:text-lg text-zinc-600 leading-relaxed">
              Fast settlements mean nothing without account integrity. Every layer of {BRAND.name} is designed to safeguard your balance and personal data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
            {SECURITY_STANDARDS.map((item) => (
              <div
                key={item.label}
                className="border-t border-zinc-200 pt-7 space-y-3"
              >
                <p className="text-xs font-semibold text-[#0052FF]">
                  {item.label}
                </p>
                <h3 className="text-xl font-bold tracking-tight text-zinc-950">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-zinc-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Full-Width Payton Blue CTA Band --- */}
      <section className="w-full bg-[#0052FF] text-white py-20 md:py-24">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.1] mb-3">
              Start converting with {BRAND.name}.
            </h2>
            <p className="text-blue-100 text-base md:text-lg leading-relaxed">
              Download the app on iOS or Android to convert crypto to Naira, pay local bills, and withdraw directly to your bank.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href={ROUTES.download}
              className="px-7 py-4 rounded-xl bg-white hover:bg-blue-50 text-[#0052FF] font-semibold text-sm transition-colors"
            >
              Download App
            </Link>
            <Link
              href={ROUTES.contact}
              className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors"
            >
              Contact Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}