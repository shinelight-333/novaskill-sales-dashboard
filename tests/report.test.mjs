import test from 'node:test'
import assert from 'node:assert/strict'
import { baseline, calculateShift, format, limits, months, funnel } from '../src/report.ts'

test('Минимальная смена и округление недельного штата', () => {
  assert.equal(baseline.people, 7)
  assert.equal(baseline.weekly, 49)
  assert.equal(baseline.sixDays, 9)
  assert.equal(baseline.fiveDays, 10)
  assert.equal(baseline.withReserve, 12)
})

for (const [n, hours, spare, status] of [
  [6, '8,00', -6, 'Дефицит'],
  [7, '6,86', 1, 'Баланс'],
  [8, '6,00', 8, 'Резерв'],
]) {
  test('Смена из ' + n + ' человек', () => {
    const shift = calculateShift(n)
    assert.equal(format(shift.hoursPerPerson, 2), hours)
    assert.equal(shift.spare, spare)
    assert.equal(shift.status, status)
  })
}

test('График покрывает все дни при каждом положении счётчика', () => {
  for (let n = limits.min; n <= limits.max; n++) {
    const s = calculateShift(n)
    assert.equal(s.capacity, n * 7)
    assert.equal(s.fiveDays, Math.ceil(n * 7 / 5))
    assert.equal(s.sixDays, Math.ceil(n * 7 / 6))
    assert.equal(s.withReserve, Math.ceil(s.fiveDays * 1.2))
  }
})

test('Поток по месяцам и обе воронки', () => {
  assert.deepEqual(months.map(m => [m.warm, m.hot]), [[92,9], [127,14], [176,18]])
  assert.deepEqual(funnel.map(s => s.warm), [64,18,7])
  assert.deepEqual(funnel.map(s => s.hot), [82,61,43])
})
