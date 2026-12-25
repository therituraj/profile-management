import React, { useState } from 'react'
import LoadState from '../components/LoadState'
import LoginTable from '../components/LoginTable'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import useFetch from '../hooks/useFetch'

const LoginActivity = () => {
  const [page, setPage] = useState(1)
  const activity = useFetch(`/account/activity?page=${page}`)

  return (
    <>
      <PageHeader
        title="Login activity"
        description="Logins from the last 90 days. If you don't recognise one, change your password."
      />
      <LoadState {...activity}>
        {({ items, totalPages }) => (
          <section className="card">
            <LoginTable logins={items} />
            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
          </section>
        )}
      </LoadState>
    </>
  )
}

export default LoginActivity
