import type { TempUnit } from '../types/weather.types'

interface UnitToggleProps {
  unit: TempUnit
  onChange: (unit: TempUnit) => void
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="toggle-group glass">
      <button
        type="button"
        className={`toggle-btn ${unit === 'C' ? 'active' : ''}`}
        onClick={() => onChange('C')}
        aria-label="Celsius"
      >
        °C
      </button>
      <button
        type="button"
        className={`toggle-btn ${unit === 'F' ? 'active' : ''}`}
        onClick={() => onChange('F')}
        aria-label="Fahrenheit"
      >
        °F
      </button>
    </div>
  )
}
