import React from 'react'
import { ArrowUpRight, Cake, CalendarDays, Mail, MapPin, Phone, UserRound } from 'lucide-react'
import { coverClass } from '../utils/coverColors'
import { formatBirthday, formatDate, formatYears } from '../utils/format'
import Avatar from './Avatar'
import { OpenToWorkBadge } from './PersonCard'

const LINK_LABELS = { website: 'Website', github: 'GitHub', linkedin: 'LinkedIn', twitter: 'Twitter' }

const Section = ({ title, children }) => (
  <section className="card">
    <h2>{title}</h2>
    {children}
  </section>
)

const ProfileHeader = ({ profile, actions }) => (
  <header className="profile-header">
    <div className={`cover ${coverClass(profile.coverColor)}`} />
    <div className="profile-heading">
      <Avatar user={profile} size={128} />
      <div className="profile-name">
        <h1>{profile.name}</h1>
        <p className="muted">
          {[profile.occupation, `@${profile.username}`].filter(Boolean).join(' · ')}
        </p>
        {profile.openToWork && <OpenToWorkBadge />}
      </div>
      <div className="actions">{actions}</div>
    </div>
  </header>
)

const Details = ({ profile }) => {
  // Email, phone and date of birth are only present on the user's own profile.
  const rows = [
    [MapPin, 'Location', profile.location],
    [Mail, 'Email', profile.email],
    [Phone, 'Phone', profile.phone],
    [Cake, 'Date of birth', profile.dateOfBirth && formatBirthday(profile.dateOfBirth)],
    [UserRound, 'Gender', profile.gender],
    [CalendarDays, 'Joined', profile.createdAt && formatDate(profile.createdAt)],
  ].filter(([, , value]) => value)

  return (
    <dl className="details">
      {rows.map(([Icon, label, value]) => (
        <div key={label}>
          <Icon size={18} aria-hidden="true" />
          <div><dt>{label}</dt><dd>{value}</dd></div>
        </div>
      ))}
    </dl>
  )
}

const Timeline = ({ entries }) => (
  <ol className="timeline">
    {entries.map(({ title, subtitle, years, description }, index) => (
      <li key={index}>
        <h3>{title}</h3>
        <p className="muted">{[subtitle, years].filter(Boolean).join(' · ')}</p>
        {description && <p className="multiline">{description}</p>}
      </li>
    ))}
  </ol>
)

const Projects = ({ projects }) => (
  <ul className="projects">
    {projects.map(({ title, link, description }, index) => (
      <li key={index}>
        <h3>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer">
              {title} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ) : title}
        </h3>
        {description && <p className="muted multiline">{description}</p>}
      </li>
    ))}
  </ul>
)

const Links = ({ links }) => (
  <ul className="link-list">
    {links.map(([name, url]) => (
      <li key={name}>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {LINK_LABELS[name]} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
)

const toJobEntry = (job) => ({ ...job, subtitle: job.company, years: formatYears(job) })
const toSchoolEntry = (entry) => ({ title: entry.school, subtitle: entry.degree, years: formatYears(entry) })

// Used for both the user's own profile and other people's profiles.
const ProfileView = ({ profile, actions }) => {
  const { bio, projects, experience, education, skills, socialLinks } = profile
  const links = Object.entries(socialLinks || {}).filter(([name, url]) => LINK_LABELS[name] && url)
  const hasStory = bio || projects.length + experience.length + education.length > 0

  return (
    <>
      <ProfileHeader profile={profile} actions={actions} />
      <div className="profile-columns">
        <div className="stack">
          {bio && <Section title="About"><p className="multiline">{bio}</p></Section>}
          {projects.length > 0 && <Section title="Projects"><Projects projects={projects} /></Section>}
          {experience.length > 0 && (
            <Section title="Work experience"><Timeline entries={experience.map(toJobEntry)} /></Section>
          )}
          {education.length > 0 && (
            <Section title="Education"><Timeline entries={education.map(toSchoolEntry)} /></Section>
          )}
          {!hasStory && (
            <Section title="About"><p className="muted">{profile.name} hasn't added a bio yet.</p></Section>
          )}
        </div>
        <aside className="stack">
          <Section title="Details"><Details profile={profile} /></Section>
          {skills.length > 0 && (
            <Section title="Skills">
              <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </Section>
          )}
          {links.length > 0 && <Section title="Links"><Links links={links} /></Section>}
        </aside>
      </div>
    </>
  )
}

export default ProfileView
