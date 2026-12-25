import { useCallback, useEffect, useState } from 'react'
import useApi from './useApi'

const LOADING = { data: null, error: null, isLoading: true }

// Loads data when the page opens and again whenever `path` changes.
const useFetch = (path) => {
  const api = useApi()
  const [state, setState] = useState(LOADING)
  const [reloadCount, setReloadCount] = useState(0)

  useEffect(() => {
    let isCurrent = true // Ignores answers that arrive after `path` has changed
    const update = (newState) => isCurrent && setState(newState)

    setState((previous) => ({ ...previous, error: null, isLoading: true }))
    api
      .get(path)
      .then((data) => update({ data, error: null, isLoading: false }))
      .catch((error) => update({ data: null, error: error.message, isLoading: false }))

    return () => {
      isCurrent = false
    }
  }, [api, path, reloadCount])

  const reload = useCallback(() => setReloadCount((count) => count + 1), [])

  return { ...state, reload }
}

export default useFetch
