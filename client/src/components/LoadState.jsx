import React from 'react'
import { SearchX } from 'lucide-react'
import EmptyState from './EmptyState'

const Skeleton = () => (
  <div role="status">
    <span className="visually-hidden">Loading</span>
    <div className="skeleton skeleton-tall" />
    <div className="skeleton" />
    <div className="skeleton" />
  </div>
)

// Shows a placeholder or an error until there is data, then calls children(data).
const LoadState = ({ data, error, isLoading, reload, children }) => {
  if (error) {
    return (
      <div role="alert">
        <EmptyState icon={SearchX} title={error}>
          <button type="button" className="btn btn-light" onClick={reload}>Try again</button>
        </EmptyState>
      </div>
    )
  }
  if (!data) return <Skeleton />

  return <div className="loaded" aria-busy={isLoading}>{children(data)}</div>
}

export default LoadState
