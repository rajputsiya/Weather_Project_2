import { useState, useRef, useEffect } from 'react'
import { useHomeContext } from '../context'

export function SearchBar() {
  const {
    searchQuery,
    setSearchQuery,
    suggestions,
    suggestionsLoading,
    searchCity,
    selectSuggestion,
    refetchLocation
  } = useHomeContext()

  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      searchCity(searchQuery.trim())
      setIsOpen(false)
    }
  }

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="search-container" ref={containerRef}>
      <form onSubmit={handleSubmit} className="search-form glass">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search city..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setIsOpen(true)
          }}
          onFocus={() => setIsOpen(true)}
        />
        <button
          type="button"
          className="geo-btn"
          onClick={refetchLocation}
          title="Use current location"
        >
          📍
        </button>
      </form>

      {isOpen && (suggestions.length > 0 || suggestionsLoading) && (
        <div className="suggestions-dropdown glass">
          {suggestionsLoading && <div className="suggestion-item loading">Searching...</div>}
          {!suggestionsLoading &&
            suggestions.map((item, idx) => (
              <div
                key={`${item.lat}-${item.lon}-${idx}`}
                className="suggestion-item"
                onClick={() => {
                  selectSuggestion(item)
                  setIsOpen(false)
                }}
              >
                <span className="suggestion-city">{item.name}</span>
                <span className="suggestion-meta">
                  {item.state ? `${item.state}, ` : ''}{item.country}
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
