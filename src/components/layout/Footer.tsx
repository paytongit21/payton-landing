import Image from 'next/image';
import Link from 'next/link';
import { BRAND, CONTACT, ROUTES } from '@/lib/constants';

const PRODUCT_LINKS = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Supported coins', href: '/#coins' },
  { label: 'Compare', href: '/#compare' },
  { label: 'FAQ', href: '/#faq' },
];

const COMPANY_LINKS = [
  { label: `About ${BRAND.name}`, href: ROUTES.about },
  { label: 'Download App', href: ROUTES.download },
  { label: 'Contact Support', href: ROUTES.contact },
];

const LEGAL_LINKS = [
  { label: 'Terms and Conditions', href: ROUTES.terms },
  { label: 'Privacy Policy', href: ROUTES.privacy },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white text-zinc-600 border-t border-zinc-200/80">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-12">
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-5 space-y-4 lg:pr-8">
            <Link href={ROUTES.home} className="inline-flex items-center gap-2.5">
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

            <p className="text-sm text-zinc-600 leading-relaxed max-w-sm">
              {BRAND.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-700">
              <a
                href={CONTACT.mailtoUrl}
                className="font-mono hover:text-[#0052FF] transition-colors"
              >
                {CONTACT.supportEmail}
              </a>
              <span aria-hidden="true" className="text-zinc-300">
                •
              </span>
              <a
                href={CONTACT.telUrl}
                className="font-mono hover:text-[#0052FF] transition-colors"
              >
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-zinc-600 hover:text-[#0052FF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-zinc-600 hover:text-[#0052FF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Security */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-950">
              Legal &amp; Security
            </h3>
            <ul className="space-y-2.5 text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-zinc-600 hover:text-[#0052FF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="pt-2 text-xs text-zinc-500 leading-relaxed">
              ISO 27001 aligned security controls, 4-digit transaction PIN, and biometric protection.
            </p>
          </div>
        </div>

        {/* Regulatory & Settlement Disclosure */}
        <div className="py-7 border-t border-zinc-200/80">
          <p className="text-xs text-zinc-500 leading-relaxed">
            <strong className="font-semibold text-zinc-700">
              {BRAND.name} is a digital asset conversion and wallet platform operated by {BRAND.legalName}, not a commercial bank.
            </strong>{' '}
            Naira payouts, bank transfers, and utility bill settlements are processed through licensed Nigerian banking and payment partners. Digital asset values fluctuate continuously; the Naira amount you receive is determined by the live rate at confirmation. Only send digital assets you own to the deposit address displayed inside your verified {BRAND.name} app.
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 {BRAND.legalName}. All rights reserved.</p>
          <p className="font-mono text-zinc-500">
            {BRAND.fiatCurrency} • {BRAND.supportedAssets.join(' • ')}
          </p>
        </div>
      </div>
    </footer>
  );
}