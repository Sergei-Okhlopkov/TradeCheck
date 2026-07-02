import { SpotProfitCalculator } from '@/features/calculators'
import styles from './CalculatorsPage.module.css'

export function CalculatorsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Калькуляторы</h1>
        <p>Добавляйте свои калькуляторы в `src/features/calculators/`</p>
      </header>

      <SpotProfitCalculator />
    </div>
  )
}
