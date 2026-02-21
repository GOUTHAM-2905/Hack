import { useState } from "react";
import { Search } from "lucide-react";

function SearchBar({ className = "" }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    console.log("Searching:", query);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className={`w-full max-w-4xl mx-auto ${className}`}>
      <div className="flex items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-6 py-4 shadow-2xl hover:shadow-white/10 transition duration-300">

        {/* Icon */}
        <Search className="text-white/70 mr-3" size={22} />

        {/* Input */}
        <input
          type="text"
          placeholder="Ask anything..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none text-white placeholder-white/60 text-lg"
        />

        {/* Button */}
        <button
          onClick={handleSearch}
          className="ml-4 bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-200 transition duration-300"
        >
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;