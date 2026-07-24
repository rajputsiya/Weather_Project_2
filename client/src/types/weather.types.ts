export interface WeatherCondition {
  id: number
  main: string
  description: string
  icon: string
}

export interface CurrentWeather {
  city: string
  country: string
  lat: number
  lon: number
  temp: number // stored in Celsius internally
  feelsLike: number
  tempMin: number
  tempMax: number
  humidity: number
  pressure: number
  windSpeed: number
  windDeg: number
  visibility: number
  uvIndex: number
  sunrise: number
  sunset: number
  condition: WeatherCondition
  aqi: number // 1 to 5
  timestamp: number
}

export interface HourlyForecastItem {
  timestamp: number
  temp: number
  condition: WeatherCondition
  pop: number // probability of precipitation (0 to 1)
  windSpeed: number
}

export interface DailyForecastItem {
  date: number // unix timestamp for day start
  tempMin: number
  tempMax: number
  condition: WeatherCondition
  pop: number
  humidity: number
}

export interface SavedCity {
  id: string // `${lat},${lon}` or lowercase city name
  name: string
  country: string
  lat: number
  lon: number
}

export interface GeoSuggestion {
  name: string
  country: string
  state?: string
  lat: number
  lon: number
}

export type WeatherAnimationType =
  | 'rain'
  | 'drizzle'
  | 'snow'
  | 'wind'
  | 'thunderstorm'
  | 'sunny'
  | 'cloudy'
  | 'fog'
  | 'none'

export type BackgroundMode = 'gradient' | 'photorealistic'

export type TempUnit = 'C' | 'F'

export interface AppSettings {
  unit: TempUnit
  backgroundMode: BackgroundMode
}
