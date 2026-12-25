import React from 'react'
import { MapPin } from 'lucide-react'
import { coverClass } from '../utils/coverColors'
import Avatar from './Avatar'

const VISIBLE_SKILLS = 3

export const OpenToWorkBadge = () => <span className="badge">Open to work</span>

// The small profile card. Wrap it in a link to make it clickable.
const PersonCard = ({ person }) => {
  const hiddenSkills = person.skills.length - VISIBLE_SKILLS

  return (
    <article className="person-card">
      <div className={`cover ${coverClass(person.coverColor)}`} />
      <div className="person-body">
        <Avatar user={person} size={64} />
        {person.openToWork && <OpenToWorkBadge />}
        <h2>{person.name}</h2>
        <p className="muted">{person.occupation || `@${person.username}`}</p>
        {person.location && (
          <p className="with-icon muted"><MapPin size={15} aria-hidden="true" /> {person.location}</p>
        )}
        {person.skills.length > 0 && (
          <ul className="tags">
            {person.skills.slice(0, VISIBLE_SKILLS).map((skill) => <li key={skill}>{skill}</li>)}
            {hiddenSkills > 0 && <li>+{hiddenSkills}</li>}
          </ul>
        )}
      </div>
    </article>
  )
}

export default PersonCard
