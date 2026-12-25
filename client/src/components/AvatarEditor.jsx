import React, { useRef } from 'react'
import { Camera } from 'lucide-react'
import { toast } from 'react-toastify'
import useAction from '../hooks/useAction'
import useApi from '../hooks/useApi'
import useAuthContext from '../hooks/useAuthContext'
import { AVATAR_TYPES, checkAvatar } from '../utils/validation'
import Avatar from './Avatar'

const AvatarEditor = () => {
  const api = useApi()
  const { user, updateSession } = useAuthContext()
  const fileInput = useRef(null)

  const [upload, isUploading] = useAction(async (file) => {
    const problem = checkAvatar(file)
    if (problem) throw new Error(problem)

    const body = new FormData()
    body.append('avatar', file)
    updateSession({ user: await api.put('/account/avatar', body) })
    toast.success('Profile picture updated')
  })

  const [remove, isRemoving] = useAction(async () => {
    updateSession({ user: await api.delete('/account/avatar') })
    toast.success('Profile picture removed')
  })

  const handleFileChange = (event) => {
    const [file] = event.target.files
    event.target.value = '' // Allows choosing the same file again
    if (file) upload(file)
  }

  const isBusy = isUploading || isRemoving

  return (
    <section className="card avatar-editor">
      <Avatar user={user} size={96} />
      <div>
        <h2>Profile picture</h2>
        <p className="muted">JPG, PNG or WebP, up to 2 MB. Without a picture, your initials are shown.</p>
      </div>
      <div className="actions">
        <input
          ref={fileInput}
          type="file"
          hidden
          accept={AVATAR_TYPES.join(',')}
          onChange={handleFileChange}
        />
        <button type="button" className="btn btn-primary" disabled={isBusy} onClick={() => fileInput.current.click()}>
          <Camera size={18} aria-hidden="true" /> {isUploading ? 'Uploading…' : 'Change picture'}
        </button>
        {user.avatar && (
          <button type="button" className="btn btn-light" disabled={isBusy} onClick={remove}>Remove</button>
        )}
      </div>
    </section>
  )
}

export default AvatarEditor
