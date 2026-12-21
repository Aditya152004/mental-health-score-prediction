
import pickle
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pathlib import Path

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "mental_health_model.pkl"

with open(MODEL_PATH, "rb") as file:
    model = pickle.load(file)


class StudentData(BaseModel):
    Age: int
    Gender: str
    Country: str
    Academic_Level: str
    Avg_Daily_Usage_Hours: float
    Most_Used_Platform: str
    Daily_Unlocks: int
    Study_Hours: float
    Physical_Activity_Hours: float
    Sleep_Hours_Per_Night: float
    Stress_Level: str
    Purpose_Of_Use: str


@app.get("/")
def home():
    return {"message": "Mental Health Prediction API"}


@app.post("/predict")
def predict(data: StudentData):
    df = pd.DataFrame([data.model_dump()])
    prediction = model.predict(df)

    return {"predicted_score": round(float(prediction[0]), 2)}
