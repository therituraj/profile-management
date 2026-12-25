import React, { useState } from 'react'
import { toast } from 'react-toastify'
import Avatar from '../components/Avatar'
import ConfirmButton from '../components/ConfirmButton'
import FormField from '../components/FormField'
import LoadState from '../components/LoadState'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'
import useAction from '../hooks/useAction'
import useApi from '../hooks/useApi'
import useAuthContext from '../hooks/useAuthContext'
import usePagedSearch from '../hooks/usePagedSearch'
import { checkPassword } from '../utils/validation'

const ResetPasswordForm = ({ user, onClose }) => {
  const api = useApi()
  const [newPassword, setNewPassword] = useState('')

  const [submit, isSubmitting] = useAction(async () => {
    const problem = checkPassword(newPassword)
    if (problem) throw new Error(problem)

    await api.put(`/admin/users/${user.id}/password`, { newPassword })
    toast.success(`Password reset for ${user.name}`)
    onClose()
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    submit()
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Reset password for {user.name}</h2>
      <FormField
        label="New password"
        name="newPassword"
        autoComplete="off"
        autoFocus
        required
        hint="Share it with the user yourself. They will be logged out."
        value={newPassword}
        onChange={(event) => setNewPassword(event.target.value)}
      />
      <div className="actions">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>Reset password</button>
        <button type="button" className="btn btn-light" onClick={onClose}>Cancel</button>
      </div>
    </form>
  )
}

const UserActions = ({ user, onChanged, onResetPassword }) => {
  const api = useApi()
  const url = `/admin/users/${user.id}`
  const isAdmin = user.role === 'admin'

  const [run, isRunning] = useAction(async (action, message) => {
    await action()
    toast.success(message)
    onChanged()
  })

  const toggleBlocked = () =>
    run(
      () => api.patch(`${url}/blocked`, { isBlocked: !user.isBlocked }),
      `${user.name} ${user.isBlocked ? 'unblocked' : 'blocked'}`
    )

  const toggleRole = () => {
    const role = isAdmin ? 'user' : 'admin'
    run(() => api.patch(`${url}/role`, { role }), `${user.name} is now ${isAdmin ? 'a user' : 'an admin'}`)
  }

  const remove = () => run(() => api.delete(url), `${user.name} deleted`)

  return (
    <div className="actions">
      <button type="button" className="btn btn-light" disabled={isRunning} onClick={toggleBlocked}>
        {user.isBlocked ? 'Unblock' : 'Block'}
      </button>
      <ConfirmButton
        className="btn btn-light"
        disabled={isRunning}
        title={isAdmin ? `Remove ${user.name} as admin?` : `Make ${user.name} an admin?`}
        text="Admins can block and delete users, change roles and reset passwords."
        confirmLabel={isAdmin ? 'Remove as admin' : 'Confirm admin'}
        onConfirm={toggleRole}
      >
        {isAdmin ? 'Remove admin' : 'Make admin'}
      </ConfirmButton>
      <button type="button" className="btn btn-light" disabled={isRunning} onClick={onResetPassword}>
        Reset password
      </button>
      <ConfirmButton
        className="btn btn-danger"
        disabled={isRunning}
        title={`Delete ${user.name}?`}
        text="This permanently deletes the account and everything in it."
        confirmLabel="Delete account"
        onConfirm={remove}
      >
        Delete
      </ConfirmButton>
    </div>
  )
}

const UserTable = ({ users, onChanged, onResetPassword }) => {
  const { user: currentUser } = useAuthContext()

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr><th>User</th><th>Role</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <div className="user-cell">
                  <Avatar user={user} size={40} />
                  <div>
                    {user.name} <span className="muted">@{user.username}</span>
                    <br />
                    <span className="muted">{user.email}</span>
                  </div>
                </div>
              </td>
              <td>{user.role}</td>
              <td>
                <span className={`badge ${user.isBlocked ? 'badge-danger' : ''}`}>
                  {user.isBlocked ? 'Blocked' : 'Active'}
                </span>
              </td>
              <td>
                {user.email === currentUser.email ? (
                  <span className="muted">This is you</span>
                ) : (
                  <UserActions user={user} onChanged={onChanged} onResetPassword={() => onResetPassword(user)} />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const Admin = () => {
  const { result: users, searchFor, setPage } = usePagedSearch('/admin/users')
  const [userToReset, setUserToReset] = useState(null)

  return (
    <>
      <PageHeader title="Manage users" />
      <SearchBar placeholder="Search by name, username or email" onSearch={searchFor} />
      {userToReset && (
        <ResetPasswordForm key={userToReset.id} user={userToReset} onClose={() => setUserToReset(null)} />
      )}
      <LoadState {...users}>
        {({ items, page, totalPages, total }) => (
          <section className="card">
            <p className="muted">{total} {total === 1 ? 'user' : 'users'}</p>
            <UserTable users={items} onChanged={users.reload} onResetPassword={setUserToReset} />
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </section>
        )}
      </LoadState>
    </>
  )
}

export default Admin
