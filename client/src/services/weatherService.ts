import axios from 'axios'
import type {
  CurrentWeather,
  HourlyForecastItem,
  DailyForecastItem,
  GeoSuggestion
} from '../types/weather.types'
import { kelvinToCelsius, groupForecastByDay } from '../utils/formatters'

const API_KEY = import.meta.env.VITE_OWM_API_KEY || ''
const BASE_URL = 'https://api.openweathermap.org/data/2.5'
const GEO_URL = 'https://api.openweathermap.org/geo/1.0'

export class WeatherAPIError extends Error {
  code?: number
  constructor(message: string, code?: number) {
    super(message)
    this.name = 'WeatherAPIError'
    this.code = code
  }
}

function handleAxiosError(error: unknown): never {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const message = error.response?.data?.message || error.message
    if (status === 401) {
      throw new WeatherAPIError('Invalid OpenWeatherMap API Key. Please check your .env file.', 401)
    }
    if (status === 404) {
      throw new WeatherAPIError('Location not found. Please try another search.', 404)
    }
    if (status === 429) {
      throw new WeatherAPIError('API rate limit exceeded. Please try again later.', 429)
    }
    throw new WeatherAPIError(`Weather Service Error: ${message}`, status)
  }
  throw new WeatherAPIError('Network error or server unreachable.')
}

interface RawForecastListItem {
  dt: number
  main: { temp: number }
  weather: { id: number; main: string; description: string; icon: string }[]
  pop?: number
  wind?: { speed?: number }
}

interface RawGeoItem {
  name: string
  country: string
  state?: string
  lat: number
  lon: number
}

export async function fetchCurrentWeather(lat: number, lon: number): Promise<CurrentWeather> {
  if (!API_KEY) {
    throw new WeatherAPIError('OpenWeatherMap API key missing. Set VITE_OWM_API_KEY in client/.env file.')
  }
  try {
    const [weatherRes, aqiRes] = await Promise.all([
      axios.get(`${BASE_URL}/weather`, {
        params: { lat, lon, appid: API_KEY }
      }),
      axios.get(`${BASE_URL}/air_pollution`, {
        params: { lat, lon, appid: API_KEY }
      }).catch(() => null)
    ])

    const data = weatherRes.data
    const aqi = aqiRes?.data?.list?.[0]?.main?.aqi || 0

    return {
      city: data.name || 'Unknown Location',
      country: data.sys?.country || '',
      lat: data.coord?.lat ?? lat,
      lon: data.coord?.lon ?? lon,
      temp: kelvinToCelsius(data.main.temp),
      feelsLike: kelvinToCelsius(data.main.feels_like),
      tempMin: kelvinToCelsius(data.main.temp_min),
      tempMax: kelvinToCelsius(data.main.temp_max),
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      windDeg: data.wind.deg || 0,
      visibility: data.visibility ? data.visibility / 1000 : 10,
      uvIndex: 0,
      sunrise: data.sys?.sunrise || 0,
      sunset: data.sys?.sunset || 0,
      condition: {
        id: data.weather?.[0]?.id || 800,
        main: data.weather?.[0]?.main || 'Clear',
        description: data.weather?.[0]?.description || 'clear sky',
        icon: data.weather?.[0]?.icon || '01d'
      },
      aqi,
      timestamp: data.dt || Math.floor(Date.now() / 1000)
    }
  } catch (error) {
    handleAxiosError(error)
  }
}

export async function fetchWeatherByCity(city: string): Promise<CurrentWeather> {
  if (!API_KEY) {
    throw new WeatherAPIError('OpenWeatherMap API key missing. Set VITE_OWM_API_KEY in client/.env file.')
  }
  try {
    const res = await axios.get(`${BASE_URL}/weather`, {
      params: { q: city, appid: API_KEY }
    })
    const lat = res.data.coord.lat
    const lon = res.data.coord.lon
    return fetchCurrentWeather(lat, lon)
  } catch (error) {
    handleAxiosError(error)
  }
}

export async function fetchForecast(
  lat: number,
  lon: number
): Promise<{ hourly: HourlyForecastItem[]; daily: DailyForecastItem[] }> {
  if (!API_KEY) {
    throw new WeatherAPIError('OpenWeatherMap API key missing.')
  }
  try {
    const res = await axios.get(`${BASE_URL}/forecast`, {
      params: { lat, lon, appid: API_KEY }
    })

    const list: RawForecastListItem[] = res.data.list || []
    const hourly: HourlyForecastItem[] = list.map((item) => ({
      timestamp: item.dt,
      temp: kelvinToCelsius(item.main.temp),
      condition: {
        id: item.weather?.[0]?.id || 800,
        main: item.weather?.[0]?.main || 'Clear',
        description: item.weather?.[0]?.description || 'clear sky',
        icon: item.weather?.[0]?.icon || '01d'
      },
      pop: item.pop || 0,
      windSpeed: item.wind?.speed || 0
    }))

    const daily = groupForecastByDay(hourly)
    return { hourly: hourly.slice(0, 8), daily }
  } catch (error) {
    handleAxiosError(error)
  }
}

export async function fetchGeocodingSuggestions(query: string): Promise<GeoSuggestion[]> {
  if (!query.trim() || !API_KEY) return []
  try {
    const res = await axios.get(`${GEO_URL}/direct`, {
      params: { q: query, limit: 5, appid: API_KEY }
    })
    const items: RawGeoItem[] = res.data || []
    return items.map((item) => ({
      name: item.name,
      country: item.country,
      state: item.state,
      lat: item.lat,
      lon: item.lon
    }))
  } catch {
    return []
  }
}
