import React from 'react'
import { Pencil } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import LoadState from '../components/LoadState'
import ProfileView from '../components/ProfileView'
import SaveButton from '../components/SaveButton'
import ShareButton from '../components/ShareButton'
import useAuthContext from '../hooks/useAuthContext'
import useFetch from '../hooks/useFetch'

const PublicProfile = () => {
  const { username } = useParams()
  const { user } = useAuthContext()
  const result = useFetch(`/profiles/${encodeURIComponent(username)}`)

  const renderActions = (profile) => (
    <>
      {user && !profile.isOwner && <SaveButton profile={profile} onChanged={result.reload} />}
      {profile.isOwner && (
        <Link to="/profile/edit" className="btn btn-primary"><Pencil size={18} aria-hidden="true" /> Edit</Link>
      )}
      <ShareButton username={profile.username} />
    </>
  )

  return (
    <LoadState {...result}>
      {(profile) => <ProfileView profile={profile} actions={renderActions(profile)} />}
    </LoadState>
  )
}

export default PublicProfile
