import React from 'react'

const Checkbox = ({ label, ...props }) => (
  <label className="checkbox">
    <input type="checkbox" {...props} />
    <span>{label}</span>
  </label>
)

export default Checkbox
