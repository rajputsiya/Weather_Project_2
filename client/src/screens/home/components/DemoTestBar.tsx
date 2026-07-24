import { useHomeContext, type SeasonPreset } from '../context'

export function DemoTestBar() {
  const { activeSeason, setActiveSeason } = useHomeContext()

  const presets: { id: SeasonPreset; label: string; icon: string }[] = [
    { id: 'auto', label: 'Live API', icon: '📡' },
    { id: 'sunny', label: 'Sunny', icon: '☀️' },
    { id: 'night', label: 'Night', icon: '🌙' },
    { id: 'rain', label: 'Rain', icon: '🌧️' },
    { id: 'drizzle', label: 'Drizzle', icon: '🌦️' },
    { id: 'snow', label: 'Snow', icon: '❄️' },
    { id: 'wind', label: 'High Wind', icon: '💨' },
    { id: 'thunderstorm', label: 'Storm', icon: '⛈️' },
    { id: 'cloudy', label: 'Cloudy', icon: '☁️' },
    { id: 'fog', label: 'Fog', icon: '🌫️' }
  ]

  return (
    <div className="demo-test-bar glass">
      <span className="test-bar-title">🧪 Weather Simulator:</span>
      <div className="test-bar-scroll">
        {presets.map(item => (
          <button
            key={item.id}
            type="button"
            className={`test-preset-btn ${activeSeason === item.id ? 'active' : ''}`}
            onClick={() => setActiveSeason(item.id)}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
