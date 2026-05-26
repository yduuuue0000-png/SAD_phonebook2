'use client'

import { useState } from 'react'

interface Contact {
  id: string
  name: string
  phone: string
}

interface Props {
  contact: Contact
  onUpdate: (id: string, name: string, phone: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function ContactItem({ contact, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(contact.name)
  const [phone, setPhone] = useState(contact.phone)
  const [loading, setLoading] = useState(false)

  async function handleSave() {
    if (!name.trim() || !phone.trim()) return
    setLoading(true)
    await onUpdate(contact.id, name.trim(), phone.trim())
    setLoading(false)
    setEditing(false)
  }

  function handleCancel() {
    setName(contact.name)
    setPhone(contact.phone)
    setEditing(false)
  }

  async function handleDelete() {
    if (!confirm(`"${contact.name}" 연락처를 삭제할까요?`)) return
    setLoading(true)
    await onDelete(contact.id)
    setLoading(false)
  }

  if (editing) {
    return (
      <div className="flex flex-col sm:flex-row gap-2 items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={loading}
            className="bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors"
          >
            저장
          </button>
          <button
            onClick={handleCancel}
            disabled={loading}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded-lg transition-colors"
          >
            취소
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
      <div>
        <p className="font-semibold text-gray-900">{contact.name}</p>
        <p className="text-gray-500 text-sm">{contact.phone}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setEditing(true)}
          className="text-blue-500 hover:text-blue-700 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
        >
          수정
        </button>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="text-red-500 hover:text-red-700 disabled:opacity-50 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
        >
          삭제
        </button>
      </div>
    </div>
  )
}
