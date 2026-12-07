'use client'

import { HealthReport } from '@/types'
import { parseReportDate } from '@/lib/dates'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { format } from 'date-fns'

export type ChartPeriod = 'readings' | 'monthly' | 'yearly'

interface ProgressChartProps {
  reports: HealthReport[]
  testType: string
  color?: string
  period?: ChartPeriod
}

const DEFAULT_COLOR = '#6366f1'

function ChartTooltip({
  active,
  payload,
  label,
  unit,
  testType,
  min,
  max,
  period,
}: {
  active?: boolean
  payload?: { value: number; payload?: { count?: number; low?: number; high?: number } }[]
  label?: string
  unit: string
  testType: string
  min: number | null
  max: number | null
  period: ChartPeriod
}) {
  if (!active || !payload?.length) return null
  const value = payload[0].value
  const detail = payload[0].payload
  const inRange = min !== null && max !== null ? value >= min && value <= max : null
  const summary = period === 'yearly' ? 'Year average' : period === 'monthly' ? 'Month average' : testType

  return (
    <div className="rounded-md border border-line bg-card px-3 py-2">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-0.5 text-sm text-ink">{summary}</p>
      <p className="font-serif text-xl text-ink">
        {value}
        {unit ? <span className="ml-1 font-sans text-sm text-muted">{unit}</span> : null}
      </p>
      {period !== 'readings' && detail?.count ? (
        <p className="text-xs text-muted">
          {detail.count} {detail.count === 1 ? 'reading' : 'readings'}
          {detail.low !== undefined && detail.high !== undefined && detail.count > 1
            ? ` · ${detail.low}–${detail.high}`
            : ''}
        </p>
      ) : null}
      {inRange !== null && (
        <p className={`mt-1 text-xs ${inRange ? 'text-moss' : 'text-clay'}`}>
          {inRange ? 'Within normal range' : 'Outside normal range'}
        </p>
      )}
    </div>
  )
}

function buildChartData(reports: HealthReport[], period: ChartPeriod) {
  if (period === 'readings') {
    return reports.map((report) => ({
      date: format(parseReportDate(report.testDate), 'MMM d, yyyy'),
      value: report.value as number,
      count: 1,
      low: report.value as number,
      high: report.value as number,
    }))
  }

  const groups = new Map<string, { date: Date; values: number[] }>()
  reports.forEach((report) => {
    const date = parseReportDate(report.testDate)
    const key = period === 'yearly' ? format(date, 'yyyy') : format(date, 'yyyy-MM')
    const existing = groups.get(key)
    if (existing) {
      existing.values.push(report.value as number)
      return
    }
    groups.set(key, { date, values: [report.value as number] })
  })

  return Array.from(groups.values())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .map((group) => {
      const total = group.values.reduce((sum, value) => sum + value, 0)
      return {
        date: period === 'yearly' ? format(group.date, 'yyyy') : format(group.date, 'MMM yyyy'),
        value: Math.round((total / group.values.length) * 100) / 100,
        count: group.values.length,
        low: Math.min(...group.values),
        high: Math.max(...group.values),
      }
    })
}

export default function ProgressChart({
  reports,
  testType,
  color = DEFAULT_COLOR,
  period = 'readings',
}: ProgressChartProps) {
  const numericReports = reports
    .filter((report) => report.value !== null)
    .sort((a, b) => parseReportDate(a.testDate).getTime() - parseReportDate(b.testDate).getTime())

  if (numericReports.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-line px-4 py-10 text-center">
        <p className="font-semibold text-gray-700">{testType}</p>
        <p className="mt-1 text-sm text-gray-500">Add a numeric value to plot this test.</p>
      </div>
    )
  }

  const chartData = buildChartData(numericReports, period)

  const source =
    [...numericReports].reverse().find((report) => report.normalRangeMin !== null && report.normalRangeMax !== null) ||
    numericReports[numericReports.length - 1]
  const normalRangeMin = source.normalRangeMin
  const normalRangeMax = source.normalRangeMax
  const unit = source.unit || ''
  const first = chartData[0].value
  const latest = chartData[chartData.length - 1].value
  const change = latest - first
  const percent = first !== 0 ? (change / Math.abs(first)) * 100 : null

  const rangeValues = [normalRangeMin, normalRangeMax].filter((value): value is number => value !== null)
  const plotted = [...chartData.map((point) => point.value), ...rangeValues]
  const lowest = Math.min(...plotted)
  const highest = Math.max(...plotted)
  const padding = (highest - lowest) * 0.18 || Math.abs(highest) * 0.1 || 1

  return (
    <section
      className="rounded-md border bg-white p-4"
      style={{ borderColor: color, backgroundColor: `${color}14` }}
    >
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl" style={{ color }}>{testType}</h3>
          <p className="mt-1 text-sm text-muted">
            {period === 'yearly' ? 'Yearly average' : period === 'monthly' ? 'Monthly average' : 'Each reading'}
            {' · '}
            {chartData.length} {chartData.length === 1 ? 'point' : 'points'}
            {unit ? ` · ${unit}` : ''}
          </p>
        </div>
        {normalRangeMin !== null && normalRangeMax !== null && (
          <p className="rounded-full bg-wash px-3 py-1 text-sm text-sea">
            Normal {normalRangeMin}–{normalRangeMax}
            {unit ? ` ${unit}` : ''}
          </p>
        )}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {period === 'readings' ? (
            <LineChart data={chartData} margin={{ top: 12, right: 12, left: 0, bottom: 4 }}>
              <CartesianGrid stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#6b7280' }} tickMargin={8} axisLine={false} tickLine={false} />
              <YAxis domain={[lowest - padding, highest + padding]} tick={{ fontSize: 12, fill: '#6b7280' }} width={48} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ stroke: color, strokeDasharray: '4 4' }}
                content={<ChartTooltip unit={unit} testType={testType} min={normalRangeMin} max={normalRangeMax} period={period} />}
              />
              {normalRangeMin !== null && normalRangeMax !== null && (
                <ReferenceArea y1={normalRangeMin} y2={normalRangeMax} fill="#2f6a4e" fillOpacity={0.12} />
              )}
              <Line
                type="monotone"
                dataKey="value"
                name={testType}
                stroke={color}
                strokeWidth={3}
                dot={(props) => {
                  const { cx, cy, payload } = props
                  const inRange =
                    normalRangeMin !== null && normalRangeMax !== null
                      ? payload.value >= normalRangeMin && payload.value <= normalRangeMax
                      : null
                  const fill = inRange === null ? color : inRange ? '#2f6a4e' : '#9d3c3c'
                  return <circle cx={cx} cy={cy} r={6} fill={fill} stroke="#fff" strokeWidth={2} />
                }}
                activeDot={{ r: 8, stroke: '#fff', strokeWidth: 2, fill: color }}
              />
            </LineChart>
          ) : (
            <BarChart data={chartData} margin={{ top: 12, right: 12, left: 0, bottom: 4 }}>
              <CartesianGrid stroke="#eef2f7" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#6b7280' }} tickMargin={8} axisLine={false} tickLine={false} />
              <YAxis domain={[Math.max(0, lowest - padding), highest + padding]} tick={{ fontSize: 12, fill: '#6b7280' }} width={48} axisLine={false} tickLine={false} />
              <Tooltip
                cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }}
                content={<ChartTooltip unit={unit} testType={testType} min={normalRangeMin} max={normalRangeMax} period={period} />}
              />
              {normalRangeMin !== null && normalRangeMax !== null && (
                <ReferenceArea y1={normalRangeMin} y2={normalRangeMax} fill="#2f6a4e" fillOpacity={0.12} />
              )}
              <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={56}>
                {chartData.map((point) => {
                  const inRange =
                    normalRangeMin !== null && normalRangeMax !== null
                      ? point.value >= normalRangeMin && point.value <= normalRangeMax
                      : null
                  return <Cell key={point.date} fill={inRange === null ? color : inRange ? '#2f6a4e' : '#9d3c3c'} />
                })}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        <div>
          <p className="text-xs text-muted">First</p>
          <p className="mt-1 text-sm text-ink">
            {first}
            {unit ? <span className="text-muted"> {unit}</span> : null}
          </p>
          <p className="text-xs text-muted">{chartData[0].date}</p>
        </div>
        <div>
          <p className="text-xs text-muted">Latest</p>
          <p className="mt-1 text-sm text-ink">
            {latest}
            {unit ? <span className="text-muted"> {unit}</span> : null}
          </p>
          <p className="text-xs text-muted">{chartData[chartData.length - 1].date}</p>
        </div>
        <div>
          <p className="text-xs text-muted">Change</p>
          <p className="mt-1 text-sm text-ink">
            {chartData.length > 1 ? `${change > 0 ? '+' : ''}${change.toFixed(2)}` : '—'}
            {chartData.length > 1 && unit ? <span className="text-muted"> {unit}</span> : null}
          </p>
          <p className="text-xs text-muted">
            {chartData.length > 1 && percent !== null
              ? `${percent > 0 ? '+' : ''}${percent.toFixed(1)}%`
              : 'Need another reading'}
          </p>
        </div>
      </div>
    </section>
  )
}
