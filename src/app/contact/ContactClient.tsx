'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { API_ENDPOINTS, BRAND, CONTACT, ROUTES, WHATSAPP_URLS } from '@/lib/constants';

type InquiryTopic =
  | 'Support & Transfers'
  | 'KYC & Compliance'
  | 'API & Partnerships'
  | 'General Inquiry';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'error';

const TOPICS: InquiryTopic[] = [
  'Support & Transfers',
  'KYC & Compliance',
  'API & Partnerships',
  'General Inquiry',
];

export default function ContactClient() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [topic, setTopic] = useState<InquiryTopic>('Support & Transfers');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [errorText, setErrorText] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorText('');

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorText('Please complete your name, email address, and message.');
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch(API_ENDPOINTS.contact, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          fullName: fullName.trim(),
          email: email.trim(),
          referenceId: referenceId.trim() || undefined,
          message: message.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error('Request failed');
      }

      setStatus('sent');
      setFullName('');
      setEmail('');
      setReferenceId('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorText(
        `We couldn't submit your message right now. Please reach us directly at ${CONTACT.supportEmail} or on WhatsApp.`
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      {/* --- Header --- */}
      <section className="relative overflow-hidden border-b border-zinc-900 pt-24 pb-16">
        {/* <div className="absolute inset-0 bg-[linear-gradient(to_right,#0052FF14_1px,transparent_1px),linear-gradient(to_bottom,#0052FF14_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,#000_65%,transparent_110%)]" /> */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -z-10 h-[360px] w-[520px] rounded-full bg-[#0052FF]/20 blur-[130px]" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0052FF]/10 border border-[#0052FF]/30 text-xs font-medium text-blue-200 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>24/7 Support Desk</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mb-4">
            Contact{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#3B82F6] to-[#0052FF]">
              {BRAND.name}
            </span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed">
            Need help with a crypto swap, Naira bank payout, account verification, or business partnership? Reach our team directly or send a message below.
          </p>
        </div>
      </section>

      {/* --- Content Grid --- */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0E121B] border border-[#0052FF]/20 hover:border-[#0052FF]/45 transition-colors p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                  Email Support
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT.supportEmail, 'email')}
                  className="px-3 py-1 rounded-lg bg-[#0052FF]/10 hover:bg-[#0052FF]/20 border border-[#0052FF]/30 text-xs font-medium text-blue-200 transition-colors"
                >
                  {copiedField === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div>
                <p className="text-sm text-zinc-400 mb-1">Support & Compliance</p>
                <a
                  href={CONTACT.mailtoUrl}
                  className="font-mono text-lg font-semibold text-white hover:text-[#38BDF8] transition-colors break-all"
                >
                  {CONTACT.supportEmail}
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0E121B] border border-[#0052FF]/20 hover:border-[#0052FF]/45 transition-colors p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                  Phone & WhatsApp
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT.phoneDisplay, 'phone')}
                  className="px-3 py-1 rounded-lg bg-[#0052FF]/10 hover:bg-[#0052FF]/20 border border-[#0052FF]/30 text-xs font-medium text-blue-200 transition-colors"
                >
                  {copiedField === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div>
                <p className="text-sm text-zinc-400 mb-1">Nigeria Support Line</p>
                <a
                  href={CONTACT.telUrl}
                  className="font-mono text-lg font-semibold text-white hover:text-[#38BDF8] transition-colors"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={WHATSAPP_URLS.support}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/35 text-emerald-300 text-xs font-semibold tracking-wide transition-colors"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0E121B]/70 border border-zinc-800/90 p-6 space-y-3 text-sm">
              <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                Security Notice
              </p>
              <p className="text-white font-semibold">{BRAND.legalName}</p>
              <p className="text-zinc-400 leading-relaxed">
                {BRAND.name} support will never ask for your 4-digit transaction PIN, password, or recovery phrase. Include your transaction hash or reference ID when reporting a transfer issue.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0E121B] border border-[#0052FF]/20 p-7 md:p-10">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8] mb-2">
                Direct Inquiry
              </p>
              <h2 className="text-2xl font-bold text-white">Send us a message</h2>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-3">
                Category
              </label>
              <div className="flex flex-wrap gap-2.5">
                {TOPICS.map((item) => {
                  const selected = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors border ${
                        selected
                          ? 'bg-[#0052FF] text-white border-[#0052FF] shadow-[0_0_20px_rgba(0,82,255,0.3)]'
                          : 'bg-[#09090B] text-zinc-400 border-zinc-800 hover:text-white hover:border-[#0052FF]/40'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {status === 'sent' && (
              <div
                role="status"
                className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-emerald-300 text-sm flex items-center justify-between gap-4"
              >
                <span>
                  Message received under <strong className="text-white">{topic}</strong>. Our team will reply by email shortly.
                </span>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="text-xs font-medium underline shrink-0"
                >
                  Send another
                </button>
              </div>
            )}

            {status === 'error' && errorText && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/35 text-red-300 text-sm"
              >
                {errorText}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/25 focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/25 focus:outline-none text-sm text-white placeholder:text-zinc-600 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-ref"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Transaction Ref / TxHash (Optional)
                </label>
                <input
                  id="contact-ref"
                  name="referenceId"
                  type="text"
                  value={referenceId}
                  onChange={(e) => setReferenceId(e.target.value)}
                  placeholder="e.g. PAY-98412 or 0x..."
                  className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/25 focus:outline-none font-mono text-sm text-white placeholder:text-zinc-600 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your request, asset network, or partnership details..."
                  className="w-full px-4 py-3 rounded-xl bg-[#09090B] border border-zinc-800 focus:border-[#0052FF] focus:ring-2 focus:ring-[#0052FF]/25 focus:outline-none text-sm text-white placeholder:text-zinc-600 resize-y transition-colors"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs text-zinc-500">
                  By submitting, you agree to our{' '}
                  <Link href={ROUTES.privacy} className="text-[#38BDF8] hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-7 py-3.5 rounded-xl bg-[#0052FF] hover:bg-[#0045D8] disabled:opacity-60 text-white font-semibold text-sm transition-all shadow-[0_0_25px_rgba(0,82,255,0.35)] hover:shadow-[0_0_35px_rgba(0,82,255,0.5)] shrink-0"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}