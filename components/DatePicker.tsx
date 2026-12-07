'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
interface DatePickerProps {
  value: string
  onChange: (value: string) => void
}

function parseISODate(value: string) {
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day)
}

function toISODate(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'days' | 'months' | 'years'>('days')
  const [cursor, setCursor] = useState(() => {
    const base = value ? parseISODate(value) : new Date()
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })
  const rootRef = useRef<HTMLDivElement>(null)
  const today = useMemo(() => new Date(), [])
  const selected = value ? parseISODate(value) : null

  useEffect(() => {
    if (!open) return
    const base = value ? parseISODate(value) : new Date()
    setCursor(new Date(base.getFullYear(), base.getMonth(), 1))
    setMode('days')
  }, [open, value])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const days = useMemo(() => {
    const year = cursor.getFullYear()
    const month = cursor.getMonth()
    const firstWeekday = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const daysInPrev = new Date(year, month, 0).getDate()
    const cells: { date: Date; inMonth: boolean }[] = []
    for (let index = 0; index < firstWeekday; index += 1) {
      cells.push({ date: new Date(year, month - 1, daysInPrev - firstWeekday + 1 + index), inMonth: false })
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push({ date: new Date(year, month, day), inMonth: true })
    }
    let nextDay = 1
    while (cells.length % 7 !== 0) {
      cells.push({ date: new Date(year, month + 1, nextDay), inMonth: false })
      nextDay += 1
    }
    return cells
  }, [cursor])

  const yearStart = cursor.getFullYear() - (cursor.getFullYear() % 12)
  const display = selected
    ? selected.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Select a date'

  const shift = (direction: number) => {
    if (mode === 'years') {
      setCursor(new Date(cursor.getFullYear() + direction * 12, cursor.getMonth(), 1))
      return
    }
    if (mode === 'months') {
      setCursor(new Date(cursor.getFullYear() + direction, cursor.getMonth(), 1))
      return
    }
    setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + direction, 1))
  }

  const chooseDay = (date: Date) => {
    onChange(toISODate(date))
    setOpen(false)
  }

  const headerLabel =
    mode === 'days'
      ? cursor.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
      : mode === 'months'
        ? String(cursor.getFullYear())
        : `${yearStart} – ${yearStart + 11}`

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="field flex items-center justify-between gap-3 text-left"
      >
        <span className={selected ? 'text-ink' : 'text-muted'}>{display}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-50 mt-1 rounded-md border border-line bg-card p-3 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-2">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => shift(-1)}
              className="flex h-8 w-8 items-center justify-center rounded text-muted hover:bg-paper hover:text-ink"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setMode(mode === 'days' ? 'months' : mode === 'months' ? 'years' : 'days')}
              className="text-sm text-ink hover:underline"
            >
              {headerLabel}
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => shift(1)}
              className="flex h-8 w-8 items-center justify-center rounded text-muted hover:bg-paper hover:text-ink"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {mode === 'days' && (
            <>
              <div className="mb-1 grid grid-cols-7 text-center text-[11px] text-muted">
                {WEEKDAYS.map((label, index) => (
                  <span key={`${label}-${index}`}>{label}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map(({ date, inMonth }) => {
                  const isSelected = selected ? sameDay(date, selected) : false
                  const isToday = sameDay(date, today)
                  return (
                    <button
                      key={toISODate(date)}
                      type="button"
                      onClick={() => chooseDay(date)}
                      className={`flex h-8 items-center justify-center rounded text-sm ${
                        isSelected
                          ? 'bg-sea text-white'
                          : inMonth
                            ? 'text-ink hover:bg-paper'
                            : 'text-line hover:bg-paper'
                      } ${isToday && !isSelected ? 'underline decoration-moss underline-offset-4' : ''}`}
                    >
                      {date.getDate()}
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {mode === 'months' && (
            <div className="grid grid-cols-3 gap-2">
              {MONTHS.map((month, index) => {
                const active = cursor.getMonth() === index
                const isCurrent = today.getFullYear() === cursor.getFullYear() && today.getMonth() === index
                return (
                  <button
                    key={month}
                    type="button"
                    onClick={() => {
                      setCursor(new Date(cursor.getFullYear(), index, 1))
                      setMode('days')
                    }}
                    className={`rounded px-2 py-2.5 text-sm ${
                      active
                        ? 'bg-sea text-white'
                        : 'text-ink hover:bg-paper'
                    } ${isCurrent && !active ? 'underline decoration-moss underline-offset-4' : ''}`}
                  >
                    {month.slice(0, 3)}
                  </button>
                )
              })}
            </div>
          )}

          {mode === 'years' && (
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 12 }, (_, index) => yearStart + index).map((year) => {
                const active = cursor.getFullYear() === year
                const isCurrent = today.getFullYear() === year
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => {
                      setCursor(new Date(year, cursor.getMonth(), 1))
                      setMode('months')
                    }}
                    className={`rounded px-2 py-2.5 text-sm ${
                      active
                        ? 'bg-sea text-white'
                        : 'text-ink hover:bg-paper'
                    } ${isCurrent && !active ? 'underline decoration-moss underline-offset-4' : ''}`}
                  >
                    {year}
                  </button>
                )
              })}
            </div>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <button
              type="button"
              onClick={() => {
                onChange('')
                setOpen(false)
              }}
              className="text-sm text-muted hover:text-ink"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => chooseDay(new Date())}
              className="text-sm text-moss hover:underline"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
