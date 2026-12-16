import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Payton | Support, Compliance & Partnerships',
  description:
    'Contact P-TON Technologies Limited via hello@usepayton.com, 09049619987, or WhatsApp for transaction support, KYC assistance, and partnerships.',
};

export default function ContactPage() {
  return <ContactClient />;
}