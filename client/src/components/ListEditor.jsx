import React from 'react'
import { Plus, Trash2 } from 'lucide-react'
import FormField from './FormField'

// Edits a list of entries, such as jobs or schools.
// `fields` describes the inputs of one entry: [{ name, label, ...inputProps }].
const ListEditor = ({ title, itemLabel, fields, items, onChange }) => {
  const addItem = () => {
    const emptyItem = Object.fromEntries(fields.map((field) => [field.name, '']))
    onChange([...items, emptyItem])
  }

  const removeItem = (index) => onChange(items.filter((_, position) => position !== index))

  const updateItem = (index, name, value) =>
    onChange(items.map((item, position) => (position === index ? { ...item, [name]: value } : item)))

  return (
    <section className="card">
      <h2>{title}</h2>
      {items.map((item, index) => (
        <fieldset key={index}>
          <legend>{itemLabel} {index + 1}</legend>
          <div className="form-grid">
            {fields.map((field) => (
              <FormField
                key={field.name}
                {...field}
                id={`${itemLabel}-${index}-${field.name}`}
                value={item[field.name] ?? ''}
                onChange={(event) => updateItem(index, field.name, event.target.value)}
              />
            ))}
          </div>
          <button type="button" className="btn btn-light" onClick={() => removeItem(index)}>
            <Trash2 size={18} aria-hidden="true" /> Remove
          </button>
        </fieldset>
      ))}
      <button type="button" className="btn btn-light" onClick={addItem}>
        <Plus size={18} aria-hidden="true" /> Add {itemLabel.toLowerCase()}
      </button>
    </section>
  )
}

export default ListEditor
