# Legal Document Search Portal

## Project Overview
A web-based tool for searching and viewing legal documents. Users can:
- Search legal documents using keywords.
- Expand/collapse full content of documents.
- Track recent searches with reset option.
- Responsive and modern UI with Tailwind CSS.

## Tech Stack
- Backend: FastAPI, Python
- Frontend: React, Vite, Tailwind CSS
- Containerization: Docker (optional)
- Browser storage: localStorage for recent searches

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

### Frontend
1. Navigate to frontend folder:
   cd frontend
2. Install dependencies:
   npm install
3. Run development server:
   npm run dev
4. Open browser at `http://localhost:5173`

### Docker Setup (Optional)
- Build backend image:
  docker build -t legal-backend .
- Run backend container:
  docker run -p 8000:8000 legal-backend
- Build frontend image:
  docker build -t legal-frontend .
- Run frontend container:
  docker run -p 5173:5173 legal-frontend

## Features
- Search legal documents by keyword.
- Full document content expansion.
- Recent search history with reset option.
- Loading and error handling for better UX.
- Responsive design for desktop and mobile.

## References
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
