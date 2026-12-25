import React from 'react'
import { ArrowRight, Globe, Palette, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import PersonCard from '../components/PersonCard'
import useAuthContext from '../hooks/useAuthContext'

// Made-up people that show what profiles look like.
const SAMPLE_PEOPLE = [
  { name: 'Meera Nair', username: 'meera', occupation: 'Product designer', location: 'Kochi', coverColor: 'coral', skills: ['Figma', 'Research'] },
  { name: 'Arjun Rao', username: 'arjun', occupation: 'Full-stack developer', location: 'Bengaluru', coverColor: 'blue', openToWork: true, skills: ['React', 'Node.js', 'MongoDB'] },
  { name: 'Lina Costa', username: 'lina', occupation: 'Data analyst', location: 'Lisbon', coverColor: 'teal', skills: ['Python', 'SQL'] },
]

const FEATURES = [
  [Palette, 'Make it yours', 'Pick a cover colour and add your projects, experience, skills and links.'],
  [Globe, 'Share it, or don’t', 'Send people one link, or keep your profile private. Contact details always stay hidden.'],
  [Search, 'Find your people', 'Search by name, place or skill, see who is open to work and save profiles for later.'],
]

const Home = () => {
  const { user } = useAuthContext()

  return (
    <div className="home">
      <section className="hero">
        <div>
          <h1>One profile for everything you do</h1>
          <p>Bring your projects, experience and skills together on a page you’ll be glad to share.</p>
          <div className="actions">
            <Link to={user ? '/dashboard' : '/signup'} className="btn btn-primary btn-large">
              {user ? 'Go to dashboard' : 'Create your profile'} <ArrowRight size={20} aria-hidden="true" />
            </Link>
            {!user && <Link to="/login" className="btn btn-light btn-large">Sign in</Link>}
          </div>
        </div>
        <div className="card-fan" aria-hidden="true">
          {SAMPLE_PEOPLE.map((person) => <PersonCard key={person.username} person={person} />)}
        </div>
      </section>

      <section className="features">
        {FEATURES.map(([Icon, title, description]) => (
          <article key={title}>
            <Icon size={28} aria-hidden="true" />
            <h2>{title}</h2>
            <p className="muted">{description}</p>
          </article>
        ))}
      </section>
    </div>
  )
}

export default Home
