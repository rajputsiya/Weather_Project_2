import { useState, useEffect, useCallback } from 'react'

export interface GeolocationState {
  lat: number | null
  lon: number | null
  loading: boolean
  error: string | null
  permissionDenied: boolean
}

const DEFAULT_COORDS = { lat: 28.6139, lon: 77.2090 } // New Delhi fallback

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    lat: null,
    lon: null,
    loading: true,
    error: null,
    permissionDenied: false
  })

  const getPosition = useCallback(() => {
    if (!navigator.geolocation) {
      setTimeout(() => {
        setState({
          lat: DEFAULT_COORDS.lat,
          lon: DEFAULT_COORDS.lon,
          loading: false,
          error: 'Geolocation is not supported by your browser.',
          permissionDenied: false
        })
      }, 0)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setState({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
          loading: false,
          error: null,
          permissionDenied: false
        })
      },
      (err) => {
        let errorMsg = 'Failed to fetch location.'
        let permissionDenied = false

        if (err.code === err.PERMISSION_DENIED) {
          errorMsg = 'Location permission denied.'
          permissionDenied = true
        } else if (err.code === err.TIMEOUT) {
          errorMsg = 'Location request timed out.'
        }

        setState({
          lat: DEFAULT_COORDS.lat,
          lon: DEFAULT_COORDS.lon,
          loading: false,
          error: errorMsg,
          permissionDenied
        })
      },
      { timeout: 8000, enableHighAccuracy: true }
    )
  }, [])

  useEffect(() => {
    getPosition()
  }, [getPosition])

  return { ...state, refetchLocation: getPosition }
}
