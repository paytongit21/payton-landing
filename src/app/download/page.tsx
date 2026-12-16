import type { Metadata } from 'next';
import DownloadClient from './DownloadClient';

export const metadata: Metadata = {
  title: 'Download Payton App (iOS & Android)',
  description:
    'Download the official Payton mobile app on the Apple App Store or Google Play Store to convert BTC, USDT, and SOL to Naira in seconds.',
};

export default function DownloadPage() {
  return <DownloadClient />;
}