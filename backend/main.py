# main.py

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict
from data.documents import LEGAL_DOCUMENTS
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Legal Document Search API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# --- Request and Response Models ---

class SearchRequest(BaseModel):
    query: str


class MatchResult(BaseModel):
    id: str
    title: str
    content: str
    score: float


class SearchResponse(BaseModel):
    query: str
    summary: str
    matches: List[MatchResult]


# --- Utility Functions ---

def find_matches(query: str) -> List[Dict]:
    """Simple keyword search across mock documents."""
    results = []
    lower_query = query.lower()

    for doc in LEGAL_DOCUMENTS:
        text = doc["content"].lower()
        if lower_query in text:
            # Basic relevance score: keyword frequency / text length
            count = text.count(lower_query)
            score = round(min(1.0, count / 5 + 0.5), 2)

            # Return full content instead of snippet
            content = doc["content"]

            results.append({
                "id": doc["id"],
                "title": doc["title"],
                "content": content.strip(),
                "score": score
            })
    return results


def generate_summary(matches: List[Dict]) -> str:
    """Create a short summary based on matches."""
    if not matches:
        return "No relevant documents found for this query."
    titles = [m["title"] for m in matches]
    return f"Top matches include: {', '.join(titles)}."


# --- API Endpoint ---

@app.post("/generate", response_model=SearchResponse)
def generate_search_results(request: SearchRequest):
    query = request.query.strip()
    if not query:
        raise HTTPException(status_code=400, detail="Query cannot be empty.")

    matches = find_matches(query)
    summary = generate_summary(matches)
    return {"query": query, "summary": summary, "matches": matches}
