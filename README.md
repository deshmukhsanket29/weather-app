# Weather Dashboard

A full-stack weather application that provides current weather conditions and historical weather data.

## Project Structure

```
weather/
├── Backend/           # Python Flask backend API
│   ├── main.py       # Flask application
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

- **Backend**: Python, Flask
- **Frontend**: React, Vite, CSS

## Getting Started

### Backend Setup

```bash
cd Backend
pip install -r requirements.txt
python main.py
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
