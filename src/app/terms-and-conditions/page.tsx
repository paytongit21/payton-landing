import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, CONTACT, ROUTES } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Terms and Conditions | ${BRAND.name}`,
  description: `Terms and conditions governing use of ${BRAND.name} digital asset conversion, wallet services, and Naira settlement rails operated by ${BRAND.legalName}.`,
};

const SECTIONS = [
  {
    id: 'acceptance',
    code: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      `These Terms and Conditions ("Terms") govern access to and use of the ${BRAND.name} mobile applications, web properties, and related settlement services operated by ${BRAND.legalName} ("${BRAND.name}", "we", "our", or "us").`,
      `By creating an account, connecting a wallet, or executing a transaction on ${BRAND.name}, you confirm that you have legal capacity to enter into a binding agreement and agree to comply with these Terms and applicable Nigerian laws.`,
    ],
  },
  {
    id: 'eligibility-kyc',
    code: '02',
    title: 'Eligibility & Identity Verification (KYC)',
    paragraphs: [
      `You must meet applicable age and legal requirements in your jurisdiction to use ${BRAND.name}. Fiat Naira funding, bank withdrawals, and higher transaction limits require identity verification and compliance checks.`,
      `You agree to provide accurate, current, and complete information during onboarding and promptly update your profile if your details change. ${BRAND.name} may request additional verification or suspend access where account information appears incomplete, inaccurate, or high-risk.`,
    ],
  },
  {
    id: 'rates-settlement',
    code: '03',
    title: 'Market Rates, Execution & Settlement Rails',
    paragraphs: [
      'Digital asset prices and Naira conversion rates fluctuate continuously. Final execution rates, applicable platform or network fees, and estimated settlement amounts are presented prior to confirmation.',
      `Blockchain transfers depend on external network confirmations, congestion, and gas or miner conditions outside ${BRAND.name}’s direct control. Naira deposits, bank withdrawals, and utility bill settlements rely on licensed Nigerian banking and payment partners and may experience delays due to partner downtime, bank clearing windows, or compliance holds.`,
    ],
  },
  {
    id: 'account-security',
    code: '04',
    title: 'Account Security, PINs & Prohibited Activity',
    paragraphs: [
      'You are responsible for safeguarding your login credentials, device access, session tokens, and 4-digit transaction PIN. Any action authorized using your verified credentials or transaction PIN may be treated as initiated by you.',
      `You must not use ${BRAND.name} for money laundering, terrorist financing, fraud, sanction evasion, unauthorized automated scraping, market abuse, or unlawful transactions. Always verify recipient wallet addresses and bank account details before confirming a transfer; irreversible blockchain or bank transfers cannot be recalled once settled.`,
    ],
  },
  {
    id: 'liability-disputes',
    code: '05',
    title: 'Limitation of Liability, Suspension & Governing Law',
    paragraphs: [
      `To the fullest extent permitted by law, ${BRAND.name} provides its services on an "as is" and "as available" basis and is not liable for indirect or consequential losses, third-party blockchain or banking outages, or market volatility.`,
      `${BRAND.name} may restrict, suspend, or close accounts where required by law, security risk, suspected fraud, or breach of these Terms. These Terms are governed by the laws of the Federal Republic of Nigeria, and support inquiries can be directed to ${CONTACT.supportEmail} or ${CONTACT.phoneDisplay}.`,
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-zinc-900 pt-24 pb-16">
        {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#0052FF14_1px,transparent_1px),linear-gradient(to_bottom,#0052FF14_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_65%,transparent_110%)]" /> */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -z-10 h-[360px] w-[520px] rounded-full bg-[#0052FF]/20 blur-[130px]" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/30 text-xs font-medium text-blue-200 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            <span>Legal & Compliance</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Terms and Conditions
          </h1>
          <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl mb-6">
            Rules governing account usage, crypto-to-Naira conversions, bank payouts, and platform responsibilities on {BRAND.name}.
          </p>
          <p className="font-mono text-xs text-zinc-500">
            Effective date: November 2026 &nbsp;•&nbsp; Entity: {BRAND.legalName}
          </p>
        </div>
      </section>

      {/* Content + Jump Links */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          {/* Quick Index */}
          <nav
            aria-label="Terms Sections"
            className="rounded-2xl bg-[#0E121B] border border-[#0052FF]/20 p-5 flex flex-wrap gap-2"
          >
            {SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3 py-1.5 rounded-lg bg-[#09090B] hover:bg-[#0052FF]/15 border border-zinc-800 hover:border-[#0052FF]/40 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
              >
                <span className="font-mono text-[#38BDF8] mr-1.5">{sec.code}.</span>
                {sec.title}
              </a>
            ))}
          </nav>

          {/* Clauses */}
          <div className="space-y-6">
            {SECTIONS.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 rounded-3xl bg-[#0E121B] border border-[#0052FF]/20 p-7 md:p-9 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#0052FF]/15 border border-[#0052FF]/30 text-[#38BDF8]">
                    {sec.code}
                  </span>
                  <h2 className="text-xl md:text-2xl font-bold text-white">
                    {sec.title}
                  </h2>
                </div>
                {sec.paragraphs.map((text, idx) => (
                  <p key={idx} className="text-sm md:text-base text-zinc-400 leading-relaxed">
                    {text}
                  </p>
                ))}
              </article>
            ))}
          </div>

          {/* Footer Cross-Link */}
          <div className="rounded-2xl bg-[#0E121B]/80 border border-[#0052FF]/20 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-zinc-400">
            <p>
              Questions about these terms? Contact{' '}
              <a
                href={CONTACT.mailtoUrl}
                className="font-mono text-white hover:text-[#38BDF8] transition-colors"
              >
                {CONTACT.supportEmail}
              </a>{' '}
              or call{' '}
              <a
                href={CONTACT.telUrl}
                className="font-mono text-white hover:text-[#38BDF8] transition-colors"
              >
                {CONTACT.phoneDisplay}
              </a>
              .
            </p>
            <div className="flex items-center gap-5 text-xs font-medium shrink-0">
              <Link href={ROUTES.privacy} className="text-[#38BDF8] hover:underline">
                Privacy Policy →
              </Link>
              <Link href={ROUTES.home} className="text-zinc-300 hover:text-white transition-colors">
                Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}