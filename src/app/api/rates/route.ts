import { NextResponse } from 'next/server';
import { API_ENDPOINTS, type SupportedAsset } from '@/lib/constants';

export type RateItem = {
  symbol: SupportedAsset;
  price: number;
  change: number;
};

type RatesPayload = {
  rates: RateItem[];
  source: 'payton' | 'market';
  updatedAt: string;
};

const COINGECKO_MAP: Record<string, SupportedAsset> = {
  bitcoin: 'BTC',
  tether: 'USDT',
  'usd-coin': 'USDC',
  ethereum: 'ETH',
  solana: 'SOL',
};

const ASSET_ORDER: SupportedAsset[] = ['BTC', 'USDT', 'USDC', 'ETH', 'SOL'];

async function fetchPaytonRates(): Promise<RateItem[] | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);

    const res = await fetch(API_ENDPOINTS.marketRates, {
      signal: controller.signal,
      next: { revalidate: 20 },
    });
    clearTimeout(timeout);

    if (!res.ok) return null;

    const json = await res.json();
    const raw = Array.isArray(json) ? json : json?.rates ?? json?.data;
    if (!raw) return null;

    const parsed: RateItem[] = [];

    if (Array.isArray(raw)) {
      for (const item of raw) {
        const symbol = String(item.symbol ?? '').toUpperCase() as SupportedAsset;
        const price = Number(item.price);
        const change = Number(item.change ?? 0);
        if (ASSET_ORDER.includes(symbol) && Number.isFinite(price) && price > 0) {
          parsed.push({ symbol, price, change: Number.isFinite(change) ? change : 0 });
        }
      }
    } else if (typeof raw === 'object') {
      for (const symbol of ASSET_ORDER) {
        const entry = raw[symbol];
        if (!entry) continue;
        const price = Number(entry.price ?? entry.ngn);
        const change = Number(entry.change ?? entry.change24h ?? 0);
        if (Number.isFinite(price) && price > 0) {
          parsed.push({ symbol, price, change: Number.isFinite(change) ? change : 0 });
        }
      }
    }

    return parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

async function fetchMarketFallbackRates(): Promise<RateItem[] | null> {
  try {
    const ids = Object.keys(COINGECKO_MAP).join(',');
    const url = `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=ngn&include_24hr_change=true`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
      next: { revalidate: 30 },
    });
    clearTimeout(timeout);

    if (!res.ok) return null;

    const data: Record<string, { ngn?: number; ngn_24h_change?: number }> = await res.json();
    const parsed: RateItem[] = [];

    for (const [cgId, symbol] of Object.entries(COINGECKO_MAP)) {
      const entry = data[cgId];
      const price = Number(entry?.ngn);
      const change = Number(entry?.ngn_24h_change ?? 0);
      if (Number.isFinite(price) && price > 0) {
        parsed.push({
          symbol,
          price,
          change: Number.isFinite(change) ? change : 0,
        });
      }
    }

    return parsed.length > 0 ? parsed : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const paytonRates = await fetchPaytonRates();
  if (paytonRates) {
    const payload: RatesPayload = {
      rates: paytonRates,
      source: 'payton',
      updatedAt: new Date().toISOString(),
    };
    return NextResponse.json(payload, {
      headers: { 'Cache-Control': 'public, s-maxage=20, stale-while-revalidate=60' },
    });
  }

  const marketRates = await fetchMarketFallbackRates();
  if (marketRates) {
    const payload: RatesPayload = {
      rates: marketRates,
      source: 'market',
      updatedAt: new Date().toISOString(),
    };
    return NextResponse.json(payload, {
      headers: { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=120' },
    });
  }

  return NextResponse.json(
    { error: 'Unable to fetch live market rates' },
    { status: 503 }
  );
}