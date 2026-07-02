# TradeCheck

Личный набор инструментов для трейдинга: точный расчёт прибыли по сделкам, калькуляторы, данные с бирж и графики.

## Стек

- React 19 + TypeScript
- Vite 6
- React Router

## Быстрый старт

```bash
npm install
npm run dev
```

Приложение откроется на [http://localhost:5173](http://localhost:5173).

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm run dev` | Dev-сервер с HMR |
| `npm run build` | Сборка для production |
| `npm run preview` | Просмотр production-сборки |
| `npm run lint` | Проверка ESLint |

## Структура проекта

```
src/
├── app/              # Роутинг и корневой App
├── components/       # Общие UI-компоненты и layout
├── features/
│   ├── calculators/  # Калькуляторы (логика + UI)
│   ├── exchanges/    # Клиенты API бирж
│   └── charts/       # Графики
├── lib/
│   ├── types/        # Общие типы (сделки, тикеры)
│   └── utils/        # Форматирование, хелперы
├── pages/            # Страницы
└── styles/           # Глобальные стили
```

## Добавление калькулятора

1. Создайте папку в `src/features/calculators/<name>/`
2. Вынесите формулы в отдельный `.ts` файл (чистая логика без React)
3. Создайте UI-компонент и экспортируйте из `src/features/calculators/index.ts`
4. Подключите на странице `CalculatorsPage`

Пример: спот-калькулятор в `features/calculators/spot-profit/`.

## Дальнейшие шаги

- Калькуляторы: фьючерсы, DCA, усреднение, funding
- Биржи: REST/WebSocket клиенты (Binance, Bybit, …)
- Графики: lightweight-charts или recharts
- Точность: `decimal.js` для финансовых расчётов при необходимости
