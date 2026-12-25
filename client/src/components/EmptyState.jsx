import React from 'react'

const EmptyState = ({ icon: Icon, title, text, children }) => (
  <div className="empty-state">
    <span className="empty-icon"><Icon size={28} aria-hidden="true" /></span>
    <h2>{title}</h2>
    {text && <p className="muted">{text}</p>}
    {children}
  </div>
)

export default EmptyState
