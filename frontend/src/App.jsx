
import { useCallback, useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import './App.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

function App() {
  const [predictions, setPredictions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchPredictions = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/predict/'
      )

      if (!response.ok) {
        throw new Error('Unable to fetch predictions')
      }

      const data = await response.json()
      setPredictions(data.predictions || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPredictions()
  }, [fetchPredictions])

  const formatPrice = (price) =>
    `₹${Number(price).toLocaleString('en-IN', {
      maximumFractionDigits: 2,
    })}`

  const averagePrice =
    predictions.length > 0
      ? predictions.reduce(
          (sum, item) => sum + item.predicted_price,
          0
        ) / predictions.length
      : 0

  const highestPrice =
    predictions.length > 0
      ? Math.max(...predictions.map((item) => item.predicted_price))
      : 0

  const lowestPrice =
    predictions.length > 0
      ? Math.min(...predictions.map((item) => item.predicted_price))
      : 0

  const firstPrice = predictions[0]?.predicted_price || 0
  const lastPrice =
    predictions[predictions.length - 1]?.predicted_price || 0

  const trendDifference = lastPrice - firstPrice
  const trendPercentage =
    firstPrice > 0 ? (trendDifference / firstPrice) * 100 : 0

  const trend =
    trendDifference > 0.01
      ? 'Increasing'
      : trendDifference < -0.01
        ? 'Decreasing'
        : 'Stable'

  const chartData = {
    labels: predictions.map((item) => item.date.slice(0, 7)),
    datasets: [
      {
        label: 'Predicted Price',
        data: predictions.map((item) => item.predicted_price),
        borderColor: '#60a5fa',
        backgroundColor: 'rgba(96, 165, 250, 0.12)',
        borderWidth: 3,
        pointRadius: 4,
        pointHoverRadius: 7,
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Lower Bound',
        data: predictions.map((item) => item.lower_bound),
        borderColor: '#34d399',
        borderDash: [6, 5],
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.35,
      },
      {
        label: 'Upper Bound',
        data: predictions.map((item) => item.upper_bound),
        borderColor: '#fb7185',
        borderDash: [6, 5],
        borderWidth: 1.5,
        pointRadius: 0,
        tension: 0.35,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index',
    },
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#cbd5e1',
          usePointStyle: true,
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleColor: '#f8fafc',
        bodyColor: '#cbd5e1',
        padding: 12,
      },
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(148, 163, 184, 0.08)' },
      },
      y: {
        ticks: {
          color: '#94a3b8',
          callback: (value) =>
            '₹' + Number(value).toLocaleString('en-IN'),
        },
        grid: { color: 'rgba(148, 163, 184, 0.1)' },
      },
    },
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">PF</div>
          <div>
            <h2>PriceForecast AI</h2>
            <span>Intelligent Price Analytics</span>
          </div>
        </div>

        <button
          className="refresh-btn"
          onClick={fetchPredictions}
          disabled={loading}
        >
          {loading ? 'Loading...' : '↻ Refresh Data'}
        </button>
      </header>

      <main className="dashboard">
        <section className="page-heading">
          <div>
            <p className="eyebrow">ANALYTICS OVERVIEW</p>
            <h1>Price Forecasting Dashboard</h1>
            <p className="subtitle">
              Historical data-driven monthly price predictions.
            </p>
          </div>
          <span className="status">
            <span className="status-dot"></span>
            Forecasting Model
          </span>
        </section>

        <section className="model-info">
          <div>
            <span>Forecast Period</span>
            <strong>October 2025 – September 2026</strong>
          </div>
          <div>
            <span>Model Used</span>
            <strong>ARIMA (1, 1, 2)</strong>
          </div>
          <div>
            <span>Forecast Horizon</span>
            <strong>12 Months</strong>
          </div>
        </section>

        {loading && (
          <div className="message">Loading price predictions...</div>
        )}

        {error && (
          <div className="error-message">
            {error}
            <button onClick={fetchPredictions}>Try Again</button>
          </div>
        )}

        {!loading && !error && predictions.length > 0 && (
          <>
            <section className="summary-cards">
              <div className="summary-card">
                <div className="card-heading">
                  <span>Average Predicted Price</span>
                  <span className="card-icon blue">₹</span>
                </div>
                <h2>{formatPrice(averagePrice)}</h2>
                <p>Average across 12 months</p>
              </div>

              <div className="summary-card">
                <div className="card-heading">
                  <span>Highest Predicted Price</span>
                  <span className="card-icon green">↗</span>
                </div>
                <h2>{formatPrice(highestPrice)}</h2>
                <p>Maximum forecast value</p>
              </div>

              <div className="summary-card">
                <div className="card-heading">
                  <span>Lowest Predicted Price</span>
                  <span className="card-icon orange">↘</span>
                </div>
                <h2>{formatPrice(lowestPrice)}</h2>
                <p>Minimum forecast value</p>
              </div>
            </section>

            <section className="chart-container">
              <div className="section-heading">
                <div>
                  <h2>Monthly Price Forecast</h2>
                  <p>Predicted values with confidence intervals</p>
                </div>
                <span className="chart-tag">12 MONTHS</span>
              </div>

              <div className="chart-wrapper">
                <Line data={chartData} options={chartOptions} />
              </div>
            </section>

            <section className="analysis-grid">
              <div className="analysis-card">
                <span className="analysis-label">Overall Trend</span>
                <h2>{trend}</h2>
                <p>Change from first to last forecast month</p>
              </div>

              <div className="analysis-card">
                <span className="analysis-label">Forecast Change</span>
                <h2>
                  {trendPercentage > 0 ? '+' : ''}
                  {trendPercentage.toFixed(2)}%
                </h2>
                <p>Percentage difference across forecast horizon</p>
              </div>

              <div className="analysis-card">
                <span className="analysis-label">Model</span>
                <h2>ARIMA</h2>
                <p>Statistical time-series forecasting</p>
              </div>
            </section>

            <section className="table-container">
              <div className="section-heading">
                <div>
                  <h2>Prediction Details</h2>
                  <p>Monthly forecast values and confidence bounds</p>
                </div>
              </div>

              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Month</th>
                      <th>Predicted Price</th>
                      <th>Lower Bound</th>
                      <th>Upper Bound</th>
                    </tr>
                  </thead>

                  <tbody>
                    {predictions.map((item) => (
                      <tr key={item.date}>
                        <td>{item.date}</td>
                        <td className="predicted-value">
                          {formatPrice(item.predicted_price)}
                        </td>
                        <td>{formatPrice(item.lower_bound)}</td>
                        <td>{formatPrice(item.upper_bound)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <p className="footer-note">
              Forecasts are estimates based on historical data and are
              subject to uncertainty. They should not be treated as
              guaranteed future prices.
            </p>
          </>
        )}
      </main>
    </div>
  )
}

export default App
