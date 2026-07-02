export type TradeSide = 'long' | 'short'

export interface SpotTradeInput {
  side: TradeSide
  entryPrice: number
  exitPrice: number
  quantity: number
  entryFee: number
  exitFee: number
}

export interface SpotTradeResult {
  grossPnl: number
  totalFees: number
  netPnl: number
  roiPercent: number
  breakEvenPrice: number
}

export interface ExchangeTicker {
  symbol: string
  price: number
  timestamp: number
}
