import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import ContactForm from "./components/ContactForm";
import SearchBar from "./components/SearchBar";
import ContactList from "./components/ContactList";

export default function App() {
  // "Lifting state up": contacts + searchTerm live here because
  // multiple child components need to read or change them.
  const [contacts, setContacts] = useLocalStorage("contacts", [
    { id: 1, name: "Ravi Kumar", phone: "9876543210" },
    { id: 2, name: "Priya Sharma", phone: "9123456789" },
  ]);
  const [searchTerm, setSearchTerm] = useState("");

  const addContact = (newContact) => {
    setContacts((prev) => [...prev, { id: Date.now(), ...newContact }]);
  };

  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  // Derived data - recalculated every render, never stored as
  // its own state (avoids it going out of sync with `contacts`)
  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page">
      <div className="app-shell">
        <header className="app-header">
          <span className="eyebrow">Directory</span>
          <h1>Contacts</h1>
          <p className="subtitle">
            {contacts.length} saved · {filteredContacts.length} showing
          </p>
        </header>

        <ContactForm onAddContact={addContact} />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <ContactList contacts={filteredContacts} onDelete={deleteContact} />
      </div>
    </div>
  );
}
