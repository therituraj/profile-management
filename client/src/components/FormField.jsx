import React from 'react'

// A labelled input. Use as="textarea" or as="select" for other kinds of fields.
// `suffix` is shown inside the input, on the right.
const FormField = ({ label, name, id = name, as: Control = 'input', hint, suffix, children, ...props }) => {
  const hintId = hint ? `${id}-hint` : undefined

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="field-control">
        <Control id={id} name={name} aria-describedby={hintId} {...props}>
          {children}
        </Control>
        {suffix}
      </div>
      {hint && <small id={hintId}>{hint}</small>}
    </div>
  )
}

export default FormField
