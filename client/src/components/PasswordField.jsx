import React, { useState } from 'react'
import { Check, Circle, Eye, EyeOff } from 'lucide-react'
import { PASSWORD_RULES } from '../utils/validation'
import FormField from './FormField'

const RuleList = ({ password }) => (
  <ul className="password-rules" aria-label="Password rules">
    {PASSWORD_RULES.map(({ label, test }) => {
      const isMet = test(password)
      const Icon = isMet ? Check : Circle
      return (
        <li key={label} className={isMet ? 'met' : ''}>
          <Icon size={14} aria-label={isMet ? 'Done' : 'Missing'} /> {label}
        </li>
      )
    })}
  </ul>
)

// A password input that can be made readable. Use `showRules` when choosing a new password.
const PasswordField = ({ showRules = false, value, ...props }) => {
  const [isReadable, setIsReadable] = useState(false)
  const Icon = isReadable ? EyeOff : Eye

  const toggleButton = (
    <button
      type="button"
      className="icon-button"
      aria-label={isReadable ? 'Hide password' : 'Show password'}
      onClick={() => setIsReadable(!isReadable)}
    >
      <Icon size={18} />
    </button>
  )

  return (
    <div>
      <FormField {...props} type={isReadable ? 'text' : 'password'} value={value} suffix={toggleButton} />
      {showRules && <RuleList password={value} />}
    </div>
  )
}

export default PasswordField
