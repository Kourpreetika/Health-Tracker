'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { TEST_TYPE_GROUPS, TestGroupTone } from '@/types'

const TONES: Record<
  TestGroupTone,
  {
    dot: string
    chip: string
    chipActive: string
    header: string
    row: string
    selected: string
    button: string
  }
> = {
  rose: {
    dot: 'bg-rose-500',
    chip: 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100',
    chipActive: 'border-rose-500 bg-rose-500 text-white shadow-md shadow-rose-200',
    header: 'text-rose-600',
    row: 'hover:bg-rose-50',
    selected: 'bg-rose-100 text-rose-900',
    button: 'border-rose-300 bg-rose-50',
  },
  amber: {
    dot: 'bg-amber-500',
    chip: 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100',
    chipActive: 'border-amber-500 bg-amber-500 text-white shadow-md shadow-amber-200',
    header: 'text-amber-700',
    row: 'hover:bg-amber-50',
    selected: 'bg-amber-100 text-amber-950',
    button: 'border-amber-300 bg-amber-50',
  },
  yellow: {
    dot: 'bg-yellow-400',
    chip: 'border-yellow-200 bg-yellow-50 text-yellow-800 hover:bg-yellow-100',
    chipActive: 'border-yellow-500 bg-yellow-400 text-yellow-950 shadow-md shadow-yellow-200',
    header: 'text-yellow-700',
    row: 'hover:bg-yellow-50',
    selected: 'bg-yellow-100 text-yellow-950',
    button: 'border-yellow-300 bg-yellow-50',
  },
  emerald: {
    dot: 'bg-emerald-500',
    chip: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100',
    chipActive: 'border-emerald-500 bg-emerald-500 text-white shadow-md shadow-emerald-200',
    header: 'text-emerald-700',
    row: 'hover:bg-emerald-50',
    selected: 'bg-emerald-100 text-emerald-950',
    button: 'border-emerald-300 bg-emerald-50',
  },
  cyan: {
    dot: 'bg-cyan-500',
    chip: 'border-cyan-200 bg-cyan-50 text-cyan-800 hover:bg-cyan-100',
    chipActive: 'border-cyan-500 bg-cyan-500 text-white shadow-md shadow-cyan-200',
    header: 'text-cyan-700',
    row: 'hover:bg-cyan-50',
    selected: 'bg-cyan-100 text-cyan-950',
    button: 'border-cyan-300 bg-cyan-50',
  },
  violet: {
    dot: 'bg-violet-500',
    chip: 'border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100',
    chipActive: 'border-violet-500 bg-violet-500 text-white shadow-md shadow-violet-200',
    header: 'text-violet-700',
    row: 'hover:bg-violet-50',
    selected: 'bg-violet-100 text-violet-950',
    button: 'border-violet-300 bg-violet-50',
  },
  pink: {
    dot: 'bg-pink-500',
    chip: 'border-pink-200 bg-pink-50 text-pink-700 hover:bg-pink-100',
    chipActive: 'border-pink-500 bg-pink-500 text-white shadow-md shadow-pink-200',
    header: 'text-pink-600',
    row: 'hover:bg-pink-50',
    selected: 'bg-pink-100 text-pink-950',
    button: 'border-pink-300 bg-pink-50',
  },
  blue: {
    dot: 'bg-blue-500',
    chip: 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100',
    chipActive: 'border-blue-500 bg-blue-500 text-white shadow-md shadow-blue-200',
    header: 'text-blue-700',
    row: 'hover:bg-blue-50',
    selected: 'bg-blue-100 text-blue-950',
    button: 'border-blue-300 bg-blue-50',
  },
  orange: {
    dot: 'bg-orange-500',
    chip: 'border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100',
    chipActive: 'border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-200',
    header: 'text-orange-700',
    row: 'hover:bg-orange-50',
    selected: 'bg-orange-100 text-orange-950',
    button: 'border-orange-300 bg-orange-50',
  },
}

interface TestTypePickerProps {
  id: string
  value: string
  onChange: (value: string) => void
}

export default function TestTypePicker({ id, value, onChange }: TestTypePickerProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeGroup, setActiveGroup] = useState<string>('all')
  const [highlight, setHighlight] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const keyboardNav = useRef(false)

  const selectedGroup = TEST_TYPE_GROUPS.find((group) => group.tests.includes(value))
  const selectedTone = selectedGroup ? TONES[selectedGroup.tone] : null

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return TEST_TYPE_GROUPS.filter((group) => activeGroup === 'all' || group.label === activeGroup)
      .map((group) => ({
        ...group,
        tests: group.tests.filter(
          (test) =>
            !q ||
            test.toLowerCase().includes(q) ||
            group.label.toLowerCase().includes(q) ||
            group.short.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.tests.length > 0)
  }, [query, activeGroup])

  const flatTests = useMemo(
    () => visibleGroups.flatMap((group) => group.tests.map((test) => ({ test, group }))),
    [visibleGroups]
  )

  const showOther =
    (activeGroup === 'all' || activeGroup === 'other') &&
    (!query.trim() || 'other'.startsWith(query.trim().toLowerCase()) || 'custom'.startsWith(query.trim().toLowerCase()))

  const optionCount = flatTests.length + (showOther ? 1 : 0)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [open])

  useEffect(() => {
    if (open) {
      searchRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    setHighlight(0)
  }, [query, activeGroup])

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = 0
    }
  }, [open, query, activeGroup])

  useEffect(() => {
    if (!keyboardNav.current || !listRef.current) return
    keyboardNav.current = false
    listRef.current.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [highlight])

  const choose = (next: string) => {
    onChange(next)
    setOpen(false)
    setQuery('')
    setActiveGroup('all')
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setOpen(false)
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      keyboardNav.current = true
      setHighlight((current) => Math.min(current + 1, Math.max(optionCount - 1, 0)))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      keyboardNav.current = true
      setHighlight((current) => Math.max(current - 1, 0))
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      if (highlight < flatTests.length) {
        const item = flatTests[highlight]
        if (item) choose(item.test)
      } else if (showOther) {
        choose('Other')
      }
    }
  }

  let optionIndex = 0

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="field flex items-center gap-3 text-left"
      >
        <span
          className={`h-3 w-3 shrink-0 rounded-full ${selectedTone ? selectedTone.dot : 'bg-gray-300'}`}
        />
        <span className="min-w-0 flex-1">
          <span className={`block truncate ${value ? 'text-gray-900' : 'text-gray-400'}`}>
            {value || 'Select test type'}
          </span>
          {selectedGroup && (
            <span className={`block text-xs font-semibold ${selectedTone?.header}`}>{selectedGroup.label}</span>
          )}
        </span>
        <svg
          className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 z-50 mt-1 overflow-hidden rounded-md border border-line bg-card shadow-sm"
          onKeyDown={onKeyDown}
        >
          <div className="border-b border-line bg-paper p-3">
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tests"
              className="field"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setActiveGroup('all')}
                className={`shrink-0 rounded border px-2 py-1 text-xs ${
                  activeGroup === 'all'
                    ? 'border-gray-900 bg-gray-900 text-white'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                All
              </button>
              {TEST_TYPE_GROUPS.map((group) => {
                const tone = TONES[group.tone]
                const active = activeGroup === group.label
                return (
                  <button
                    key={group.label}
                    type="button"
                    onClick={() => setActiveGroup(group.label)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded border px-2 py-1 text-xs ${
                      active ? tone.chipActive : tone.chip
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${active ? 'bg-white' : tone.dot}`} />
                    {group.short}
                  </button>
                )
              })}
            </div>
          </div>

          <div ref={listRef} role="listbox" aria-label="Test types" className="max-h-72 overflow-y-auto p-2">
            {visibleGroups.map((group) => {
              const tone = TONES[group.tone]
              return (
                <div key={group.label} className="mb-2">
                  <div className={`sticky top-0 z-10 flex items-center gap-2 bg-white/95 px-2 py-1.5 text-xs font-bold uppercase tracking-wide backdrop-blur-sm ${tone.header}`}>
                    <span className={`h-2.5 w-2.5 rounded-full ${tone.dot}`} />
                    {group.label}
                  </div>
                  {group.tests.map((test) => {
                    const index = optionIndex
                    optionIndex += 1
                    const selected = value === test
                    const active = highlight === index
                    return (
                      <button
                        key={test}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        data-active={active}
                        onMouseEnter={() => setHighlight(index)}
                        onClick={() => choose(test)}
                        className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium ${
                          selected ? tone.selected : `text-gray-800 ${tone.row}`
                        } ${active ? 'ring-2 ring-inset ring-current/20' : ''}`}
                      >
                        <span className={`h-2 w-2 shrink-0 rounded-full ${tone.dot}`} />
                        <span className="flex-1">{test}</span>
                        {selected && (
                          <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414L8.75 11.836l6.543-6.543a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </button>
                    )
                  })}
                </div>
              )
            })}

            {showOther && (
              <button
                type="button"
                role="option"
                aria-selected={value === 'Other'}
                data-active={highlight === flatTests.length}
                onMouseEnter={() => setHighlight(flatTests.length)}
                onClick={() => choose('Other')}
                className={`flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm font-medium ${
                  value === 'Other' ? 'bg-gray-200 text-gray-900' : 'text-gray-700 hover:bg-gray-50'
                } ${highlight === flatTests.length ? 'ring-2 ring-inset ring-gray-300' : ''}`}
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-gray-400" />
                Other
              </button>
            )}

            {optionCount === 0 && (
              <p className="px-3 py-6 text-center text-sm font-medium text-gray-500">No tests match that search.</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
