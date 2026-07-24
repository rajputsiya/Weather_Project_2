import type { WeatherAnimationType } from '../types/weather.types'

export interface GradientConfig {
  bgGradient: string
  cardBg: string
  accentColor: string
}

export function getWeatherAnimationType(
  conditionId: number,
  windSpeed: number,
  isNight: boolean
): WeatherAnimationType {
  // Wind override: if wind speed is > 30 km/h (8.3 m/s) and condition isn't heavy rain/snow/storm
  if (windSpeed > 8.3 && conditionId >= 800) {
    return 'wind'
  }

  if (conditionId >= 200 && conditionId < 300) return 'thunderstorm'
  if (conditionId >= 300 && conditionId < 400) return 'drizzle'
  if (conditionId >= 500 && conditionId < 600) return 'rain'
  if (conditionId >= 600 && conditionId < 700) return 'snow'
  if (conditionId >= 700 && conditionId < 800) return 'fog'
  if (conditionId === 800) return isNight ? 'none' : 'sunny'
  if (conditionId > 800) return 'cloudy'

  return 'none'
}

export function getGradientConfig(
  conditionId: number,
  isNight: boolean,
  windSpeed: number
): GradientConfig {
  if (isNight) {
    return {
      bgGradient: 'linear-gradient(135deg, #0B0E14 0%, #1A1F2C 50%, #0F172A 100%)',
      cardBg: 'rgba(30, 41, 59, 0.45)',
      accentColor: '#38BDF8'
    }
  }

  // High wind
  if (windSpeed > 8.3 && conditionId >= 800) {
    return {
      bgGradient: 'linear-gradient(135deg, #334155 0%, #475569 50%, #64748B 100%)',
      cardBg: 'rgba(255, 255, 255, 0.12)',
      accentColor: '#38BDF8'
    }
  }

  // Thunderstorm
  if (conditionId >= 200 && conditionId < 300) {
    return {
      bgGradient: 'linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #111827 100%)',
      cardBg: 'rgba(255, 255, 255, 0.1)',
      accentColor: '#A855F7'
    }
  }

  // Drizzle / Light Rain
  if (conditionId >= 300 && conditionId < 500) {
    return {
      bgGradient: 'linear-gradient(135deg, #1E293B 0%, #334155 50%, #0F172A 100%)',
      cardBg: 'rgba(255, 255, 255, 0.12)',
      accentColor: '#38BDF8'
    }
  }

  // Rain
  if (conditionId >= 500 && conditionId < 600) {
    return {
      bgGradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)',
      cardBg: 'rgba(255, 255, 255, 0.1)',
      accentColor: '#60A5FA'
    }
  }

  // Snow
  if (conditionId >= 600 && conditionId < 700) {
    return {
      bgGradient: 'linear-gradient(135deg, #1E293B 0%, #475569 50%, #94A3B8 100%)',
      cardBg: 'rgba(255, 255, 255, 0.15)',
      accentColor: '#BAE6FD'
    }
  }

  // Fog / Mist / Atmosphere
  if (conditionId >= 700 && conditionId < 800) {
    return {
      bgGradient: 'linear-gradient(135deg, #334155 0%, #64748B 50%, #94A3B8 100%)',
      cardBg: 'rgba(255, 255, 255, 0.15)',
      accentColor: '#CBD5E1'
    }
  }

  // Clear / Sunny
  if (conditionId === 800) {
    return {
      bgGradient: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 50%, #F59E0B 100%)',
      cardBg: 'rgba(255, 255, 255, 0.18)',
      accentColor: '#FDE047'
    }
  }

  // Cloudy
  if (conditionId > 800) {
    return {
      bgGradient: 'linear-gradient(135deg, #1E293B 0%, #3B82F6 50%, #60A5FA 100%)',
      cardBg: 'rgba(255, 255, 255, 0.15)',
      accentColor: '#93C5FD'
    }
  }

  return {
    bgGradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
    cardBg: 'rgba(255, 255, 255, 0.1)',
    accentColor: '#38BDF8'
  }
}
