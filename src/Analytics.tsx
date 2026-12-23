import { lazy, Suspense, useState } from 'react'
import { months, peak, funnel } from './report'

const TrendPlot = lazy(() => import('./Charts').then(m => ({ default: m.TrendPlot })))
const StageBar = lazy(() => import('./Charts').then(m => ({ default: m.StageBar })))

type SwitchProps = {
  label: string
  choices: string[]
  active: number
  choose: (index: number) => void
}

function Switch({ label, choices, active, choose }: SwitchProps) {
  return (
    <div className="switch" role="group" aria-label={label}>
      {choices.map((choice, index) => (
        <button key={choice} aria-pressed={index === active} onClick={() => choose(index)}>
          {choice}
        </button>
      ))}
    </div>
  )
}

export function Demand() {
  const [selected, select] = useState(months.length - 1)
  const current = months[selected]
  const growth = Math.round((months[2].warm / months[0].warm - 1) * 100)

  return (
    <section className="wrap chapter demand" aria-labelledby="demand-title">
      <div className="eyebrow">02 / Динамика обращений</div>
      <h2 id="demand-title">Поток почти <em>удвоился</em></h2>
      <div className="growth-grid">
        <div>
          <Switch label="Месяц" choices={months.map(m => m.label)} active={selected} choose={select} />
          <div className="daily" aria-live="polite" aria-atomic="true">
            <span className="sr-only">{current.label}</span>
            <p><strong>{current.warm}</strong> тёплых контактов в день</p>
            <p><strong>{current.hot}</strong> горячих заявок в день</p>
          </div>
        </div>
        <figure className="min-w-0">
          <figcaption className="flex items-center justify-between gap-3">
            <h3>Тёплые контакты в день</h3><span className="trend">+{growth}%</span>
          </figcaption>
          <div className="plot" aria-hidden="true">
            <Suspense fallback={null}><TrendPlot selected={selected} /></Suspense>
          </div>
          <span className="sr-only">{months.map(m => m.label + ' ' + m.warm).join(', ')}</span>
        </figure>
      </div>
      <aside className="peak">
        <h3>В дни запуска</h3>
        <p>В среднем поступает <b>{peak.average} контактов</b> в день. Максимум за день — <b>{peak.max} контактов</b>, а для горячих заявок — <b>{peak.hotMax}</b>. Обычно пик длится два дня.</p>
      </aside>
    </section>
  )
}

export function Funnel() {
  const [selected, select] = useState(0)
  const group = selected === 0 ? 'warm' : 'hot'
  const result = funnel[2]
  return (
    <section className="wrap chapter" aria-labelledby="funnel-title">
      <div className="eyebrow">04 / Воронка продаж</div>
      <h2 id="funnel-title">От диалога <em>до оплаты</em></h2>
      <div className="funnel-grid">
        <div>
          <Switch label="Тип контакта" choices={['Тёплые контакты', 'Горячие заявки']} active={selected} choose={select} />
          <div aria-live="polite" aria-atomic="true" className="conversion">
            <strong>{result[group]} <em>из 100</em></strong>
            <p>{group === 'warm' ? 'тёплых контактов' : 'горячих заявок'} заканчиваются полной оплатой за 14 дней.</p>
          </div>
        </div>
        <div className="min-w-0">
          <ol className="stages">
            {funnel.map(step => (
              <li key={step.stage}>
                <div className="flex items-center justify-between gap-4">
                  <span>{step.stage}</span><b>{step[group]}%</b>
                </div>
                <div aria-hidden="true" className="bar-track">
                  <Suspense fallback={null}><StageBar value={step[group]} /></Suspense>
                </div>
              </li>
            ))}
          </ol>
          <p className="note">На каждом этапе считаем долю от исходных 100 обращений выбранной группы.</p>
        </div>
      </div>
    </section>
  )
}
