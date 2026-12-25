import React, { useEffect } from 'react'

const SITE_NAME = 'Mern Profile'

// The heading of a page. Also sets the title of the browser tab.
const PageHeader = ({ title, description, children }) => {
  useEffect(() => {
    document.title = `${title} · ${SITE_NAME}`
    return () => {
      document.title = SITE_NAME
    }
  }, [title])

  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        {description && <p className="muted">{description}</p>}
      </div>
      {children}
    </header>
  )
}

export default PageHeader
