import { useState } from "react";
import { UserPlus } from "lucide-react";

// Props:
// - onAddContact: function passed down from App, called on submit
//   (this is the child -> parent communication pattern)
export default function ContactForm({ onAddContact }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the browser's default full-page reload

    if (name.trim() === "" || phone.trim() === "") {
      setError("Enter a name and a phone number.");
      return;
    }
    if (phone.trim().length !== 10 || isNaN(phone.trim())) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    onAddContact({ name: name.trim(), phone: phone.trim() });

    setName("");
    setPhone("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <div className="form-row">
        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input"
        />
        <input
          type="text"
          placeholder="10-digit phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="input"
        />
        <button type="submit" className="btn-primary">
          <UserPlus size={16} />
          Add
        </button>
      </div>
      {error && <p className="error-text">{error}</p>}
    </form>
  );
}
