# Legal Document Search Portal

## Project Overview
A web-based tool for searching and viewing legal documents.

## Tech Stack
- Backend: FastAPI, Python

## Setup Instructions

### Backend
1. Navigate to backend folder:
   cd backend
2. Install dependencies:
   pip install -r requirements.txt
3. Run the server:
   uvicorn main:app --reload --port 8000
4. API endpoint:
   POST /generate

### Docker Setup (Optional)
- Build backend image:
  docker build -t legal-backend .
- Run backend container:
  docker run -p 8000:8000 legal-backend





