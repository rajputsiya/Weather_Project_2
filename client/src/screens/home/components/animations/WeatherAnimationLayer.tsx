import { useHomeContext } from '../../context'
import { RainAnimation } from './RainAnimation'
import { SnowAnimation } from './SnowAnimation'
import { WindAnimation } from './WindAnimation'
import { ThunderstormAnimation } from './ThunderstormAnimation'
import { SunnyAnimation } from './SunnyAnimation'
import { CloudyAnimation } from './CloudyAnimation'
import { FogAnimation } from './FogAnimation'

export function WeatherAnimationLayer() {
  const { animationType } = useHomeContext()

  switch (animationType) {
    case 'rain':
      return <RainAnimation intensity="heavy" />
    case 'drizzle':
      return <RainAnimation intensity="light" />
    case 'snow':
      return <SnowAnimation />
    case 'wind':
      return <WindAnimation />
    case 'thunderstorm':
      return <ThunderstormAnimation />
    case 'sunny':
      return <SunnyAnimation />
    case 'cloudy':
      return <CloudyAnimation />
    case 'fog':
      return <FogAnimation />
    default:
      return null
  }
}
