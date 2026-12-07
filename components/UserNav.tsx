'use client'

import { FormEvent, useEffect, useState } from 'react'
import Link from 'next/link'
import { TrackerUser } from '@/types'

interface UserNavProps {
  users: TrackerUser[]
  selectedUserId: string
  promptAdd: boolean
  onSelect: (userId: string) => void
  onUserAdded: (user: TrackerUser) => void
  onUserDeleted: (userId: string) => void
}

export default function UserNav({
  users,
  selectedUserId,
  promptAdd,
  onSelect,
  onUserAdded,
  onUserDeleted,
}: UserNavProps) {
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (promptAdd) setAdding(true)
  }, [promptAdd])

  const addUser = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, age: Number(age) }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to add user')
      onUserAdded(data)
      setName('')
      setAge('')
      setAdding(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add user')
    } finally {
      setSaving(false)
    }
  }

  const deleteUser = async (user: TrackerUser) => {
    if (!confirm(`Remove ${user.name}? Their reports will be deleted too.`)) return
    const response = await fetch(`/api/users/${user.id}`, { method: 'DELETE' })
    if (!response.ok) {
      alert('Failed to remove user. Please try again.')
      return
    }
    onUserDeleted(user.id)
  }

  return (
    <header className="bg-sea text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-8 gap-y-1 px-5">
        <div className="flex items-end gap-1">
          <Link href="/" className="border-b-2 border-sun py-4 font-serif text-xl tracking-tight">
            Records
          </Link>
          <Link href="/about" className="mb-3 ml-4 text-sm text-white/80 hover:text-white">
            About
          </Link>
        </div>
        <nav className="flex min-w-0 flex-1 flex-wrap items-end gap-x-1" aria-label="People">
          {users.map((user) => {
            const selected = user.id === selectedUserId
            return (
              <div key={user.id} className="flex items-center">
                <button
                  type="button"
                  onClick={() => onSelect(user.id)}
                  className={`border-b-2 px-3 py-4 text-sm ${
                    selected ? 'border-sun text-white' : 'border-transparent text-white/70 hover:text-white'
                  }`}
                >
                  {user.name}
                </button>
                {selected && (
                  <button
                    type="button"
                    onClick={() => deleteUser(user)}
                    className="mb-3 text-xs text-white/70 hover:text-white"
                    aria-label={`Remove ${user.name}`}
                  >
                    Remove
                  </button>
                )}
              </div>
            )
          })}
          <button
            type="button"
            onClick={() => {
              setAdding((open) => !open)
              setError('')
            }}
            className="mb-3 ml-2 text-sm text-sun hover:underline"
          >
            {adding ? 'Cancel' : 'Add person'}
          </button>
        </nav>
      </div>

      {adding && (
        <form
          onSubmit={addUser}
          className="border-t border-line bg-paper"
        >
          <div className="mx-auto grid max-w-6xl gap-3 px-5 py-4 sm:grid-cols-[1fr_7rem_auto] sm:items-end">
            <label className="block">
              <span className="label">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                maxLength={80}
                className="field"
              />
            </label>
            <label className="block">
              <span className="label">Age</span>
              <input
                type="number"
                min={0}
                max={120}
                value={age}
                onChange={(event) => setAge(event.target.value)}
                required
                className="field"
              />
            </label>
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-sun px-4 py-2.5 text-sm text-white hover:bg-sea disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
            {error && <p className="text-sm text-clay sm:col-span-3">{error}</p>}
          </div>
        </form>
      )}
    </header>
  )
}
