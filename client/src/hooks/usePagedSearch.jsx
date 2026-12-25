import { useCallback, useState } from 'react'
import useFetch from './useFetch'

// Loads a searchable list one page at a time. `filters` are extra URL parameters.
const usePagedSearch = (path, filters = {}) => {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const result = useFetch(`${path}?${new URLSearchParams({ ...filters, search, page })}`)

  const searchFor = useCallback((text) => {
    setSearch(text)
    setPage(1)
  }, [])

  return { result, searchFor, setPage }
}

export default usePagedSearch
