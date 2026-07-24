import { useState, useCallback, useEffect } from 'react'
import type { CurrentWeather, HourlyForecastItem, DailyForecastItem } from '../types/weather.types'
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchWeatherByCity
} from '../services/weatherService'

export function useWeather(initialLat?: number | null, initialLon?: number | null) {
  const [currentWeather, setCurrentWeather] = useState<CurrentWeather | null>(null)
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecastItem[]>([])
  const [dailyForecast, setDailyForecast] = useState<DailyForecastItem[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const loadWeatherByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true)
    setError(null)
    try {
      const current = await fetchCurrentWeather(lat, lon)
      setCurrentWeather(current)
      
      const forecast = await fetchForecast(lat, lon)
      setHourlyForecast(forecast.hourly)
      setDailyForecast(forecast.daily)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch weather data.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadWeatherByCity = useCallback(async (city: string) => {
    if (!city.trim()) return
    setLoading(true)
    setError(null)
    try {
      const current = await fetchWeatherByCity(city)
      setCurrentWeather(current)
      
      const forecast = await fetchForecast(current.lat, current.lon)
      setHourlyForecast(forecast.hourly)
      setDailyForecast(forecast.daily)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to fetch weather data for city.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let ignore = false
    if (initialLat != null && initialLon != null) {
      fetchCurrentWeather(initialLat, initialLon).then(async (current) => {
        if (ignore) return
        setCurrentWeather(current)
        const forecast = await fetchForecast(initialLat, initialLon)
        if (ignore) return
        setHourlyForecast(forecast.hourly)
        setDailyForecast(forecast.daily)
        setLoading(false)
      }).catch((err) => {
        if (ignore) return
        setError(err instanceof Error ? err.message : 'Failed to fetch weather data.')
        setLoading(false)
      })
    }
    return () => { ignore = true }
  }, [initialLat, initialLon])

  return {
    currentWeather,
    hourlyForecast,
    dailyForecast,
    loading,
    error,
    loadWeatherByCoords,
    loadWeatherByCity
  }
}
