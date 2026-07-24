/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type {
  CurrentWeather,
  HourlyForecastItem,
  DailyForecastItem,
  SavedCity,
  GeoSuggestion,
  WeatherAnimationType,
  BackgroundMode,
  TempUnit
} from '../../types/weather.types'
import { useGeolocation } from '../../hooks/useGeolocation'
import { useWeather } from '../../hooks/useWeather'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { fetchGeocodingSuggestions } from '../../services/weatherService'
import { getWeatherAnimationType, getGradientConfig, type GradientConfig } from '../../utils/weatherConditionMap'

export type SeasonPreset =
  | 'auto'
  | 'sunny'
  | 'night'
  | 'rain'
  | 'drizzle'
  | 'snow'
  | 'wind'
  | 'thunderstorm'
  | 'cloudy'
  | 'fog'

interface HomeContextValue {
  currentWeather: CurrentWeather | null
  hourlyForecast: HourlyForecastItem[]
  dailyForecast: DailyForecastItem[]
  loading: boolean
  error: string | null
  refetchLocation: () => void

  searchQuery: string
  setSearchQuery: (q: string) => void
  suggestions: GeoSuggestion[]
  suggestionsLoading: boolean
  searchCity: (city: string) => void
  selectSuggestion: (s: GeoSuggestion) => void

  unit: TempUnit
  setUnit: (unit: TempUnit) => void
  backgroundMode: BackgroundMode
  setBackgroundMode: (mode: BackgroundMode) => void

  savedCities: SavedCity[]
  addSavedCity: (city: SavedCity) => void
  removeSavedCity: (id: string) => void
  switchToSavedCity: (city: SavedCity) => void

  animationType: WeatherAnimationType
  isNight: boolean
  gradientConfig: GradientConfig

  activeSeason: SeasonPreset
  setActiveSeason: (season: SeasonPreset) => void
}

const MOCK_WEATHER_PRESETS: Record<SeasonPreset, Partial<CurrentWeather> & { conditionId: number; windSpeed: number; isNight: boolean }> = {
  auto: { conditionId: 800, windSpeed: 2, isNight: false },
  sunny: {
    city: 'San Francisco',
    country: 'US',
    temp: 24,
    tempMin: 18,
    tempMax: 27,
    feelsLike: 25,
    humidity: 45,
    pressure: 1014,
    windSpeed: 4,
    windDeg: 180,
    visibility: 10,
    aqi: 1,
    condition: { id: 800, main: 'Clear', description: 'sunny clear sky', icon: '01d' },
    conditionId: 800,
    isNight: false
  },
  night: {
    city: 'Tokyo',
    country: 'JP',
    temp: 16,
    tempMin: 12,
    tempMax: 19,
    feelsLike: 15,
    humidity: 70,
    pressure: 1018,
    windSpeed: 3,
    windDeg: 90,
    visibility: 10,
    aqi: 1,
    condition: { id: 800, main: 'Clear', description: 'clear starry night', icon: '01n' },
    conditionId: 800,
    isNight: true
  },
  rain: {
    city: 'London',
    country: 'GB',
    temp: 13,
    tempMin: 10,
    tempMax: 15,
    feelsLike: 11,
    humidity: 92,
    pressure: 1002,
    windSpeed: 6,
    windDeg: 210,
    visibility: 6,
    aqi: 2,
    condition: { id: 502, main: 'Rain', description: 'heavy intensity rain', icon: '10d' },
    conditionId: 502,
    isNight: false
  },
  drizzle: {
    city: 'Seattle',
    country: 'US',
    temp: 15,
    tempMin: 13,
    tempMax: 17,
    feelsLike: 14,
    humidity: 85,
    pressure: 1008,
    windSpeed: 4,
    windDeg: 190,
    visibility: 8,
    aqi: 1,
    condition: { id: 301, main: 'Drizzle', description: 'light drizzle', icon: '09d' },
    conditionId: 301,
    isNight: false
  },
  snow: {
    city: 'Oslo',
    country: 'NO',
    temp: -4,
    tempMin: -8,
    tempMax: -1,
    feelsLike: -9,
    humidity: 88,
    pressure: 1020,
    windSpeed: 5,
    windDeg: 340,
    visibility: 4,
    aqi: 1,
    condition: { id: 601, main: 'Snow', description: 'snowfall', icon: '13d' },
    conditionId: 601,
    isNight: false
  },
  wind: {
    city: 'Chicago',
    country: 'US',
    temp: 18,
    tempMin: 14,
    tempMax: 21,
    feelsLike: 16,
    humidity: 50,
    pressure: 998,
    windSpeed: 12, // > 8.3 m/s triggers high wind
    windDeg: 270,
    visibility: 10,
    aqi: 2,
    condition: { id: 800, main: 'Clear', description: 'high gale force winds', icon: '50d' },
    conditionId: 800,
    isNight: false
  },
  thunderstorm: {
    city: 'Miami',
    country: 'US',
    temp: 28,
    tempMin: 25,
    tempMax: 31,
    feelsLike: 32,
    humidity: 95,
    pressure: 994,
    windSpeed: 10,
    windDeg: 140,
    visibility: 5,
    aqi: 3,
    condition: { id: 211, main: 'Thunderstorm', description: 'severe thunderstorm with rain', icon: '11d' },
    conditionId: 211,
    isNight: false
  },
  cloudy: {
    city: 'Paris',
    country: 'FR',
    temp: 19,
    tempMin: 15,
    tempMax: 22,
    feelsLike: 18,
    humidity: 68,
    pressure: 1012,
    windSpeed: 4,
    windDeg: 230,
    visibility: 9,
    aqi: 2,
    condition: { id: 804, main: 'Clouds', description: 'overcast clouds', icon: '04d' },
    conditionId: 804,
    isNight: false
  },
  fog: {
    city: 'San Francisco',
    country: 'US',
    temp: 14,
    tempMin: 11,
    tempMax: 16,
    feelsLike: 13,
    humidity: 98,
    pressure: 1016,
    windSpeed: 2,
    windDeg: 290,
    visibility: 2,
    aqi: 2,
    condition: { id: 741, main: 'Fog', description: 'dense fog layer', icon: '50d' },
    conditionId: 741,
    isNight: false
  }
}

const HomeContext = createContext<HomeContextValue | undefined>(undefined)

export function HomeContextProvider({ children }: { children: ReactNode }) {
  const geo = useGeolocation()
  const {
    currentWeather: apiWeather,
    hourlyForecast,
    dailyForecast,
    loading: apiLoading,
    error: apiError,
    loadWeatherByCoords,
    loadWeatherByCity
  } = useWeather(geo.lat, geo.lon)

  const [unit, setUnit] = useLocalStorage<TempUnit>('weather_unit', 'C')
  const [backgroundMode, setBackgroundMode] = useLocalStorage<BackgroundMode>('weather_bg_mode', 'gradient')
  const [savedCities, setSavedCities] = useLocalStorage<SavedCity[]>('weather_saved_cities', [])

  const [searchQuery, setSearchQuery] = useState('')
  const [suggestions, setSuggestions] = useState<GeoSuggestion[]>([])
  const [suggestionsLoading, setSuggestionsLoading] = useState(false)
  const [activeSeason, setActiveSeason] = useState<SeasonPreset>('auto')

  // Debounced search suggestions
  useEffect(() => {
    let ignore = false
    if (!searchQuery.trim() || searchQuery.length < 2) {
      return
    }

    const timer = setTimeout(async () => {
      setSuggestionsLoading(true)
      const res = await fetchGeocodingSuggestions(searchQuery)
      if (!ignore) {
        setSuggestions(res)
        setSuggestionsLoading(false)
      }
    }, 300)

    return () => {
      ignore = true
      clearTimeout(timer)
    }
  }, [searchQuery])

  const searchCity = useCallback((city: string) => {
    setSearchQuery('')
    setSuggestions([])
    loadWeatherByCity(city)
  }, [loadWeatherByCity])

  const selectSuggestion = useCallback((s: GeoSuggestion) => {
    setSearchQuery('')
    setSuggestions([])
    loadWeatherByCoords(s.lat, s.lon)
  }, [loadWeatherByCoords])

  const addSavedCity = useCallback((city: SavedCity) => {
    setSavedCities(prev => {
      if (prev.some(c => c.id === city.id)) return prev
      if (prev.length >= 10) return prev
      return [...prev, city]
    })
  }, [setSavedCities])

  const removeSavedCity = useCallback((id: string) => {
    setSavedCities(prev => prev.filter(c => c.id !== id))
  }, [setSavedCities])

  const switchToSavedCity = useCallback((city: SavedCity) => {
    loadWeatherByCoords(city.lat, city.lon)
  }, [loadWeatherByCoords])

  // Determine active weather data
  let currentWeather: CurrentWeather | null
  let isNight: boolean
  let conditionId: number
  let windSpeed: number

  if (activeSeason !== 'auto') {
    const preset = MOCK_WEATHER_PRESETS[activeSeason]
    conditionId = preset.conditionId
    windSpeed = preset.windSpeed
    isNight = preset.isNight

    currentWeather = {
      city: preset.city || 'Demo City',
      country: preset.country || 'EX',
      lat: 0,
      lon: 0,
      temp: preset.temp ?? 20,
      feelsLike: preset.feelsLike ?? 20,
      tempMin: preset.tempMin ?? 15,
      tempMax: preset.tempMax ?? 25,
      humidity: preset.humidity ?? 50,
      pressure: preset.pressure ?? 1013,
      windSpeed,
      windDeg: preset.windDeg ?? 0,
      visibility: preset.visibility ?? 10,
      uvIndex: 5,
      sunrise: 0,
      sunset: 0,
      condition: preset.condition || { id: 800, main: 'Clear', description: 'clear sky', icon: '01d' },
      aqi: preset.aqi ?? 1,
      timestamp: 1700000000
    }
  } else {
    currentWeather = apiWeather
    const timestamp = apiWeather?.timestamp || 0
    isNight = apiWeather
      ? timestamp < apiWeather.sunrise || timestamp > apiWeather.sunset
      : false
    conditionId = apiWeather?.condition.id || 800
    windSpeed = apiWeather?.windSpeed || 0
  }

  const animationType = getWeatherAnimationType(conditionId, windSpeed, isNight)
  const gradientConfig = getGradientConfig(conditionId, isNight, windSpeed)

  const value: HomeContextValue = {
    currentWeather,
    hourlyForecast,
    dailyForecast,
    loading: activeSeason === 'auto' ? apiLoading : false,
    error: activeSeason === 'auto' ? apiError : null,
    refetchLocation: geo.refetchLocation,
    searchQuery,
    setSearchQuery,
    suggestions,
    suggestionsLoading,
    searchCity,
    selectSuggestion,
    unit,
    setUnit,
    backgroundMode,
    setBackgroundMode,
    savedCities,
    addSavedCity,
    removeSavedCity,
    switchToSavedCity,
    animationType,
    isNight,
    gradientConfig,
    activeSeason,
    setActiveSeason
  }

  return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>
}

export function useHomeContext(): HomeContextValue {
  const context = useContext(HomeContext)
  if (!context) {
    throw new Error('useHomeContext must be used within a HomeContextProvider')
  }
  return context
}
