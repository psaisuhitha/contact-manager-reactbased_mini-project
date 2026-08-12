import { Trash2, Phone } from "lucide-react";
import { tabColorFor } from "../utils/tabColor";

// Props:
// - contact: { id, name, phone }
// - onDelete: function passed down, called with contact.id
export default function ContactCard({ contact, onDelete }) {
  const initials = contact.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const tabColor = tabColorFor(contact.name);

  return (
    <li className="contact-card" style={{ "--tab-color": tabColor }}>
      <span className="tab" />
      <div className="avatar" style={{ background: tabColor }}>
        {initials}
      </div>
      <div className="contact-info">
        <p className="contact-name">{contact.name}</p>
        <p className="contact-phone">
          <Phone size={11} /> {contact.phone}
        </p>
      </div>
      <button
        className="btn-delete"
        onClick={() => onDelete(contact.id)}
        aria-label={`Remove ${contact.name}`}
      >
        <Trash2 size={15} />
      </button>
    </li>
  );
}
