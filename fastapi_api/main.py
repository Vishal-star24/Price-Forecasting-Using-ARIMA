import joblib
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI(title="Price Forecasting API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Project root directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Load trained ARIMA model
MODEL_PATH = BASE_DIR / "models" / "arima_model.pkl"

model = joblib.load(MODEL_PATH)


@app.get("/")
def home():
    return {
        "message": "Price Forecasting API is running!"
    }


@app.get("/api/predict/")
def predict_prices():

    # Forecast next 12 months
    forecast_result = model.get_forecast(steps=12)

    # Get predictions and confidence intervals
    forecast = forecast_result.summary_frame()

    predictions = []

    for date, row in forecast.iterrows():

        predictions.append({
            "date": date.strftime("%Y-%m-%d"),
            "predicted_price": round(float(row["mean"]), 2),
            "lower_bound": round(float(row["mean_ci_lower"]), 2),
            "upper_bound": round(float(row["mean_ci_upper"]), 2)
        })

    return {
        "status": "success",
        "forecast_period": "12 months",
        "predictions": predictions
    }
