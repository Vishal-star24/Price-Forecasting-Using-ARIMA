# Price Forecasting Using ARIMA

An end-to-end time-series forecasting project that predicts average monthly prices for the next 12 months using historical price data, ARIMA, Python, Django, FastAPI, and React.

## Project Overview

This project analyzes historical monthly price data and uses a statistical time-series forecasting model to estimate future prices.

It includes data preprocessing, exploratory data analysis, model training, evaluation, API development, and an interactive React dashboard for displaying predictions.

## Key Features

- Historical monthly price data analysis.
- Data cleaning and exploratory data analysis (EDA).
- Outlier detection using the IQR method.
- Stationarity testing using the Augmented Dickey-Fuller (ADF) test.
- ARIMA-based time-series forecasting.
- Model evaluation using MAE, RMSE, and MAPE.
- 12-month price predictions with confidence intervals.
- Django REST API for predictions.
- FastAPI endpoint with interactive API documentation.
- React dashboard with charts, summary cards, and prediction tables.

## Technology Stack

| Category | Technologies |
|---|---|
| Programming | Python, JavaScript |
| Data Analysis | Pandas, NumPy |
| Visualization | Matplotlib, Seaborn, Chart.js |
| Machine Learning | Statsmodels, ARIMA |
| Model Storage | Joblib |
| Backend | Django, Django REST Framework, FastAPI |
| Frontend | React.js, Vite, CSS |
| Development | Jupyter Notebook, VS Code, Git, GitHub |

## Project Structure

```text
Price-Forecasting/
│
├── data/
│   └── price_data.csv
│
├── models/
│   └── arima_model.pkl
│
├── notebooks/
│   └── main.ipynb
│
├── django_api/
│   ├── config/
│   ├── forecasting/
│   └── manage.py
│
├── fastapi_api/
│   └── main.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Dataset Description

The dataset contains historical monthly average price observations.

**Columns:**
- `date`: Monthly date of observation.
- `avg_monthly_price`: Average monthly price.

**Dataset Summary:**
- Total observations: 249
- Data period: January 2005 – September 2025
- Missing values: 0
- Duplicate records: 0
- Frequency: Monthly

## Machine Learning Approach

### 1. Data Preprocessing

- Converted date column into datetime format.
- Checked missing and duplicate values.
- Analyzed price distribution.
- Identified potential outliers using the IQR method.
- Checked time-series stationarity using the ADF test.
- Applied first-order differencing to achieve stationarity.

Potential price spikes were retained rather than automatically removed, as they may represent genuine market movements.

### 2. Model Selection

Multiple ARIMA configurations were evaluated.

The selected provisional model was:

**ARIMA (1, 1, 2)**

The model was selected based on its comparative MAE, RMSE, and MAPE results.

### 3. Model Evaluation

Chronological holdout evaluation:

| Metric | Result |
|---|---:|
| MAE | 1,155.16 |
| RMSE | 1,561.47 |
| MAPE | 9.07% |

Time-series cross-validation (5 splits):

| Metric | Average Result |
|---|---:|
| MAE | 2,242.38 |
| RMSE | 2,715.44 |
| MAPE | 22.92% |

The cross-validation results indicate that forecasting performance varies across different historical periods. Predictions should therefore be interpreted with uncertainty.

## Forecasting Results

The final model was trained using all 249 available observations.

It generates a 12-step forecast with:
- Predicted monthly price.
- Lower confidence bound.
- Upper confidence bound.

**Important:** The available historical dataset ends in September 2025. Therefore, the generated forecast period is October 2025 – September 2026, not a forecast for the next 12 months from the current date.

## Backend APIs

### FastAPI

Start the FastAPI server from the project root:

```bash
uvicorn fastapi_api.main:app --reload
```

API endpoint:

```text
GET http://127.0.0.1:8000/api/predict/
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### Django

Navigate to the Django directory:

```bash
cd django_api
```

Start Django on port 8001:

```bash
python manage.py runserver 8001
```

API endpoint:

```text
GET http://127.0.0.1:8001/api/predict/
```

Both backends load the saved ARIMA model and return forecast values and confidence intervals.

## Frontend Dashboard

The React frontend fetches predictions from the FastAPI backend and displays:

- Average predicted price.
- Highest predicted price.
- Lowest predicted price.
- Monthly forecast chart.
- Confidence intervals.
- Overall forecast trend.
- Detailed monthly prediction table.

### Run Frontend

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173/
```

## Python Environment Setup

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install backend and analysis dependencies:

```bash
pip install pandas numpy matplotlib seaborn scikit-learn statsmodels jupyter joblib django djangorestframework fastapi uvicorn
```

## Future Improvements

- Incorporate updated historical price observations.
- Compare ARIMA with SARIMA, Prophet, and machine learning forecasting models.
- Improve forecast accuracy through additional validation.
- Add automated model retraining.
- Implement production monitoring and data drift detection.
- Deploy backend APIs and frontend to cloud infrastructure.
- Add database integration and prediction history.

## Author

**Vishal Kumar Upadhyay**

B.Tech – Computer Science and Engineering (Data Science)

Interested in Data Science, Artificial Intelligence, Machine Learning, and Software Engineering.

## License

This project is developed for educational and portfolio purposes.


## Dashboard Preview

### 1. Dashboard Overview
![Dashboard Overview](screenshots/dashboard-overview.png)

### 2. Monthly Price Forecast
![Forecast Chart](screenshots/forecast-chart.png)

### 3. Prediction Details
![Prediction Table](screenshots/prediction-table.png)
