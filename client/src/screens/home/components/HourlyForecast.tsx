import { motion } from 'framer-motion'
import { useHomeContext } from '../context'
import { formatTime, formatTemp } from '../../../utils/formatters'

export function HourlyForecast() {
  const { hourlyForecast, unit } = useHomeContext()

  if (!hourlyForecast || hourlyForecast.length === 0) return null

  return (
    <motion.div
      className="forecast-section glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h3 className="section-title">⏱️ 24-Hour Forecast</h3>
      <div className="hourly-scroll-container">
        {hourlyForecast.map((item, idx) => (
          <div key={idx} className="hourly-card">
            <span className="hourly-time">{formatTime(item.timestamp)}</span>
            <img
              src={`https://openweathermap.org/img/wn/${item.condition.icon}.png`}
              alt={item.condition.description}
              className="hourly-icon"
            />
            <span className="hourly-temp">{formatTemp(item.temp, unit)}</span>
            {item.pop > 0 && (
              <span className="hourly-pop">💧 {Math.round(item.pop * 100)}%</span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  )
}
