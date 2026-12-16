import Link from 'next/link';
import Hero from '@/components/home/Hero';
import LiveTicker from '@/components/home/LiveTicker';
import HowItWorks from '@/components/home/HowItWorks';
import BentoFeatures from '@/components/home/BentoFeatures';
import ComparisonTable from '@/components/home/ComparisonTable';
import Testimonials from '@/components/home/Testimonials';
import FaqSection from '@/components/home/FaqSection';
import { BRAND, ROUTES } from '@/lib/constants';

const NIGERIAN_BANKS = [
  'GTBank',
  'Opay',
  'Kuda',
  'Access Bank',
  'Zenith Bank',
  'UBA',
  'Moniepoint',
  'PalmPay',
  'First Bank',
  'Stanbic IBTC',
  'Fidelity',
  'Wema Bank',
];

const SUPPORTED_COINS = [
  { name: 'Bitcoin', symbol: 'BTC', networks: 'Bitcoin network' },
  { name: 'Tether', symbol: 'USDT', networks: 'TRC20, ERC20, BEP20, Solana' },
  { name: 'USD Coin', symbol: 'USDC', networks: 'ERC20, Solana, BEP20, Base' },
  { name: 'Ethereum', symbol: 'ETH', networks: 'ERC20, Base' },
  { name: 'Solana', symbol: 'SOL', networks: 'Solana network' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Live Market Rates Ticker */}
      <LiveTicker />

      {/* 3. Nigerian Banks Strip */}
      <section
        id="banks"
        aria-labelledby="banks-heading"
        className="w-full bg-[#F8FAFC] border-y border-zinc-200/80 py-16 md:py-20"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-xl mb-10">
            <h2
              id="banks-heading"
              className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 mb-2"
            >
              Pays into every bank in Nigeria.
            </h2>
            <p className="text-base text-zinc-600">
              If your account receives normal NIBSS instant transfers, {BRAND.name} pays into it.
            </p>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {NIGERIAN_BANKS.map((bank) => (
              <li
                key={bank}
                className="px-4 py-3.5 rounded-xl bg-white border border-zinc-200/90 text-sm font-semibold text-zinc-800 text-center"
              >
                {bank}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. How It Works */}
      <div id="how-it-works">
        <HowItWorks />
      </div>

      {/* 5. Core Features (Open Editorial Layout) */}
      <BentoFeatures />

      {/* 6. Supported Coins */}
      <section
        id="coins"
        aria-labelledby="coins-heading"
        className="w-full bg-[#F8FAFC] border-t border-zinc-200/80 py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0052FF] mb-3">
              Supported Assets
            </p>
            <h2
              id="coins-heading"
              className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 mb-3"
            >
              Five core coins. One destination: your bank.
            </h2>
            <p className="text-base text-zinc-600 leading-relaxed">
              Every asset converts down to the exact decimal with transparent rates before you confirm.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-zinc-200/90 divide-y divide-zinc-200/80 overflow-hidden">
            {SUPPORTED_COINS.map((coin) => (
              <div
                key={coin.symbol}
                className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[#F8FAFC] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-[#0052FF]/10 text-[#0052FF] font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {coin.symbol}
                  </span>
                  <div>
                    <p className="text-base font-bold text-zinc-950">{coin.name}</p>
                    <p className="text-xs text-zinc-500">{coin.networks}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-zinc-600">Direct NGN payout</span>
                  <Link
                    href={ROUTES.download}
                    className="font-semibold text-[#0052FF] hover:underline"
                  >
                    Convert →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Comparison Table */}
      <div id="compare">
        <ComparisonTable />
      </div>

      {/* 8. Testimonials */}
      <Testimonials />

      {/* 9. FAQ */}
      <div id="faq">
        <FaqSection />
      </div>

      {/* 10. Final Full-Width Payton Blue CTA */}
      <section
        aria-labelledby="final-cta-heading"
        className="w-full bg-[#0052FF] text-white py-20 md:py-24"
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="max-w-xl">
            <h2
              id="final-cta-heading"
              className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.08] mb-4"
            >
              Your Naira is one transfer away.
            </h2>
            <p className="text-blue-100 text-base md:text-lg leading-relaxed">
              Free on iOS and Android. Verify your account in minutes and start converting crypto straight to your Nigerian bank.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <Link
              href={ROUTES.download}
              className="px-7 py-4 rounded-xl bg-white hover:bg-blue-50 text-[#0052FF] font-semibold text-sm text-center transition-colors"
            >
              Download on iOS
            </Link>
            <Link
              href={ROUTES.download}
              className="px-7 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm text-center transition-colors"
            >
              Get on Android
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}