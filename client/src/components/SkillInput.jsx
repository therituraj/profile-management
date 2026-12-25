import React, { useState } from 'react'
import { X } from 'lucide-react'
import FormField from './FormField'

const SkillInput = ({ skills, onChange }) => {
  const [text, setText] = useState('')

  // Pasting "React, Node" adds two skills.
  const addSkills = () => {
    const newSkills = text.split(',').map((skill) => skill.trim()).filter(Boolean)
    if (newSkills.length > 0) onChange([...new Set([...skills, ...newSkills])])
    setText('')
  }

  const handleKeyDown = (event) => {
    if (event.key !== 'Enter' && event.key !== ',') return
    event.preventDefault() // Enter would submit the whole form
    addSkills()
  }

  return (
    <div>
      <FormField
        label="Add a skill"
        name="newSkill"
        placeholder="For example: React"
        hint="Press Enter after each skill"
        maxLength={40}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addSkills}
      />
      {skills.length > 0 && (
        <ul className="tags">
          {skills.map((skill) => (
            <li key={skill}>
              {skill}
              <button
                type="button"
                aria-label={`Remove ${skill}`}
                onClick={() => onChange(skills.filter((other) => other !== skill))}
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SkillInput
