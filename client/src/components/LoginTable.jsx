import React from 'react'
import { Monitor } from 'lucide-react'
import { formatDateTime } from '../utils/format'

const LoginTable = ({ logins }) => {
  if (logins.length === 0) return <p className="muted">No logins recorded yet.</p>

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr><th>Device</th><th>Date</th><th>IP address</th></tr>
        </thead>
        <tbody>
          {logins.map((login) => (
            <tr key={login.id}>
              <td>
                <span className="with-icon"><Monitor size={18} aria-hidden="true" /> {login.device}</span>
              </td>
              <td>{formatDateTime(login.createdAt)}</td>
              <td>{login.ip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default LoginTable
