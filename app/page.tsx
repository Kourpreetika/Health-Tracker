'use client'

import { useState, useEffect, useRef } from 'react'
import AddReportForm from '@/components/AddReportForm'
import ReportsList from '@/components/ReportsList'
import ProgressChart, { ChartPeriod } from '@/components/ProgressChart'
import UserNav from '@/components/UserNav'
import { GrowingChart, PulseScene, ReadingPages, SunMark } from '@/components/MotionArt'
import { HealthReport, TrackerUser } from '@/types'

export default function Home() {
  const [reports, setReports] = useState<HealthReport[]>([])
  const [users, setUsers] = useState<TrackerUser[]>([])
  const [selectedUserId, setSelectedUserId] = useState('')
  const [selectedTestTypes, setSelectedTestTypes] = useState<string[]>([])
  const [chartPeriod, setChartPeriod] = useState<ChartPeriod>('monthly')
  const [loading, setLoading] = useState(true)
  const [usersReady, setUsersReady] = useState(false)
  const knownTestTypes = useRef<string[]>([])

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    knownTestTypes.current = []
    setSelectedTestTypes([])
    if (!selectedUserId) {
      setReports([])
      setLoading(false)
      return
    }
    setReports([])
    setLoading(true)
    fetchReports(selectedUserId)
  }, [selectedUserId])

  const syncSelectedTests = (data: HealthReport[]) => {
    const types = Array.from(new Set(data.map((report) => report.testType)))
    const previous = knownTestTypes.current
    setSelectedTestTypes((current) => {
      if (previous.length === 0) return types
      const newcomers = types.filter((type) => !previous.includes(type))
      return [...current.filter((type) => types.includes(type)), ...newcomers]
    })
    knownTestTypes.current = types
  }

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users')
      const data: TrackerUser[] = await response.json()
      const nextUsers = Array.isArray(data) ? data : []
      setUsers(nextUsers)
      setSelectedUserId((current) => current || nextUsers[0]?.id || '')
      if (nextUsers.length === 0) setLoading(false)
    } catch (error) {
      console.error('Error fetching users:', error)
      setLoading(false)
    } finally {
      setUsersReady(true)
    }
  }

  const fetchReports = async (userId: string) => {
    try {
      const response = await fetch(`/api/reports?userId=${encodeURIComponent(userId)}`)
      const data: HealthReport[] = await response.json()
      setReports(Array.isArray(data) ? data : [])
      syncSelectedTests(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching reports:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReportAdded = () => {
    if (selectedUserId) fetchReports(selectedUserId)
  }

  const handleReportDeleted = () => {
    if (selectedUserId) fetchReports(selectedUserId)
  }

  const handleUserAdded = (user: TrackerUser) => {
    setUsers((current) => [...current, user])
    setSelectedUserId(user.id)
  }

  const handleUserDeleted = (userId: string) => {
    const remaining = users.filter((user) => user.id !== userId)
    setUsers(remaining)
    if (selectedUserId === userId) setSelectedUserId(remaining[0]?.id || '')
  }

  const selectedUser = users.find((user) => user.id === selectedUserId)

  const availableTestTypes: string[] = Array.from(new Set(reports.map((report) => report.testType)))
  const chartColors = ['#1e3a5f', '#c56a3a', '#2f6a4e', '#8a5a44', '#3d5a80', '#9d3c3c']

  const toggleTestType = (type: string) => {
    setSelectedTestTypes((current) =>
      current.includes(type) ? current.filter((item) => item !== type) : [...current, type]
    )
  }

  return (
    <main className="min-h-screen bg-paper text-ink">
      <UserNav
        users={users}
        selectedUserId={selectedUserId}
        promptAdd={usersReady && users.length === 0}
        onSelect={setSelectedUserId}
        onUserAdded={handleUserAdded}
        onUserDeleted={handleUserDeleted}
      />

      <div className="mx-auto max-w-6xl px-5 py-8">
        <div className="rise-in mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-4xl tracking-tight text-sea">
              {selectedUser ? selectedUser.name : 'Add a person'}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {selectedUser
                ? `${selectedUser.age} years${reports.length ? ` · ${reports.length} ${reports.length === 1 ? 'reading' : 'readings'}` : ''}`
                : 'Name and age go in the bar above'}
            </p>
          </div>
          <PulseScene />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[320px_1fr]">
          <section className="rise-in relative z-20 rounded-lg border border-line border-t-4 border-t-sun bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-sun">New reading</h2>
              <SunMark />
            </div>
            {selectedUser ? (
              <AddReportForm userId={selectedUser.id} onReportAdded={handleReportAdded} />
            ) : (
              <p className="text-sm leading-relaxed text-muted">
                Add a person first. Readings stay with whoever you have selected.
              </p>
            )}
          </section>

          <section className="rise-in rounded-lg border border-line border-t-4 border-t-sea bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-sea">Progress</h2>
              <GrowingChart />
            </div>
            {loading ? (
              <p className="py-16 text-center text-sm text-muted">Loading readings…</p>
            ) : reports.length === 0 ? (
              <p className="py-16 text-center text-sm text-muted">
                {selectedUser
                  ? `Nothing recorded for ${selectedUser.name} yet.`
                  : 'Readings will show here after you add a person.'}
              </p>
            ) : (
              <>
                <div className="mb-5">
                  <div className="mb-4 inline-flex rounded-md border border-line bg-sand p-0.5">
                    {(
                      [
                        ['readings', 'Each reading'],
                        ['monthly', 'Monthly'],
                        ['yearly', 'Yearly'],
                      ] as [ChartPeriod, string][]
                    ).map(([period, label]) => (
                      <button
                        key={period}
                        type="button"
                        onClick={() => setChartPeriod(period)}
                        className={`rounded px-3 py-1.5 text-sm ${
                          chartPeriod === period ? 'bg-sea text-white' : 'text-sea hover:bg-wash'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <p className="text-sm text-muted">On the chart</p>
                    <button
                      type="button"
                      onClick={() => setSelectedTestTypes(availableTestTypes)}
                      className="text-sm text-sea hover:underline"
                    >
                      Show all
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {availableTestTypes.map((type, index) => {
                      const active = selectedTestTypes.includes(type)
                      const color = chartColors[index % chartColors.length]
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => toggleTestType(type)}
                          className={`inline-flex items-center gap-2 rounded-md border px-2.5 py-1 text-sm ${
                            active ? 'border-transparent text-white' : 'border-line bg-white text-ink hover:bg-wash'
                          }`}
                          style={active ? { backgroundColor: color } : undefined}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: active ? 'white' : color }}
                          />
                          {type}
                        </button>
                      )
                    })}
                  </div>
                </div>
                {selectedTestTypes.length === 0 ? (
                  <p className="py-12 text-center text-sm text-muted">Choose a test to draw its chart.</p>
                ) : (
                  <div className="space-y-4">
                    {selectedTestTypes.map((type) => (
                      <ProgressChart
                        key={type}
                        reports={reports.filter((report) => report.testType === type)}
                        testType={type}
                        color={chartColors[availableTestTypes.indexOf(type) % chartColors.length]}
                        period={chartPeriod}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        <section className="rise-in mt-6 rounded-lg border border-line border-t-4 border-t-moss bg-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-serif text-2xl text-moss">Readings</h2>
            <div className="flex items-center gap-3">
              {reports.length > 0 && (
                <p className="text-sm text-muted">{reports.length} total</p>
              )}
              <ReadingPages />
            </div>
          </div>
          {loading ? (
            <p className="py-8 text-center text-sm text-muted">Loading readings…</p>
          ) : (
            <ReportsList reports={reports} onReportDeleted={handleReportDeleted} />
          )}
        </section>
      </div>
    </main>
  )
}

