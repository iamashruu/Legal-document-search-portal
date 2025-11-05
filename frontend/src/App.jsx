import React, { useState, useEffect } from "react";
import { searchDocuments } from "./api";
import SearchBar from "./components/SearchBar";
import Results from "./components/Results";
import {FaBalanceScale} from 'react-icons/fa'

function App() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const prev = JSON.parse(localStorage.getItem("history") || "[]");
    setHistory(prev);
  }, []);

  const handleSearch = async (q) => {
    const trimmed = q.trim();
    if (!trimmed) {
      setError("Please enter a valid search term.");
      return;
    }

    setError("");
    setLoading(true);
    setData(null);
    setSearched(true);

    try {
      const result = await searchDocuments(trimmed);
      setData(result);

      // update recent search history
      const prev = JSON.parse(localStorage.getItem("history") || "[]");
      const updated = [trimmed, ...prev.filter((x) => x !== trimmed)].slice(
        0,
        5
      );
      localStorage.setItem("history", JSON.stringify(updated));
      setHistory(updated);
    } catch (err) {
      setError(err.message || "Unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const exampleQueries = ["Confidential", "NDA", "SLA"];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#121212] to-[#1d1f21] text-gray-100">

      <header className="border-b border-white/10 py-6 text-center">
        <div className="flex justify-center items-center gap-2">
          <FaBalanceScale className="text-teal-400 text-2xl" />
          <h1 className="text-2xl font-semibold">Legal<span className="text-teal-400">Assist</span></h1>
        </div>
        <p className="text-gray-400 text-sm mt-1">Search and summarize legal documents instantly</p>
      </header>

      <main className="flex-1 flex flex-col items-center p-6">
        <div className="w-full max-w-2xl">
          <SearchBar
            query={query}
            setQuery={setQuery}
            handleSearch={() => handleSearch(query)}
            loading={loading}
          />

          {/* Recent searches */}
          {history.length > 0 && (
            <div className="mt-3 text-xs text-gray-400 flex items-center flex-wrap gap-2">
              <span>Recent:</span>
              {history.map((h, i) => (
                <button
                  key={i}
                  onClick={() => setQuery(h)}
                  className="underline hover:text-teal-400 mx-1"
                >
                  {h}
                </button>
              ))}
              {/* Reset button */}
              <button
                onClick={() => {
                  setHistory([]);
                  localStorage.removeItem("history");
                }}
                className="ml-2 px-1 py-0.5 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition"
                title="Clear recent searches"
              >
                Reset
              </button>
            </div>
          )}

          {/* Example queries */}
          {!searched && (
            <div className="mt-6 text-center text-gray-400">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
              <FaBalanceScale className="text-teal-400 text-2xl" />
            </div>
              <p className="mb-2">Try examples:</p>
              <div className="flex justify-center flex-wrap gap-3">
                {exampleQueries.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => handleSearch(ex)}
                    className="px-3 py-1 bg-white/10 hover:bg-white/20 text-sm rounded-full transition"
                  >
                    {ex}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs text-gray-500">
                Click an example to auto-search
              </p>
            </div>
          )}

          
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-12 animate-pulse text-gray-400 text-sm">
            Searching documents...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-8 flex flex-col items-center fade-in">
            <p className="text-red-400 text-sm">{error}</p>
            <button
              onClick={() => setError("")}
              className="mt-3 px-4 py-1 text-sm bg-red-500/20 text-red-300 rounded-md hover:bg-red-500/30"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Results */}
        {data && <Results matches={data.matches} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 text-center text-xs py-4 text-gray-500">
        © 2025 LegalAssist.
        <a href="#" className="text-teal-400 hover:underline ml-1">
          Report issue
        </a>
      </footer>
    </div>
  );
}

export default App;
