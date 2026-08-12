import { Search } from "lucide-react";

// Props:
// - searchTerm: current value (state lives in App)
// - setSearchTerm: setter function to update that state
export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="search-wrap">
      <Search size={15} className="search-icon" />
      <input
        type="text"
        placeholder="Search by name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="input search-input"
      />
    </div>
  );
}
