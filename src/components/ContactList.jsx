import { Inbox } from "lucide-react";
import ContactCard from "./ContactCard";

// Props:
// - contacts: array of contact objects to render
// - onDelete: passed straight through to each ContactCard
export default function ContactList({ contacts, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <Inbox size={26} strokeWidth={1.5} />
        <p>No contacts yet. Add your first one above.</p>
      </div>
    );
  }

  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        // key must be unique & stable - React uses it to track
        // which list item is which across re-renders
        <ContactCard key={contact.id} contact={contact} onDelete={onDelete} />
      ))}
    </ul>
  );
}
