import type { BackgroundMode } from '../types/weather.types'

interface BackgroundToggleProps {
  mode: BackgroundMode
  onChange: (mode: BackgroundMode) => void
}

export function BackgroundToggle({ mode, onChange }: BackgroundToggleProps) {
  return (
    <div className="toggle-group glass">
      <button
        type="button"
        className={`toggle-btn ${mode === 'gradient' ? 'active' : ''}`}
        onClick={() => onChange('gradient')}
        title="Gradient Background"
      >
        🎨 Gradient
      </button>
      <button
        type="button"
        className={`toggle-btn ${mode === 'photorealistic' ? 'active' : ''}`}
        onClick={() => onChange('photorealistic')}
        title="Photorealistic Background"
      >
        🖼️ Photo
      </button>
    </div>
  )
}
