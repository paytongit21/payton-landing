import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND, CONTACT, ROUTES } from '@/lib/constants';

export const metadata: Metadata = {
  title: `Privacy Policy | ${BRAND.name}`,
  description: `How ${BRAND.legalName} collects, uses, protects, and retains personal, verification, and transaction data across ${BRAND.name}.`,
};

const POLICY_SECTIONS = [
  {
    id: 'data-collected',
    code: '01',
    title: 'Information We Collect',
    paragraphs: [
      'We collect account and contact details you provide—such as your name, email address, phone number, and support messages—along with verification records required for KYC and fraud prevention.',
      `When you use ${BRAND.name}, our systems also process wallet activity, swap and withdrawal records, bank transfer references, device and browser metadata, IP addresses, and operational logs needed to keep balances and sessions accurate.`,
    ],
  },
  {
    id: 'how-we-use-data',
    code: '02',
    title: 'How We Use Your Information',
    paragraphs: [
      'We use your information to operate accounts, execute crypto conversions and Naira settlements, power real-time balance updates, deliver utility payments, and provide customer support.',
      'We also process data to maintain security, detect suspicious or fraudulent activity, enforce our Terms, monitor system reliability, and satisfy legal, accounting, and regulatory obligations.',
    ],
  },
  {
    id: 'sharing-processors',
    code: '03',
    title: 'Disclosure & Infrastructure Partners',
    paragraphs: [
      'We do not sell your personal information. We share data only with vetted service providers and financial partners necessary to deliver our services—such as licensed Nigerian banking and payment rails, identity verification providers, cloud hosting, and communications infrastructure—under strict confidentiality and security controls.',
      'We may also disclose information when required by valid legal process, law enforcement requests, or regulatory authorities, or in connection with a corporate restructuring.',
    ],
  },
  {
    id: 'security-retention',
    code: '04',
    title: 'Security Safeguards & Data Retention',
    paragraphs: [
      `${BRAND.name} applies technical and organizational safeguards aligned with ISO 27001 information security principles, including encryption in transit, access controls, authenticated API sessions, and transaction PIN verification.`,
      'We retain personal and transaction records only for as long as needed to provide our services, resolve disputes, maintain auditability, and comply with Nigerian financial and data protection retention rules.',
    ],
  },
  {
    id: 'your-rights',
    code: '05',
    title: 'Your Privacy Rights & Contact',
    paragraphs: [
      'Subject to legal and compliance retention requirements, you may request access to, correction of, or deletion of eligible personal information associated with your account, or withdraw optional marketing consent where applicable.',
      `To exercise your privacy rights or ask data protection questions, reach ${BRAND.legalName} at ${CONTACT.supportEmail} or ${CONTACT.phoneDisplay}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-zinc-900 pt-24 pb-16">
        {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#0052FF14_1px,transparent_1px),linear-gradient(to_bottom,#0052FF14_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_65%,transparent_110%)]" /> */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -z-10 h-[360px] w-[520px] rounded-full bg-[#0052FF]/20 blur-[130px]" />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/30 text-xs font-medium text-blue-200 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            <span>Data & Privacy</span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl mb-6">
            How {BRAND.name} handles personal details, verification records, transaction logs, and security controls across our platform.
          </p>
          <p className="font-mono text-xs text-zinc-500">
            Last updated: November 2026 &nbsp;•&nbsp; Controller: {BRAND.legalName}
          </p>
        </div>
      </section>

      {/* Content + Jump Links */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6 space-y-10">
          <nav
            aria-label="Privacy Policy Sections"
            className="rounded-2xl bg-[#0E121B] border border-[#0052FF]/20 p-5 flex flex-wrap gap-2"
          >
            {POLICY_SECTIONS.map((sec) => (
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

          <div className="space-y-6">
            {POLICY_SECTIONS.map((sec) => (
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

          <div className="rounded-2xl bg-[#0E121B]/80 border border-[#0052FF]/20 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-zinc-400">
            <p>
              Privacy requests or inquiries: email{' '}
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
              <Link href={ROUTES.terms} className="text-[#38BDF8] hover:underline">
                Terms & Conditions →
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