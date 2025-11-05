const API_BASE = "http://127.0.0.1:8000";

export async function searchDocuments(query) {
  const res = await fetch(`${API_BASE}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch data from server");
  }

  return res.json();
}
