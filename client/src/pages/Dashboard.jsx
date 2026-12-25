import React from 'react'
import { ArrowRight, Bookmark, Eye, Globe, Lock, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import LoadState from '../components/LoadState'
import LoginTable from '../components/LoginTable'
import PageHeader from '../components/PageHeader'
import PersonCard from '../components/PersonCard'
import ShareButton from '../components/ShareButton'
import useFetch from '../hooks/useFetch'

const Stat = ({ icon: Icon, value, label, to }) => (
  <Link to={to} className="card stat">
    <Icon size={22} aria-hidden="true" />
    <strong>{value}</strong>
    <span className="muted">{label}</span>
  </Link>
)

const Completion = ({ percentage, missing }) => (
  <section className="card completion">
    <div className="ring" style={{ '--value': `${percentage}%` }} role="img" aria-label={`${percentage}% complete`}>
      <strong>{percentage}%</strong>
    </div>
    <div>
      <h2>{missing.length > 0 ? 'Finish your profile' : 'Your profile is complete'}</h2>
      <p className="muted">
        {missing.length > 0 ? 'Add these so people get the full picture:' : 'Everything is filled in. Time to share it.'}
      </p>
      <ul className="tags">
        {missing.map((label) => (
          <li key={label}><Link to="/profile/edit"><Plus size={14} aria-hidden="true" /> {label}</Link></li>
        ))}
      </ul>
    </div>
  </section>
)

const Dashboard = () => {
  const dashboard = useFetch('/account/dashboard')

  return (
    <LoadState {...dashboard}>
      {({ profile, completion, viewerCount, savedCount, recentLogins }) => (
        <>
          <PageHeader title={`Welcome, ${profile.name}`} description="Here is how your profile is doing.">
            <ShareButton username={profile.username} />
          </PageHeader>
          <div className="dashboard-columns">
            <div className="stack">
              <Completion {...completion} />
              <div className="stats">
                <Stat icon={Eye} value={viewerCount} label="People who viewed you in 90 days" to="/profile" />
                <Stat icon={Bookmark} value={savedCount} label="People you saved" to="/saved" />
                <Stat
                  icon={profile.isPublic ? Globe : Lock}
                  value={profile.isPublic ? 'Public' : 'Private'}
                  label="Profile visibility"
                  to="/settings"
                />
              </div>
            </div>
            <Link to="/profile" aria-label="Open my profile"><PersonCard person={profile} /></Link>
          </div>
          <section className="card">
            <h2>Recent logins</h2>
            <LoginTable logins={recentLogins} />
            <Link to="/activity" className="btn btn-plain">View all <ArrowRight size={18} aria-hidden="true" /></Link>
          </section>
        </>
      )}
    </LoadState>
  )
}

export default Dashboard
