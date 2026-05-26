'use client'

import { useState } from 'react'

interface Props {
  onAdd: (name: string, phone: string) => Promise<void>
}

export default function ContactForm({ onAdd }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) return
    setLoading(true)
    await onAdd(name.trim(), phone.trim())
    setName('')
    setPhone('')
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
      <input
        type="text"
        placeholder="이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="tel"
        placeholder="전화번호"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white font-semibold px-6 py-2 rounded-lg transition-colors"
      >
        {loading ? '저장 중...' : '추가'}
      </button>
    </form>
  )
}
