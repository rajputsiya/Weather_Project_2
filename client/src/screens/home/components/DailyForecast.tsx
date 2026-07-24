import { motion } from 'framer-motion'
import { useHomeContext } from '../context'
import { formatDate, formatTemp } from '../../../utils/formatters'

export function DailyForecast() {
  const { dailyForecast, unit } = useHomeContext()

  if (!dailyForecast || dailyForecast.length === 0) return null

  return (
    <motion.div
      className="forecast-section glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="section-title">📅 5-Day Forecast</h3>
      <div className="daily-list">
        {dailyForecast.map((item, idx) => (
          <div key={idx} className="daily-row">
            <span className="daily-date">{formatDate(item.date)}</span>
            <div className="daily-condition">
              <img
                src={`https://openweathermap.org/img/wn/${item.condition.icon}.png`}
                alt={item.condition.description}
                className="daily-icon"
              />
              <span className="daily-desc">{item.condition.main}</span>
            </div>
            {item.pop > 0 ? (
              <span className="daily-pop">💧 {Math.round(item.pop * 100)}%</span>
            ) : (
              <span className="daily-pop muted">--</span>
            )}
            <div className="daily-temps">
              <span className="temp-high">{formatTemp(item.tempMax, unit)}</span>
              <span className="temp-low">{formatTemp(item.tempMin, unit)}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
