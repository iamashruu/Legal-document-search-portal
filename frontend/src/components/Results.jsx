import React, { useState } from "react"

function Results({ matches = [] }) {
  const [expanded, setExpanded] = useState({})

  const toggleExpand = (index) => {
    setExpanded((prev) => ({ ...prev, [index]: !prev[index] }))
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-6">
      <h2 className="text-lg font-semibold text-teal-400 mb-4">Related Documents</h2>

      {matches.length === 0 && (
        <p className="text-gray-500 text-sm">No related documents found for your query.</p>
      )}

      <ul className="space-y-4">
        {matches.map((m, i) => {
          const isExpanded = expanded[i];
          console.log(m,m.content)

          return (
            <li
              key={m.id || i}
              className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition cursor-pointer w-full break-words"
            >
              {/* Title clickable to expand */}
              <div
                className="flex justify-between items-center mb-2"
                onClick={() => toggleExpand(i)}
              >
                <span className="font-medium text-gray-100 text-sm">{m.title}</span>
                <span className="text-xs text-gray-500">
                  {isExpanded ? "Click to collapse ▲" : "Click to expand ▼"}
                </span>
              </div>

              {/* Full content shown only when expanded */}
              {isExpanded && (
                <p className="text-xs text-gray-400 mt-2 text-justify">{m.content}</p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default Results
