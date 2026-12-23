export const months = [
  { label: 'Июнь', warm: 92, hot: 9 },
  { label: 'Июль', warm: 127, hot: 14 },
  { label: 'Август', warm: 176, hot: 18 },
]

export const peak = { average: 420, max: 690, hotMax: 86, days: 2 }

export const contractor = {
  headcount: 12, perShift: 9.2, calls: 96, messages: 118, minutes: 128,
  activeHours: 6.2, evening: 64, median: '8 ч 40 мин',
  within15min: 6, within3h: 34, automatic: 65,
}

// Доли рассчитаны от исходных 100 контактов каждой группы.
export const funnel = [
  { stage: 'Начали диалог', warm: 64, hot: 82 },
  { stage: 'Оформили заказ или внесли деньги', warm: 18, hot: 61 },
  { stage: 'Полностью оплатили за 14 дней', warm: 7, hot: 43 },
]

export const workload = { hours: 48, perPerson: 7, days: 7, reservePercent: 20 }
export const minimum = Math.ceil(workload.hours / workload.perPerson)
export const limits = { min: 1, max: 14 }

export function calculateShift(people: number) {
  const capacity = people * workload.perPerson
  const weekly = people * workload.days
  const fiveDays = Math.ceil(weekly / 5)
  const sixDays = Math.ceil(weekly / 6)
  return {
    people, capacity, weekly, fiveDays, sixDays,
    withReserve: Math.ceil(fiveDays * (100 + workload.reservePercent) / 100),
    hoursPerPerson: workload.hours / people,
    spare: capacity - workload.hours,
    status: people < minimum ? 'Дефицит' : people === minimum ? 'Баланс' : 'Резерв',
  }
}

export const baseline = calculateShift(minimum)
export type Scenario = ReturnType<typeof calculateShift>

export function format(value: number, precision?: number) {
  return value.toLocaleString('ru-RU', {
    minimumFractionDigits: precision,
    maximumFractionDigits: precision ?? 2,
  })
}
