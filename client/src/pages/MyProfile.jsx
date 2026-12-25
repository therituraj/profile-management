import React from 'react'
import { Eye, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import LoadState from '../components/LoadState'
import ProfileView from '../components/ProfileView'
import ShareButton from '../components/ShareButton'
import useFetch from '../hooks/useFetch'

const ProfileActions = ({ username }) => (
  <>
    <Link to="/profile/edit" className="btn btn-primary">
      <Pencil size={18} aria-hidden="true" /> Edit profile
    </Link>
    <Link to={`/u/${encodeURIComponent(username)}`} className="btn btn-light">
      <Eye size={18} aria-hidden="true" /> View as others
    </Link>
    <ShareButton username={username} />
  </>
)

const MyProfile = () => {
  const result = useFetch('/account')

  return (
    <LoadState {...result}>
      {(profile) => (
        <ProfileView profile={profile} actions={<ProfileActions username={profile.username} />} />
      )}
    </LoadState>
  )
}

export default MyProfile
