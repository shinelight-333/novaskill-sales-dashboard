import { ArrowDown, ArrowUp, ChevronDown, Minus, Plus, UserRound } from 'lucide-react'
import { motion } from 'motion/react'
import { format, limits, minimum, workload, type Scenario } from './report'

type Props = { scenario: Scenario }

function balance(s: Scenario) {
  return s.spare < 0
    ? 'Не хватает ' + Math.abs(s.spare) + ' ч в день'
    : 'Свободно ' + s.spare + ' ч в день'
}

export function Staffing({ scenario: s, change }: Props & { change: (n: number) => void }) {
  return (
    <section className="staff" id="staff" tabIndex={-1} aria-labelledby="staff-title">
      <div className="wrap chapter">
        <div className="eyebrow">05 / Калькулятор штата</div>
        <h2 id="staff-title">Сколько нужно <em>менеджеров?</em></h2>
        <p className="lead">Весь дневной поток требует около {workload.hours} часов работы. На одного менеджера приходится {workload.perPerson} полезных часов за смену.</p>
        <div className="staff-grid">
          <div className="counter">
            <h3>Менеджеров в смене</h3>
            <div className="stepper flex items-center justify-between">
              <button aria-label="Убрать менеджера" disabled={s.people <= limits.min} onClick={() => change(s.people - 1)}>
                <Minus aria-hidden="true" />
              </button>
              <span>{s.people}</span>
              <button aria-label="Добавить менеджера" disabled={s.people >= limits.max} onClick={() => change(s.people + 1)}>
                <Plus aria-hidden="true" />
              </button>
            </div>
            <div className="team" aria-hidden="true">
              {Array.from({ length: s.people }, (_, i) => (
                <motion.div key={i} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ duration: 0.16 }}>
                  <UserRound fill="currentColor" strokeWidth={1.5} />
                </motion.div>
              ))}
            </div>
            <dl className="rows">
              <div><dt>Нужно в день</dt><dd>{workload.hours} ч</dd></div>
              <div><dt>Доступно за смену</dt><dd>{s.capacity} ч</dd></div>
            </dl>
          </div>
          <div className="scenario" aria-live="polite" aria-atomic="true">
            <span className="sr-only">В смене {s.people} чел.</span>
            <div className="flex items-center flex-wrap gap-3">
              <span className="status" data-deficit={s.spare < 0}>{s.status}</span>
              <span>{balance(s)}</span>
            </div>
            <div className="hours">{format(s.hoursPerPerson, 2)} ч</div>
            <p>нагрузка на менеджера в день</p>
            <dl className="rows">
              <div><dt>Штат при графике 5/2</dt><dd>{s.fiveDays} чел.</dd></div>
              <div><dt>При 6 сменах в неделю</dt><dd>{s.sixDays} чел.</dd></div>
              <div><dt>При 5/2 с резервом {workload.reservePercent}%</dt><dd>{s.withReserve} чел.</dd></div>
            </dl>
            <p className="note">Резерв {workload.reservePercent}% взят для примера. На запусках может потребоваться дополнительная помощь.</p>
          </div>
        </div>
        <details className="method">
          <summary className="flex items-center justify-between">Как рассчитан штат <ChevronDown size={20} aria-hidden="true" /></summary>
          <p>Минимум для обычного дня — {minimum} человек. Делим {workload.hours} на {workload.perPerson} и округляем вверх. Для выбранной смены нужно закрыть {s.people} × {workload.days} = {s.weekly} человеко-смен в неделю.</p>
          <p>Делим {s.weekly} на 5 или 6 смен каждого сотрудника и округляем вверх. Для резерва добавляем к штату при 5/2 ещё {workload.reservePercent}% и снова округляем вверх. Недельный расчёт предполагает равномерную нагрузку по дням.</p>
          <p>Расчёт относится ко всему дню. Для распределения сотрудников по часам нужны данные о длительности обработки обращений и очереди в вечерний пик.</p>
        </details>
        <a className="text-link" href="#decision">К рекомендации <ArrowDown size={18} aria-hidden="true" /></a>
      </div>
    </section>
  )
}

export function Recommendation({ scenario: s }: Props) {
  const advice = s.people < minimum
    ? 'Увеличьте смену хотя бы до ' + minimum + ' человек или передайте часть обращений подрядчику.'
    : s.people === minimum
      ? 'Смена покрывает обычный день. На время запусков договоритесь с подрядчиком о подстраховке.'
      : 'Направьте свободные часы на вечерний пик и оцените, ускорился ли ответ.'
  return (
    <section id="decision" className="wrap chapter decision" tabIndex={-1} aria-labelledby="decision-title">
      <div className="eyebrow">06 / Рекомендация</div>
      <h2 id="decision-title">Начнём с <em>вечерней смены</em></h2>
      <div className="decision-grid">
        <div>
          <h3>Первый этап. Проверить пилот</h3>
          <p>Передадим своей команде обращения с 18:30 до 22:30. Оставим подрядчику остальные часы и помощь на запусках.</p>
        </div>
        <div>
          <h3>Второй этап. Решить, расширять ли отдел</h3>
          <p>Сравним похожие группы лидов. Расширим отдел, если доля ответов за 15 минут вырастет, а доля полных оплат за 14 дней не снизится.</p>
        </div>
      </div>
      <aside className="conclusion">
        <div>
          <h3>Ваш сценарий · {s.people} чел. в смене</h3>
          <p>{balance(s)}. {advice}</p>
        </div>
        <a className="action" href="#staff">Изменить расчёт <ArrowUp size={20} aria-hidden="true" /></a>
      </aside>
      <footer className="flex justify-between gap-5">
        <span>NovaSkill · Учебные данные за июнь — август 2026 года</span>
        <a href="#top" className="inline-flex items-center gap-2">Наверх <ArrowUp size={16} aria-hidden="true" /></a>
      </footer>
    </section>
  )
}
