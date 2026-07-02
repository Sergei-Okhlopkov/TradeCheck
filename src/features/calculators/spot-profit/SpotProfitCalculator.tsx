import { useMemo, useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Field, SelectField } from '@/components/ui/Field'
import { calculateSpotProfit } from '@/features/calculators/spot-profit/spotProfit'
import type { TradeSide } from '@/lib/types/trading'
import {
  formatCurrency,
  formatNumber,
  formatPercent,
  pnlClassName,
} from '@/lib/utils/format'
import styles from './SpotProfitCalculator.module.css'

const defaultValues = {
  side: 'long' as TradeSide,
  entryPrice: '100',
  exitPrice: '110',
  quantity: '1',
  entryFee: '0',
  exitFee: '0',
}

export function SpotProfitCalculator() {
  const [side, setSide] = useState<TradeSide>(defaultValues.side)
  const [entryPrice, setEntryPrice] = useState(defaultValues.entryPrice)
  const [exitPrice, setExitPrice] = useState(defaultValues.exitPrice)
  const [quantity, setQuantity] = useState(defaultValues.quantity)
  const [entryFee, setEntryFee] = useState(defaultValues.entryFee)
  const [exitFee, setExitFee] = useState(defaultValues.exitFee)

  const result = useMemo(() => {
    try {
      return calculateSpotProfit({
        side,
        entryPrice: Number(entryPrice),
        exitPrice: Number(exitPrice),
        quantity: Number(quantity),
        entryFee: Number(entryFee),
        exitFee: Number(exitFee),
      })
    } catch {
      return null
    }
  }, [side, entryPrice, exitPrice, quantity, entryFee, exitFee])

  return (
    <Card
      title="Спот: прибыль / убыток"
      description="Расчёт чистого PnL с учётом комиссий на входе и выходе"
    >
      <div className={styles.grid}>
        <SelectField
          label="Направление"
          value={side}
          onChange={(event) => setSide(event.target.value as TradeSide)}
          options={[
            { value: 'long', label: 'Long (покупка → продажа)' },
            { value: 'short', label: 'Short (продажа → покупка)' },
          ]}
        />

        <Field
          label="Цена входа"
          type="number"
          min="0"
          step="any"
          value={entryPrice}
          onChange={(event) => setEntryPrice(event.target.value)}
        />

        <Field
          label="Цена выхода"
          type="number"
          min="0"
          step="any"
          value={exitPrice}
          onChange={(event) => setExitPrice(event.target.value)}
        />

        <Field
          label="Количество"
          type="number"
          min="0"
          step="any"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />

        <Field
          label="Комиссия на входе"
          type="number"
          min="0"
          step="any"
          value={entryFee}
          onChange={(event) => setEntryFee(event.target.value)}
          hint="В валюте котировки (например, USDT)"
        />

        <Field
          label="Комиссия на выходе"
          type="number"
          min="0"
          step="any"
          value={exitFee}
          onChange={(event) => setExitFee(event.target.value)}
        />
      </div>

      {result ? (
        <dl className={styles.results}>
          <div className={styles.resultRow}>
            <dt>Валовая прибыль</dt>
            <dd className={pnlClassName(result.grossPnl)}>
              {formatCurrency(result.grossPnl)}
            </dd>
          </div>
          <div className={styles.resultRow}>
            <dt>Комиссии</dt>
            <dd>{formatCurrency(result.totalFees)}</dd>
          </div>
          <div className={styles.resultRow}>
            <dt>Чистый PnL</dt>
            <dd className={pnlClassName(result.netPnl)}>
              {formatCurrency(result.netPnl)}
            </dd>
          </div>
          <div className={styles.resultRow}>
            <dt>ROI</dt>
            <dd className={pnlClassName(result.roiPercent)}>
              {formatPercent(result.roiPercent)}
            </dd>
          </div>
          <div className={styles.resultRow}>
            <dt>Безубыточная цена</dt>
            <dd>{formatNumber(result.breakEvenPrice)}</dd>
          </div>
        </dl>
      ) : (
        <p className={styles.error}>Проверьте введённые значения</p>
      )}
    </Card>
  )
}
