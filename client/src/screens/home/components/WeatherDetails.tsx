import { motion } from 'framer-motion'
import { useHomeContext } from '../context'
import { formatTime, formatWindSpeed, aqiLabel } from '../../../utils/formatters'

export function WeatherDetails() {
  const { currentWeather } = useHomeContext()

  if (!currentWeather) return null

  const aqiInfo = aqiLabel(currentWeather.aqi)

  const items = [
    {
      label: 'Humidity',
      value: `${currentWeather.humidity}%`,
      icon: '💧',
      sub: currentWeather.humidity > 65 ? 'High humidity' : 'Comfortable'
    },
    {
      label: 'Wind',
      value: formatWindSpeed(currentWeather.windSpeed),
      icon: '💨',
      sub: `Deg: ${currentWeather.windDeg}°`
    },
    {
      label: 'Air Quality',
      value: aqiInfo.label,
      icon: '🍃',
      color: aqiInfo.color,
      sub: `AQI Index: ${currentWeather.aqi || 'N/A'}`
    },
    {
      label: 'Pressure',
      value: `${currentWeather.pressure} hPa`,
      icon: '⏲️',
      sub: 'Sea level'
    },
    {
      label: 'Visibility',
      value: `${currentWeather.visibility.toFixed(1)} km`,
      icon: '👁️',
      sub: currentWeather.visibility >= 10 ? 'Clear view' : 'Reduced'
    },
    {
      label: 'Sun Cycle',
      value: formatTime(currentWeather.sunrise),
      icon: '🌅',
      sub: `Sunset: ${formatTime(currentWeather.sunset)}`
    }
  ]

  return (
    <motion.div
      className="details-grid"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      {items.map((item, idx) => (
        <div key={idx} className="detail-card glass">
          <div className="detail-card-header">
            <span className="detail-icon">{item.icon}</span>
            <span className="detail-label">{item.label}</span>
          </div>
          <div
            className="detail-value"
            style={item.color ? { color: item.color } : undefined}
          >
            {item.value}
          </div>
          <div className="detail-sub">{item.sub}</div>
        </div>
      ))}
    </motion.div>
  )
}
