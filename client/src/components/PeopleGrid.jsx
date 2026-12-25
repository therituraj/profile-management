import React from 'react'
import { Link } from 'react-router-dom'
import PersonCard from './PersonCard'

const PeopleGrid = ({ people }) => (
  <div className="people-grid">
    {people.map((person) => (
      <Link key={person.username} to={`/u/${encodeURIComponent(person.username)}`}>
        <PersonCard person={person} />
      </Link>
    ))}
  </div>
)

export default PeopleGrid
