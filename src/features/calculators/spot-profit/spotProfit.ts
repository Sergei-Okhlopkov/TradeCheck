import type { SpotTradeInput, SpotTradeResult } from '@/lib/types/trading'

function assertPositive(value: number, field: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`${field} must be a non-negative number`)
  }
}

function assertPositiveStrict(value: number, field: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${field} must be a positive number`)
  }
}

export function calculateSpotProfit(input: SpotTradeInput): SpotTradeResult {
  const {
    side,
    entryPrice,
    exitPrice,
    quantity,
    entryFee,
    exitFee,
  } = input

  assertPositiveStrict(entryPrice, 'entryPrice')
  assertPositiveStrict(exitPrice, 'exitPrice')
  assertPositiveStrict(quantity, 'quantity')
  assertPositive(entryFee, 'entryFee')
  assertPositive(exitFee, 'exitFee')

  const priceDiff = side === 'long'
    ? exitPrice - entryPrice
    : entryPrice - exitPrice

  const grossPnl = priceDiff * quantity
  const totalFees = entryFee + exitFee
  const netPnl = grossPnl - totalFees

  const invested = entryPrice * quantity + entryFee
  const roiPercent = invested > 0 ? (netPnl / invested) * 100 : 0

  const feePerUnit = totalFees / quantity
  const breakEvenPrice = side === 'long'
    ? entryPrice + feePerUnit
    : entryPrice - feePerUnit

  return {
    grossPnl,
    totalFees,
    netPnl,
    roiPercent,
    breakEvenPrice,
  }
}
