import { HomeContextProvider, useHomeContext } from './context'
import { ThemeProvider } from '../../component/ThemeProvider'
import { Loader } from '../../component/Loader'
import { UnitToggle } from '../../component/UnitToggle'
import { BackgroundToggle } from '../../component/BackgroundToggle'
import { DemoTestBar } from './components/DemoTestBar'
import { SearchBar } from './components/SearchBar'
import { WeatherCard } from './components/WeatherCard'
import { WeatherDetails } from './components/WeatherDetails'
import { HourlyForecast } from './components/HourlyForecast'
import { DailyForecast } from './components/DailyForecast'
import { SavedCities } from './components/SavedCities'
import { BackgroundLayer } from './components/BackgroundLayer'
import { WeatherAnimationLayer } from './components/animations/WeatherAnimationLayer'

const SHOW_DEMO_TAB = import.meta.env.VITE_SHOW_DEMO_TAB === 'true'

function HomeLayout() {
  const { loading, error, unit, setUnit, backgroundMode, setBackgroundMode } = useHomeContext()

  return (
    <div className="home-screen">
      <ThemeProvider />
      <BackgroundLayer />
      <WeatherAnimationLayer />

      {SHOW_DEMO_TAB && <DemoTestBar />}

      <header className="app-header">
        <div className="brand">
          <span className="brand-logo">🌤️</span>
          <span className="brand-title">WeatherNow</span>
        </div>
        <SearchBar />
        <div className="header-controls">
          <UnitToggle unit={unit} onChange={setUnit} />
          <BackgroundToggle mode={backgroundMode} onChange={setBackgroundMode} />
        </div>
      </header>

      <main className="app-main">
        {loading && <Loader />}

        {!loading && error && (
          <div className="error-banner glass">
            <span className="error-icon">⚠️</span>
            <p className="error-msg">{error}</p>
          </div>
        )}

        {!loading && (
          <div className="dashboard-grid">
            <div className="left-column">
              <WeatherCard />
              <SavedCities />
            </div>
            <div className="right-column">
              <WeatherDetails />
              <HourlyForecast />
              <DailyForecast />
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>WeatherNow 2.0 • Immersive Weather Experience</p>
      </footer>
    </div>
  )
}

export default function Home() {
  return (
    <HomeContextProvider>
      <HomeLayout />
    </HomeContextProvider>
  )
}
