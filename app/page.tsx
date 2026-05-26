'use client'

import { useEffect, useState } from 'react'
import ContactForm from '@/components/ContactForm'
import ContactList from '@/components/ContactList'

interface Contact {
  id: string
  name: string
  phone: string
}

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [error, setError] = useState<string | null>(null)

  async function fetchContacts() {
    const res = await fetch('/api/contacts')
    if (!res.ok) { setError('데이터를 불러오지 못했습니다.'); return }
    setContacts(await res.json())
  }

  useEffect(() => { fetchContacts() }, [])

  async function handleAdd(name: string, phone: string) {
    const res = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    })
    if (!res.ok) { setError('연락처 추가에 실패했습니다.'); return }
    const created: Contact = await res.json()
    setContacts((prev) => [...prev, created])
  }

  async function handleUpdate(id: string, name: string, phone: string) {
    const res = await fetch(`/api/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone }),
    })
    if (!res.ok) { setError('연락처 수정에 실패했습니다.'); return }
    const updated: Contact = await res.json()
    setContacts((prev) => prev.map((c) => (c.id === id ? updated : c)))
  }

  async function handleDelete(id: string) {
    const res = await fetch(`/api/contacts/${id}`, { method: 'DELETE' })
    if (!res.ok) { setError('연락처 삭제에 실패했습니다.'); return }
    setContacts((prev) => prev.filter((c) => c.id !== id))
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700 font-bold">✕</button>
        </div>
      )}

      <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">연락처 추가</h2>
        <ContactForm onAdd={handleAdd} />
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-700 mb-3">
          연락처 목록 <span className="text-gray-400 font-normal text-sm">({contacts.length}명)</span>
        </h2>
        <ContactList contacts={contacts} onUpdate={handleUpdate} onDelete={handleDelete} />
      </section>
    </div>
  )
}
