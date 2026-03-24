# Weather Dashboard

A full-stack weather application that provides current weather conditions and historical weather data.

## Project Structure

```
weather/
├── Backend/           # Python FastAPI backend API
│   ├── main.py       # FastAPI application
│   ├── Procfile      # For Render deployment
│   ├── requirements.txt
│   └── .env          # Environment variables
└── frontend/         # React + Vite frontend
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── api.js
    └── package.json
```

## Tech Stack

- **Backend**: Python, FastAPI
- **Frontend**: React, Vite, CSS

## Getting Started

### Backend Setup

```bash
cd Backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Features

- Current weather display
- Weather history tracking
- Search by city

---

## Deployment

### Backend (Render)

1. Push your code to GitHub
2. Create a new Web Service on Render
3. Connect your GitHub repository
4. Configure:
   - **Root Directory**: `Backend`
   - **Build Command**: (leave empty)
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variable:
   - `API_KEY`: Your OpenWeatherMap API key
6. Click "Create Web Service"

Your backend will be available at: `https://your-app-name.onrender.com`

### Frontend (Vercel)

1. Push your code to GitHub
2. Import your project on Vercel
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
4. Add Environment Variable:
   - `VITE_API_URL`: Your Render backend URL (e.g., `https://your-app-name.onrender.com`)
5. Click "Deploy"

Your frontend will be available at: `https://your-project.vercel.app`

### Environment Variables

#### Backend (.env)
```
API_KEY=your_openweathermap_api_key
```

#### Frontend (.env)
```
VITE_API_URL=https://your-render-backend.onrender.com
```

Copy `frontend/.env.example` to `frontend/.env` and update the URL for local development.
