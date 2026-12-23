import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import sunset from './assets/sunset.webp'
import wide from './assets/sunset-wide.webp'
import { baseline, calculateShift, contractor, minimum } from './report'
import { Demand, Funnel } from './Analytics'
import { Staffing, Recommendation } from './Staffing'
import './styles.css'

function Hero() {
  return (
    <div id="top" className="wrap">
      <header className="masthead flex items-center justify-between">
        <div className="brand inline-flex items-center">
          <img width="29" height="27" src={import.meta.env.BASE_URL + 'mark.svg'} alt="" />
          NovaSkill
        </div>
        <span className="report-label">Отчёт по продажам</span>
        <span>Июнь — август 2026</span>
      </header>
      <section className="hero" aria-labelledby="main-title">
        <div className="intro">
          <div className="eyebrow">Решение для директора</div>
          <h1 id="main-title">Свой отдел продаж <em>в два этапа</em></h1>
          <p>Начнём с вечерней смены. Если станем отвечать быстрее без потери продаж, расширим команду.</p>
        </div>
        <figure className="landscape relative overflow-hidden">
          <picture>
            <source media="(max-width: 760px)" srcSet={wide} />
            <img className="absolute inset-0 h-full w-full object-cover" src={sunset}
              width="1016" height="910" alt="" fetchPriority="high" />
          </picture>
          <figcaption className="absolute flex items-end">
            <span>{contractor.evening}%</span>
            <span>контактов приходят<br />с 18:30 до 22:30</span>
          </figcaption>
        </figure>
        <a className="action hero-link" href="#decision">
          Показать рекомендацию <ArrowDown aria-hidden="true" size={22} />
        </a>
        <dl className="key-numbers">
          <div><dt>менеджеров в смене</dt><dd>{minimum}</dd></div>
          <div><dt>сотрудников в штате при 5/2</dt><dd>{baseline.fiveDays}</dd></div>
          <div><dt>Медиана первого касания</dt><dd>{contractor.median}</dd></div>
        </dl>
      </section>
    </div>
  )
}

function Workload() {
  const team = contractor
  return (
    <section className="night" aria-labelledby="speed-title">
      <div className="wrap chapter">
        <div className="eyebrow">03 / Работа подрядчика</div>
        <h2 id="speed-title">Сколько ждут <em>ответа?</em></h2>
        <div className="speed">
          <div>
            <p className="wait">{team.median}</p>
            <p>Медиана времени до первого касания</p>
          </div>
          <div className="response">
            <p><strong>{team.within15min}%</strong> получают ответ за 15 минут</p>
            <p><strong>{team.within3h}%</strong> получают ответ за 3 рабочих часа</p>
            <p><strong>{team.automatic}%</strong> входящих сообщений сначала обрабатывает только автоматика</p>
          </div>
        </div>
        <div className="operations">
          <div>
            <h3>У подрядчика {team.headcount} менеджеров</h3>
            <p>В смене в среднем {team.perShift.toLocaleString('ru-RU')} человека. Важно выяснить, сколько из них работают в вечерний пик.</p>
          </div>
          <div>
            <h3>На менеджера за день</h3>
            <dl className="rows">
              <div><dt>Попытки звонка</dt><dd>{team.calls}</dd></div>
              <div><dt>Сообщения</dt><dd>{team.messages}</dd></div>
              <div><dt>На телефоне, включая гудки</dt><dd>{team.minutes} мин</dd></div>
              <div><dt>Активность по данным CRM</dt><dd>{team.activeHours.toLocaleString('ru-RU')} ч</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [people, setPeople] = useState(minimum)
  const scenario = calculateShift(people)
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <Hero />
        <Demand />
        <Workload />
        <Funnel />
        <Staffing scenario={scenario} change={setPeople} />
        <Recommendation scenario={scenario} />
      </main>
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
