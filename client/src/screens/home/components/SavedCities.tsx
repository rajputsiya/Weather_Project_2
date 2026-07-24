import { useHomeContext } from '../context'

export function SavedCities() {
  const { savedCities, removeSavedCity, switchToSavedCity } = useHomeContext()

  if (savedCities.length === 0) return null

  return (
    <div className="saved-cities-container glass">
      <h4 className="saved-title">📌 Pinned Cities</h4>
      <div className="saved-pills-scroll">
        {savedCities.map(city => (
          <div key={city.id} className="saved-pill">
            <button
              type="button"
              className="pill-name-btn"
              onClick={() => switchToSavedCity(city)}
            >
              {city.name} <span className="pill-country">{city.country}</span>
            </button>
            <button
              type="button"
              className="pill-remove-btn"
              onClick={() => removeSavedCity(city.id)}
              title="Remove city"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
