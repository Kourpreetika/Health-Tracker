'use client'

import { useState } from 'react'
import { HealthReport } from '@/types'
import { parseReportDate } from '@/lib/dates'
import { format } from 'date-fns'

interface ReportsListProps {
  reports: HealthReport[]
  onReportDeleted: () => void
}

export default function ReportsList({ reports, onReportDeleted }: ReportsListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const isWithinNormalRange = (report: HealthReport): boolean | null => {
    if (report.value === null || report.normalRangeMin === null || report.normalRangeMax === null) {
      return null
    }
    return report.value >= report.normalRangeMin && report.value <= report.normalRangeMax
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this report?')) return

    setDeletingId(id)
    try {
      const response = await fetch(`/api/reports/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete report')
      onReportDeleted()
    } catch (error) {
      console.error('Error deleting report:', error)
      alert('Failed to delete report. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  const groupedReports = reports.reduce((groups, report) => {
    const monthKey = format(parseReportDate(report.testDate), 'MMMM yyyy')
    if (!groups[monthKey]) groups[monthKey] = []
    groups[monthKey].push(report)
    return groups
  }, {} as Record<string, HealthReport[]>)

  const sortedMonths = Object.keys(groupedReports).sort((a, b) => new Date(b).getTime() - new Date(a).getTime())

  if (reports.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-muted">No readings yet.</p>
    )
  }

  return (
    <div className="space-y-8">
      {sortedMonths.map((month) => (
        <section key={month}>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-lg text-ink">{month}</h3>
            <p className="text-sm text-muted">
              {groupedReports[month].length} {groupedReports[month].length === 1 ? 'reading' : 'readings'}
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {groupedReports[month]
              .sort((a, b) => parseReportDate(b.testDate).getTime() - parseReportDate(a.testDate).getTime())
              .map((report) => {
                const status = isWithinNormalRange(report)
                const accent =
                  status === null
                    ? 'border-line border-l-sea bg-card'
                    : status
                      ? 'border-line border-l-moss bg-sage'
                      : 'border-line border-l-clay bg-sand'
                return (
                  <article key={report.id} className={`flex flex-col gap-2 rounded-md border border-l-4 p-4 ${accent}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="truncate text-base text-ink">{report.testType}</h4>
                        <p className="mt-0.5 text-sm text-muted">
                          {format(parseReportDate(report.testDate), 'MMM d, yyyy')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDelete(report.id)}
                        disabled={deletingId === report.id}
                        className="shrink-0 text-sm text-muted hover:text-clay disabled:opacity-50"
                      >
                        {deletingId === report.id ? 'Deleting…' : 'Delete'}
                      </button>
                    </div>

                    {report.value !== null && (
                      <div className="flex flex-wrap items-end justify-between gap-3">
                        <p className="font-serif text-3xl tracking-tight text-ink">
                          {report.value}
                          {report.unit && <span className="ml-1 font-sans text-base text-muted">{report.unit}</span>}
                        </p>
                        {status !== null && (
                          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${status ? 'bg-white text-moss' : 'bg-white text-clay'}`}>
                            {status ? 'In range' : 'Outside range'}
                          </span>
                        )}
                      </div>
                    )}

                    {(report.normalRangeMin !== null || report.normalRangeMax !== null) && (
                      <p className="text-sm text-muted">
                        Normal range{' '}
                        {report.normalRangeMin !== null && report.normalRangeMax !== null
                          ? `${report.normalRangeMin}–${report.normalRangeMax}`
                          : report.normalRangeMin !== null
                            ? `≥ ${report.normalRangeMin}`
                            : `≤ ${report.normalRangeMax}`}
                        {report.unit ? ` ${report.unit}` : ''}
                      </p>
                    )}

                    {report.notes && <p className="text-sm leading-relaxed text-muted">{report.notes}</p>}
                  </article>
                )
              })}
          </div>
        </section>
      ))}
    </div>
  )
}
