import React from 'react'
import { Check } from 'lucide-react'
import { COVER_COLORS, coverClass } from '../utils/coverColors'

const CoverPicker = ({ value, onChange }) => (
  <fieldset className="cover-picker">
    <legend>Cover colour</legend>
    {COVER_COLORS.map((color) => (
      <label key={color} className={coverClass(color)} title={color}>
        <input
          type="radio"
          name="coverColor"
          aria-label={color}
          checked={value === color}
          onChange={() => onChange(color)}
        />
        {value === color && <Check size={18} aria-hidden="true" />}
      </label>
    ))}
  </fieldset>
)

export default CoverPicker
