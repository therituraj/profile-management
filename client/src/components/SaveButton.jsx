import React from 'react'
import { Bookmark, BookmarkCheck } from 'lucide-react'
import useAction from '../hooks/useAction'
import useApi from '../hooks/useApi'

const SaveButton = ({ profile, onChanged }) => {
  const api = useApi()
  const { isSaved } = profile
  const Icon = isSaved ? BookmarkCheck : Bookmark

  const [toggle, isRunning] = useAction(async () => {
    const url = `/account/saved/${encodeURIComponent(profile.username)}`
    await (isSaved ? api.delete(url) : api.put(url))
    onChanged()
  })

  return (
    <button
      type="button"
      className={`btn ${isSaved ? 'btn-light' : 'btn-primary'}`}
      disabled={isRunning}
      onClick={toggle}
    >
      <Icon size={18} aria-hidden="true" /> {isSaved ? 'Saved' : 'Save'}
    </button>
  )
}

export default SaveButton
