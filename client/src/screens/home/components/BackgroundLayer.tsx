import { useHomeContext } from '../context'

export function BackgroundLayer() {
  const { backgroundMode, gradientConfig, animationType, isNight } = useHomeContext()

  let bgClass = 'bg-gradient'
  if (backgroundMode === 'photorealistic') {
    bgClass = `bg-photo bg-photo-${animationType}${isNight ? '-night' : ''}`
  }

  return (
    <div
      className={`app-background ${bgClass}`}
      style={{
        background: backgroundMode === 'gradient' ? gradientConfig.bgGradient : undefined
      }}
    />
  )
}
