import { useState, useEffect } from 'react'
import { RainAnimation } from './RainAnimation'

export function ThunderstormAnimation() {
  const [flashing, setFlashing] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    const triggerFlash = () => {
      setFlashing(true)
      setTimeout(() => setFlashing(false), 120)

      // Random delay between flashes (3s to 8s)
      const nextDelay = Math.random() * 5000 + 3000
      timer = setTimeout(triggerFlash, nextDelay)
    }

    timer = setTimeout(triggerFlash, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="thunderstorm-container">
      <RainAnimation intensity="heavy" />
      <div className={`lightning-flash ${flashing ? 'active' : ''}`} />
    </div>
  )
}
