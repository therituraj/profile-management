import React from 'react'
import { toast } from 'react-toastify'
import PageHeader from '../components/PageHeader'
import PasswordField from '../components/PasswordField'
import Switch from '../components/Switch'
import useAction from '../hooks/useAction'
import useApi from '../hooks/useApi'
import useAuthContext from '../hooks/useAuthContext'
import useForm from '../hooks/useForm'
import { checkPassword } from '../utils/validation'

const VisibilitySetting = () => {
  const api = useApi()
  const { user, updateSession } = useAuthContext()

  const [setIsPublic, isSaving] = useAction(async (isPublic) => {
    updateSession({ user: await api.patch('/account', { isPublic }) })
    toast.success(isPublic ? 'Your profile is now public' : 'Your profile is now private')
  })

  return (
    <section className="card">
      <h2>Visibility</h2>
      <Switch
        label="Public profile"
        description="Anyone with the link can open it, and signed-in users can find you in search."
        checked={user.isPublic}
        disabled={isSaving}
        onChange={(event) => setIsPublic(event.target.checked)}
      />
      <p className="muted">Your email, phone and date of birth are never shown to others.</p>
    </section>
  )
}

const ChangePassword = () => {
  const api = useApi()
  const { rememberMe, updateSession } = useAuthContext()
  const { values, handleChange, reset } = useForm({ currentPassword: '', newPassword: '', repeatPassword: '' })

  const [submit, isSubmitting] = useAction(async () => {
    const { currentPassword, newPassword, repeatPassword } = values
    if (newPassword !== repeatPassword) throw new Error('The new passwords do not match')
    const problem = checkPassword(newPassword)
    if (problem) throw new Error(problem)

    updateSession(await api.put('/account/password', { currentPassword, newPassword, rememberMe }))
    reset()
    toast.success('Password changed. Other devices have been logged out')
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    submit()
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Change password</h2>
      <PasswordField label="Current password" name="currentPassword" autoComplete="current-password" required value={values.currentPassword} onChange={handleChange} />
      <PasswordField label="New password" name="newPassword" autoComplete="new-password" required showRules value={values.newPassword} onChange={handleChange} />
      <PasswordField label="Repeat new password" name="repeatPassword" autoComplete="new-password" required value={values.repeatPassword} onChange={handleChange} />
      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Change password</button>
    </form>
  )
}

const DeleteAccount = () => {
  const api = useApi()
  const { logout } = useAuthContext()
  const { values, handleChange } = useForm({ password: '' })

  const [submit, isSubmitting] = useAction(async () => {
    await api.delete('/account', values)
    toast.success('Your account has been deleted')
    logout()
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    submit()
  }

  return (
    <form className="card danger-zone" onSubmit={handleSubmit}>
      <h2>Delete account</h2>
      <p className="muted">This permanently deletes your profile, picture and login history. It cannot be undone.</p>
      <PasswordField label="Confirm with your password" id="delete-password" name="password" autoComplete="current-password" required value={values.password} onChange={handleChange} />
      <button type="submit" className="btn btn-danger" disabled={isSubmitting}>Delete account permanently</button>
    </form>
  )
}

const Settings = () => (
  <>
    <PageHeader title="Settings" />
    <VisibilitySetting />
    <ChangePassword />
    <DeleteAccount />
  </>
)

export default Settings
