import React, { useEffect, useState } from 'react'
import { Search } from 'lucide-react'

const TYPING_PAUSE_MS = 300

// Searches while typing, after a short pause.
const SearchBar = ({ placeholder, onSearch }) => {
  const [text, setText] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => onSearch(text.trim()), TYPING_PAUSE_MS)
    return () => clearTimeout(timer)
  }, [text, onSearch])

  return (
    <div className="search-bar" role="search">
      <Search size={20} aria-hidden="true" />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
    </div>
  )
}

export default SearchBar
