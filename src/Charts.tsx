import { Bar, BarChart, CartesianGrid, LabelList, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { useReducedMotion } from 'motion/react'
import { months } from './report'

export function TrendPlot({ selected }: { selected: number }) {
  const data = months.map((month, i) => ({
    ...month, fill: i === selected ? 'var(--rust)' : '#9aafa0',
  }))
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 26, bottom: 0, left: 1, right: 1 }} accessibilityLayer={false}>
        <CartesianGrid vertical={false} stroke="#d7d6ca" />
        <XAxis dataKey="label" axisLine={false} tickLine={false} tickMargin={10}
          tick={{ fill: 'var(--ink)', fontSize: 14 }} height={33} />
        <YAxis hide domain={[0, 200]} ticks={[0, 50, 100, 150, 200]} />
        <Bar dataKey="warm" maxBarSize={104} isAnimationActive={false} radius={[3, 3, 0, 0]}>
          <LabelList dataKey="warm" position="top" offset={8} fill="var(--ink)" fontSize={18} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function StageBar({ value }: { value: number }) {
  const reduce = useReducedMotion()
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart layout="vertical" data={[{ value }]} barCategoryGap={0}
        accessibilityLayer={false} margin={{ top: 0, left: 0, bottom: 0, right: 0 }}>
        <XAxis type="number" domain={[0, 100]} hide />
        <YAxis type="category" hide />
        <Bar dataKey="value" fill="var(--rust)" isAnimationActive={!reduce} animationDuration={320} />
      </BarChart>
    </ResponsiveContainer>
  )
}
