import { motion } from 'framer-motion'
import { useHomeContext } from '../context'
import { formatTemp, formatDate } from '../../../utils/formatters'

export function WeatherCard() {
  const { currentWeather, unit, addSavedCity, savedCities } = useHomeContext()

  if (!currentWeather) return null

  const isSaved = savedCities.some(c => c.id === `${currentWeather.lat.toFixed(2)},${currentWeather.lon.toFixed(2)}` || c.name.toLowerCase() === currentWeather.city.toLowerCase())

  const handleSaveToggle = () => {
    if (!isSaved) {
      addSavedCity({
        id: `${currentWeather.lat.toFixed(2)},${currentWeather.lon.toFixed(2)}`,
        name: currentWeather.city,
        country: currentWeather.country,
        lat: currentWeather.lat,
        lon: currentWeather.lon
      })
    }
  }

  return (
    <motion.div
      className="weather-card glass"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="weather-card-header">
        <div>
          <h1 className="city-name">
            {currentWeather.city}
            {currentWeather.country ? <span className="country-badge">{currentWeather.country}</span> : null}
          </h1>
          <p className="current-date">{formatDate(currentWeather.timestamp)}</p>
        </div>
        <button
          type="button"
          className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
          onClick={handleSaveToggle}
          title={isSaved ? 'City saved' : 'Save city'}
        >
          {isSaved ? '★' : '☆'}
        </button>
      </div>

      <div className="weather-card-body">
        <div className="temp-section">
          <span className="temp-main">{formatTemp(currentWeather.temp, unit)}</span>
          <div className="temp-hi-low">
            <span>H: {formatTemp(currentWeather.tempMax, unit)}</span>
            <span>L: {formatTemp(currentWeather.tempMin, unit)}</span>
          </div>
        </div>

        <div className="condition-section">
          <img
            src={`https://openweathermap.org/img/wn/${currentWeather.condition.icon}@4x.png`}
            alt={currentWeather.condition.description}
            className="weather-icon"
          />
          <p className="condition-desc">{currentWeather.condition.description}</p>
          <p className="feels-like">Feels like {formatTemp(currentWeather.feelsLike, unit)}</p>
        </div>
      </div>
    </motion.div>
  )
}
