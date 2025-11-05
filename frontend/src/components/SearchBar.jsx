import React from "react"

function SearchBar({ query, setQuery, handleSearch, loading }) {
  const onKeyPress = (e) => {
    if (e.key === "Enter") handleSearch()
  }

  return (
    <div className="flex items-center w-full bg-white/5 border border-white/10 rounded-lg p-2 mt-8 focus-within:border-teal-400/60 transition">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={onKeyPress}
        placeholder="Type your legal question or keyword..."
        className="flex-1 bg-transparent outline-none px-3 text-sm text-gray-200 placeholder-gray-500"
      />
      <button
        onClick={handleSearch}
        disabled={loading}
        className={`ml-2 px-4 py-2 text-sm rounded-md font-medium ${
          loading
            ? "bg-teal-500/30 text-gray-300 cursor-not-allowed"
            : "bg-teal-500 hover:bg-teal-600 text-white transition"
        }`}
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </div>
  )
}

export default SearchBar;
