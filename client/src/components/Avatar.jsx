import React from 'react'
import { coverClass } from '../utils/coverColors'

const getInitials = (name) => {
  const words = name.trim().split(/\s+/)
  const letters = words.length > 1 ? [words[0], words[words.length - 1]] : words
  return letters.map((word) => [...word][0]).join('').toUpperCase()
}

// Shows the user's picture, or their initials on their cover colour.
const Avatar = ({ user, size = 48 }) => {
  if (user.avatar) {
    return <img className="avatar" src={user.avatar} alt="" style={{ width: size, height: size }} />
  }

  return (
    <span
      className={`avatar avatar-initials ${coverClass(user.coverColor)}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      aria-hidden="true"
    >
      {getInitials(user.name)}
    </span>
  )
}

export default Avatar
