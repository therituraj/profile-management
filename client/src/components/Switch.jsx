import React from 'react'

// An on/off setting with a short explanation.
const Switch = ({ label, description, ...props }) => (
  <label className="switch">
    <span>
      <strong>{label}</strong>
      {description && <small>{description}</small>}
    </span>
    <input type="checkbox" role="switch" {...props} />
  </label>
)

export default Switch
