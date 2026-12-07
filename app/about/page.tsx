import type { Metadata } from 'next'
import Link from 'next/link'
import AboutTour from '@/components/AboutTour'

export const metadata: Metadata = {
  title: 'About · Records',
  description: 'What the health records app keeps track of',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="bg-sea text-white">
        <div className="mx-auto flex max-w-6xl items-end gap-1 px-5">
          <Link href="/" className="border-b-2 border-transparent py-4 font-serif text-xl tracking-tight hover:border-white/40">
            Records
          </Link>
          <Link href="/about" className="mb-0 ml-4 border-b-2 border-sun py-4 text-sm">
            About
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="font-serif text-4xl tracking-tight text-sea">About Records</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink">
          Records keeps health test results for the people in your household and shows how those results change over time. Step through the four parts, and try the examples.
        </p>

        <AboutTour />

        <p className="mt-8 text-sm leading-relaxed text-muted">
          The usual ranges are typical adult reference values. Laboratories differ by method, age, and sex, and this app does not diagnose or replace a clinician.
        </p>

        <Link href="/" className="mt-6 inline-block text-sm text-sea hover:underline">
          Back to records
        </Link>
      </div>
    </main>
  )
}
