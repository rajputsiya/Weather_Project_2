import Home from './screens/home/home'
import { ErrorBoundary } from './component/ErrorBoundary'
import './App.css'

function App() {
  return (
    <ErrorBoundary>
      <Home />
    </ErrorBoundary>
  )
}

export default App
