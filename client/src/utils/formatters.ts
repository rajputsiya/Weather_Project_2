import { format, fromUnixTime } from 'date-fns'
import type { TempUnit, HourlyForecastItem, DailyForecastItem } from '../types/weather.types'

export function kelvinToCelsius(k: number): number {
    return k - 273.15
}

export function celsiusToFahrenheit(c: number): number {
    return (c * 9) / 5 + 32
}

export function formatTemp(celsius: number, unit: TempUnit): string {
    if (unit === 'F') {
        const f = celsiusToFahrenheit(celsius)
        return `${Math.round(f)}°F`
    }
    return `${Math.round(celsius)}°C`
}

export function formatTime(unixSeconds: number): string {
    if (!unixSeconds) return '--:--'
    const date = fromUnixTime(unixSeconds)
    return format(date, 'h:mm a')
}

export function formatDate(unixSeconds: number): string {
    if (!unixSeconds) return ''
    const date = fromUnixTime(unixSeconds)
    return format(date, 'EEE, MMM d')
}

export function formatWindSpeed(mps: number): string {
    // Convert m/s to km/h
    const kmh = mps * 3.6
    return `${Math.round(kmh)} km/h`
}

export function aqiLabel(aqi: number): { label: string; color: string } {
    switch (aqi) {
        case 1:
            return { label: 'Good', color: '#10B981' }
        case 2:
            return { label: 'Fair', color: '#84CC16' }
        case 3:
            return { label: 'Moderate', color: '#F59E0B' }
        case 4:
            return { label: 'Poor', color: '#EF4444' }
        case 5:
            return { label: 'Very Poor', color: '#9333EA' }
        default:
            return { label: 'N/A', color: '#6B7280' }
    }
}

export function groupForecastByDay(items: HourlyForecastItem[]): DailyForecastItem[] {
    const map = new Map<string, {
        date: number
        temps: number[]
        conditions: { condition: HourlyForecastItem['condition']; count: number }[]
        pops: number[]
    }>()

    for (const item of items) {
        const dayKey = format(fromUnixTime(item.timestamp), 'yyyy-MM-dd')
        const existing = map.get(dayKey)
        if (!existing) {
            map.set(dayKey, {
                date: item.timestamp,
                temps: [item.temp],
                conditions: [{ condition: item.condition, count: 1 }],
                pops: [item.pop]
            })
        } else {
            existing.temps.push(item.temp)
            existing.pops.push(item.pop)
            const condObj = existing.conditions.find(c => c.condition.id === item.condition.id)
            if (condObj) {
                condObj.count++
            } else {
                existing.conditions.push({ condition: item.condition, count: 1 })
            }
        }
    }

    const result: DailyForecastItem[] = []
    for (const [, value] of map) {
        const tempMin = Math.min(...value.temps)
        const tempMax = Math.max(...value.temps)
        const maxPop = Math.max(...value.pops)

        // Sort conditions by frequency
        value.conditions.sort((a, b) => b.count - a.count)
        const primaryCondition = value.conditions[0]?.condition || {
            id: 800,
            main: 'Clear',
            description: 'clear sky',
            icon: '01d'
        }

        result.push({
            date: value.date,
            tempMin,
            tempMax,
            condition: primaryCondition,
            pop: maxPop,
            humidity: 0
        })
    }

    return result
}
