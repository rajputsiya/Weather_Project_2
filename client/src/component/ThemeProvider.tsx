import { useEffect } from 'react'

export function ThemeProvider() {
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

        const applyTheme = (isDark: boolean) => {
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
        }

        applyTheme(mediaQuery.matches)

        const handleChange = (e: MediaQueryListEvent) => {
            applyTheme(e.matches)
        }

        mediaQuery.addEventListener('change', handleChange)
        return () => mediaQuery.removeEventListener('change', handleChange)
    }, [])

    return null
}
