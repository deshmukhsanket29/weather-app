from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests
import os
from dotenv import load_dotenv

# load .env
load_dotenv()

app = FastAPI()

# CORS (frontend connect ke liye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = os.getenv("API_KEY")

@app.get("/")
def home():
    return {"message": "Weather API running 🚀"}

@app.get("/weather/{city}")
def get_weather(city: str):
    try:
        url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
        
        response = requests.get(url)
        data = response.json()

        # agar city galat ho
        if response.status_code != 200:
            return {
                "cod": response.status_code,
                "message": data.get("message", "City not found")
            }

        return data

    except Exception as e:
        return {"error": str(e)}