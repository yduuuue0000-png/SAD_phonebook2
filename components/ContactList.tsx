import ContactItem from './ContactItem'

interface Contact {
  id: string
  name: string
  phone: string
}

interface Props {
  contacts: Contact[]
  onUpdate: (id: string, name: string, phone: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function ContactList({ contacts, onUpdate, onDelete }: Props) {
  if (contacts.length === 0) {
    return (
      <p className="text-center text-gray-400 py-12">저장된 연락처가 없습니다.</p>
    )
  }

  return (
    <div className="flex flex-col gap-2">
      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
