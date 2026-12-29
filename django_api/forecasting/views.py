# from django.shortcuts import render
# Create your views here.
import joblib
from pathlib import Path
from django.http import JsonResponse
from django.views.decorators.http import require_GET

# Project root directory
BASE_DIR = Path(__file__).resolve().parent.parent.parent

# Load trained ARIMA model
MODEL_PATH = BASE_DIR / "models" / "arima_model.pkl"

model = joblib.load(MODEL_PATH)


@require_GET
def predict_prices(request):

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

    return JsonResponse({
        "status": "success",
        "forecast_period": "12 months",
        "predictions": predictions
    })