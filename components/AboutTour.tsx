'use client'

import { useState } from 'react'

const steps = [
  {
    id: 'people',
    label: 'People',
    title: 'One place for each person',
    body: 'Add the people you look after, with a name and an age. Try the two names. Their readings do not mix.',
    panel: 'border-line bg-wash text-sea',
  },
  {
    id: 'reading',
    label: 'Readings',
    title: 'A reading for each test',
    body: 'Pick a test. The unit and the usual range fill in on their own. You can still change the unit and add a note.',
    panel: 'border-line bg-sand text-ink',
  },
  {
    id: 'charts',
    label: 'Charts',
    title: 'Charts over time',
    body: 'Each test has its own chart. Switch the view and the same cholesterol results regroup.',
    panel: 'border-line bg-wash text-sea',
  },
  {
    id: 'list',
    label: 'List',
    title: 'A list you can scan',
    body: 'Readings are grouped by month. Open a card to see why it is marked in range or outside it.',
    panel: 'border-line bg-sage text-moss',
  },
] as const

const people = [
  {
    name: 'Asha',
    age: 34,
    readings: [
      { test: 'Cholesterol', value: '98 mg/dL' },
      { test: 'Pulse', value: '72 bpm' },
    ],
  },
  {
    name: 'Rohan',
    age: 41,
    readings: [{ test: 'Hemoglobin', value: '14.2 g/dL' }],
  },
]

const tests = [
  { name: 'Hemoglobin', unit: 'g/dL', min: 12, max: 17.5 },
  { name: 'Cholesterol', unit: 'mg/dL', min: 0, max: 200 },
  { name: 'Pulse', unit: 'bpm', min: 60, max: 100 },
]

const chartViews = {
  readings: {
    label: 'Each reading',
    points: [
      { label: 'Dec', value: 89 },
      { label: 'Jan', value: 89 },
      { label: 'Feb', value: 98 },
    ],
  },
  monthly: {
    label: 'Monthly',
    points: [
      { label: 'Dec', value: 89 },
      { label: 'Jan', value: 89 },
      { label: 'Feb', value: 98 },
    ],
  },
  yearly: {
    label: 'Yearly',
    points: [
      { label: '2026', value: 89 },
      { label: '2027', value: 93.5 },
    ],
  },
} as const

const sampleCards = [
  {
    month: 'February 2027',
    test: 'Cholesterol',
    value: '98 mg/dL',
    range: 'Usual range 0–200 mg/dL',
    ok: true,
    why: '98 sits between 0 and 200, so the card stays green.',
  },
  {
    month: 'December 2026',
    test: 'Pulse',
    value: '53 bpm',
    range: 'Usual range 60–100 bpm',
    ok: false,
    why: '53 is below 60, so the card turns rose.',
  },
]

export default function AboutTour() {
  const [step, setStep] = useState(0)
  const current = steps[step]

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="How Records works">
        {steps.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={step === index}
            onClick={() => setStep(index)}
            className={`rounded-md px-3 py-1.5 text-sm ${
              step === index ? 'bg-sea text-white' : 'bg-white text-sea hover:bg-wash'
            }`}
          >
            {index + 1}. {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        <section className={`rounded-lg border p-5 ${current.panel}`}>
          <h2 className="font-serif text-2xl">{current.title}</h2>
          <p className="mt-2 leading-relaxed">{current.body}</p>
          <div className="mt-5 flex gap-3 text-sm">
            <button
              type="button"
              onClick={() => setStep((value) => (value === 0 ? steps.length - 1 : value - 1))}
              className="text-inherit underline-offset-2 hover:underline"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => setStep((value) => (value + 1) % steps.length)}
              className="text-inherit underline-offset-2 hover:underline"
            >
              Next
            </button>
          </div>
        </section>
        <div className="rounded-lg border border-line bg-card p-5">
          {current.id === 'people' && <PeopleDemo />}
          {current.id === 'reading' && <ReadingDemo />}
          {current.id === 'charts' && <ChartDemo />}
          {current.id === 'list' && <ListDemo />}
        </div>
      </div>
    </div>
  )
}

function PeopleDemo() {
  const [who, setWho] = useState(0)
  const person = people[who]

  return (
    <div>
      <p className="text-sm text-muted">Click a person</p>
      <div className="mt-3 flex gap-2">
        {people.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setWho(index)}
            className={`rounded-md border px-3 py-1.5 text-sm ${
              who === index ? 'border-sea bg-sea text-white' : 'border-line bg-white text-ink'
            }`}
          >
            {item.name}, {item.age}
          </button>
        ))}
      </div>
      <ul className="mt-4 space-y-2">
        {person.readings.map((reading) => (
          <li key={reading.test} className="rounded-md bg-wash px-3 py-2 text-sm text-sea">
            <span className="font-medium">{reading.test}</span>
            <span className="ml-2 text-ink">{reading.value}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">{person.name}’s list only.</p>
    </div>
  )
}

function ReadingDemo() {
  const [picked, setPicked] = useState(0)
  const test = tests[picked]

  return (
    <div>
      <p className="text-sm text-muted">Click a test</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tests.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setPicked(index)}
            className={`rounded-md border px-3 py-1.5 text-sm ${
              picked === index ? 'border-sun bg-sun text-white' : 'border-line bg-white text-ink'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="mt-4 rounded-md bg-sand px-3 py-2 text-sm text-sun">
        Usual range {test.min}–{test.max} {test.unit}
      </p>
    </div>
  )
}

function ChartDemo() {
  const [view, setView] = useState<keyof typeof chartViews>('monthly')
  const chart = chartViews[view]
  const tallest = Math.max(...chart.points.map((point) => point.value))

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(chartViews) as Array<keyof typeof chartViews>).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setView(key)}
            className={`rounded-md px-3 py-1.5 text-sm ${
              view === key ? 'bg-sea text-white' : 'bg-wash text-sea'
            }`}
          >
            {chartViews[key].label}
          </button>
        ))}
      </div>
      <div className="mt-5 flex h-36 items-end gap-4">
        {chart.points.map((point) => (
          <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
            <div
              className="w-full max-w-12 rounded-t bg-sea transition-all duration-300"
              style={{ height: `${(point.value / tallest) * 100}%` }}
            />
            <span className="text-xs text-muted">{point.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">Cholesterol, {chart.label.toLowerCase()}.</p>
    </div>
  )
}

function ListDemo() {
  const [open, setOpen] = useState<number | null>(0)
  const card = open === null ? null : sampleCards[open]

  return (
    <div>
      <p className="text-sm text-muted">Open a reading</p>
      <div className="mt-3 space-y-2">
        {sampleCards.map((item, index) => (
          <button
            key={item.test}
            type="button"
            onClick={() => setOpen(open === index ? null : index)}
            className={`w-full rounded-md border border-l-4 px-3 py-2 text-left text-sm ${
              item.ok ? 'border-line border-l-moss bg-sage' : 'border-line border-l-clay bg-sand'
            }`}
          >
            <span className="block text-xs text-muted">{item.month}</span>
            <span className="mt-1 flex items-baseline justify-between gap-3">
              <span>
                {item.test} · {item.value}
              </span>
              <span className={item.ok ? 'text-moss' : 'text-clay'}>
                {item.ok ? 'In range' : 'Outside range'}
              </span>
            </span>
          </button>
        ))}
      </div>
      {card && <p className="mt-3 text-sm text-ink">{card.why}</p>}
    </div>
  )
}
