/**
 * Placeholder for exchange API clients.
 * Add implementations per exchange in separate files, e.g. binance.ts, bybit.ts
 */

import type { ExchangeTicker } from '@/lib/types/trading'

export interface ExchangeClient {
  name: string
  fetchTicker(symbol: string): Promise<ExchangeTicker>
}

export const exchanges: ExchangeClient[] = []
