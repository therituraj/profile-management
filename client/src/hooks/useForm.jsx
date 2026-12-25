import { useState } from 'react'

// Keeps the values of a form. Inputs are matched by their `name`.
const useForm = (initialValues) => {
  const [values, setValues] = useState(initialValues)

  const setField = (name, value) => setValues((current) => ({ ...current, [name]: value }))

  const handleChange = ({ target }) =>
    setField(target.name, target.type === 'checkbox' ? target.checked : target.value)

  const reset = () => setValues(initialValues)

  return { values, setField, handleChange, reset }
}

export default useForm
