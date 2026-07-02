import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import styles from './HomePage.module.css'

const roadmap = [
  {
    title: 'Калькуляторы',
    description: 'Спот, фьючерсы, DCA, усреднение — точные формулы для каждой стратегии.',
    to: '/calculators',
  },
  {
    title: 'Данные с бирж',
    description: 'Подключение API Binance, Bybit и других для актуальных цен.',
    to: null,
  },
  {
    title: 'Графики',
    description: 'Визуализация сделок, PnL и точек входа/выхода.',
    to: null,
  },
]

export function HomePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <h1>Точный расчёт прибыли по сделкам</h1>
        <p>
          TradeCheck — личный набор инструментов для трейдинга: калькуляторы,
          данные с бирж и аналитика без лишнего шума.
        </p>
        <Link className={styles.cta} to="/calculators">
          Открыть калькуляторы
        </Link>
      </section>

      <div className={styles.grid}>
        {roadmap.map((item) => (
          <Card key={item.title} title={item.title} description={item.description}>
            {item.to ? (
              <Link className={styles.link} to={item.to}>
                Перейти →
              </Link>
            ) : (
              <span className={styles.soon}>Скоро</span>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
