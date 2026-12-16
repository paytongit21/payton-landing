'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import io from 'socket.io-client';
import { API_ENDPOINTS, BRAND, type SupportedAsset } from '@/lib/constants';

type MarketData = {
  price: number;
  change: number;
};

type RatesResponse = {
  rates: Array<{ symbol: SupportedAsset; price: number; change: number }>;
  source: 'payton' | 'market';
  updatedAt: string;
};

const ASSET_ORDER: SupportedAsset[] = ['BTC', 'USDT', 'USDC', 'ETH', 'SOL'];
const POLL_INTERVAL_MS = 30_000;

function formatNaira(amount: number): string {
  const decimals = amount >= 10_000 ? 0 : 2;
  return `₦${amount.toLocaleString('en-NG', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

export default function LiveTicker() {
  const [prices, setPrices] = useState<Partial<Record<SupportedAsset, MarketData>>>({});
  const [status, setStatus] = useState<'loading' | 'live' | 'error'>('loading');
  const [paused, setPaused] = useState(false);

  const fetchRates = useCallback(async (signal?: AbortSignal) => {
    try {
      const res = await fetch('/api/rates', { signal });
      if (!res.ok) throw new Error('Rates unavailable');

      const data: RatesResponse = await res.json();
      if (!Array.isArray(data.rates) || data.rates.length === 0) {
        throw new Error('Empty rates payload');
      }

      setPrices((prev) => {
        const next = { ...prev };
        for (const item of data.rates) {
          if (Number.isFinite(item.price) && item.price > 0) {
            next[item.symbol] = {
              price: item.price,
              change: Number.isFinite(item.change) ? item.change : 0,
            };
          }
        }
        return next;
      });
      setStatus('live');
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setStatus((prev) => (prev === 'live' ? 'live' : 'error'));
    }
  }, []);

  // 1. Initial HTTP fetch + 30s background polling
  useEffect(() => {
    const controller = new AbortController();
    fetchRates(controller.signal);

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchRates();
      }
    }, POLL_INTERVAL_MS);

    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, [fetchRates]);

  // 2. Real-time WebSocket updates (layered cleanly on top of HTTP rates)
  useEffect(() => {
    const socket = io(API_ENDPOINTS.wsUrl, {
      transports: ['websocket'],
      reconnectionAttempts: 3,
      reconnectionDelay: 3000,
      timeout: 5000,
    });

    socket.on(
      'market_update',
      (data: { symbol?: string; price?: number; change?: number }) => {
        const symbol = String(data?.symbol ?? '').toUpperCase() as SupportedAsset;
        const price = Number(data?.price);
        const change = Number(data?.change ?? 0);

        if (!ASSET_ORDER.includes(symbol) || !Number.isFinite(price) || price <= 0) {
          return;
        }

        setPrices((prev) => ({
          ...prev,
          [symbol]: {
            price,
            change: Number.isFinite(change) ? change : prev[symbol]?.change ?? 0,
          },
        }));
        setStatus('live');
      }
    );

    return () => {
      socket.off('market_update');
      socket.disconnect();
    };
  }, []);

  const orderedPairs = ASSET_ORDER.flatMap((symbol) => {
    const data = prices[symbol];
    return data ? [[symbol, data] as const] : [];
  });

  // Hide cleanly if both backend and fallback are completely unreachable
  if (status === 'error' && orderedPairs.length === 0) {
    return null;
  }

  // Clean skeleton while first live fetch resolves (prevents fake-price flash)
  if (orderedPairs.length === 0) {
    return (
      <div
        aria-label="Loading live crypto rates"
        className="w-full bg-white border-y border-zinc-200/80 py-3.5"
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center gap-8 overflow-hidden">
          {ASSET_ORDER.map((symbol) => (
            <div key={symbol} className="flex items-center gap-2.5 shrink-0">
              <span className="text-xs font-semibold text-zinc-400">
                {symbol}/{BRAND.fiatCurrency}
              </span>
              <span className="h-4 w-20 rounded bg-zinc-100 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Duplicate twice for a seamless -50% loop
  const tickerItems = [...orderedPairs, ...orderedPairs, ...orderedPairs, ...orderedPairs];

  return (
    <div
      role="region"
      aria-label="Live crypto to Naira rates"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="w-full overflow-hidden bg-white border-y border-zinc-200/80 py-3.5 select-none"
    >
      <motion.div
        className="flex whitespace-nowrap min-w-max will-change-transform"
        animate={paused ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 36 }}
      >
        {tickerItems.map(([symbol, data], i) => {
          const isPositive = data.change >= 0;
          return (
            <div
              key={`${symbol}-${i}`}
              className="flex items-center px-8 gap-3 text-sm tabular-nums"
            >
              <span className="font-semibold text-zinc-500 tracking-wide text-xs">
                {symbol}/{BRAND.fiatCurrency}
              </span>

              <span className="font-mono font-semibold text-zinc-950">
                {formatNaira(data.price)}
              </span>

              <span
                className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-semibold ${
                  isPositive
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {isPositive ? '+' : ''}
                {data.change.toFixed(2)}%
              </span>

              <span aria-hidden="true" className="ml-6 text-zinc-300">
                •
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}