'use client'

import { useState, useEffect } from 'react'
import { CreateReportInput, DEFAULT_NORMAL_RANGES, EXTRA_DEFAULT_UNITS, UNIT_OPTIONS } from '@/types'
import TestTypePicker from '@/components/TestTypePicker'
import DatePicker from '@/components/DatePicker'

interface AddReportFormProps {
  userId: string
  onReportAdded: () => void
}

export default function AddReportForm({ userId, onReportAdded }: AddReportFormProps) {
  const [formData, setFormData] = useState<CreateReportInput>({
    testType: '',
    testDate: new Date().toISOString().split('T')[0],
    value: null,
    unit: '',
    normalRangeMin: null,
    normalRangeMax: null,
    notes: '',
  })
  const [customTestType, setCustomTestType] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Auto-populate normal range and unit when test type is selected
  useEffect(() => {
    const defaultRange =
      formData.testType && formData.testType !== 'Other'
        ? DEFAULT_NORMAL_RANGES[formData.testType]
        : undefined
    const defaultUnit = defaultRange?.unit || EXTRA_DEFAULT_UNITS[formData.testType] || ''
    setFormData(prev => ({
      ...prev,
      normalRangeMin: defaultRange ? defaultRange.min : null,
      normalRangeMax: defaultRange ? defaultRange.max : null,
      unit: defaultUnit,
    }))
  }, [formData.testType])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const testType = formData.testType === 'Other' ? customTestType : formData.testType

      if (!testType) {
        setError('Please select or enter a test type')
        setLoading(false)
        return
      }

      if (!formData.testDate) {
        setError('Please choose a test date')
        setLoading(false)
        return
      }

      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          userId,
          testType,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create report')
      }

      // Reset form
      setFormData({
        testType: '',
        testDate: new Date().toISOString().split('T')[0],
        value: null,
        unit: '',
        normalRangeMin: null,
        normalRangeMax: null,
        notes: '',
      })
      setCustomTestType('')
      onReportAdded()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">
          Test
        </label>
        <TestTypePicker
          id="test-type"
          value={formData.testType}
          onChange={(testType) => setFormData({ ...formData, testType })}
        />
      </div>

      {formData.testType === 'Other' && (
        <div>
          <label className="label">
            Custom test
          </label>
          <input
            type="text"
            value={customTestType}
            onChange={(e) => setCustomTestType(e.target.value)}
            placeholder="Name of the test"
            className="field"
            required
          />
        </div>
      )}

      <div>
        <label className="label">
          Date
        </label>
        <DatePicker
          value={formData.testDate}
          onChange={(testDate) => setFormData({ ...formData, testDate })}
        />
      </div>

      <div>
        <label className="label">
          Value
        </label>
        <input
          type="number"
          step="any"
          value={formData.value || ''}
          onChange={(e) =>
            setFormData({
              ...formData,
              value: e.target.value ? parseFloat(e.target.value) : null,
            })
          }
          placeholder="25.5"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="report-unit" className="label">
          Unit
        </label>
        <select
          id="report-unit"
          value={formData.unit || ''}
          onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
          disabled={!formData.testType}
          className="field"
        >
          <option value="">None</option>
          {(formData.unit && !UNIT_OPTIONS.includes(formData.unit)
            ? [formData.unit, ...UNIT_OPTIONS]
            : UNIT_OPTIONS
          ).map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </div>

      {formData.testType && formData.testType !== 'Other' && formData.normalRangeMin !== null && formData.normalRangeMax !== null && (
        <p className="rounded-md bg-wash px-3 py-2 text-sm text-sea">
          Usual range {formData.normalRangeMin}–{formData.normalRangeMax}{' '}
          {DEFAULT_NORMAL_RANGES[formData.testType]?.unit}
        </p>
      )}
      {formData.testType && formData.testType !== 'Other' && formData.normalRangeMin === null && (
        <p className="text-sm text-muted">No numeric range for this test.</p>
      )}

      <div>
        <label className="label">
          Notes
        </label>
        <textarea
          value={formData.notes || ''}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Optional"
          rows={3}
          className="field resize-none"
        />
      </div>

      {error && (
        <p className="text-sm text-clay">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-md bg-sun py-2.5 text-sm text-white hover:bg-sea disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? 'Saving…' : 'Save reading'}
      </button>
    </form>
  )
}

