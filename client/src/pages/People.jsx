import React, { useState } from 'react'
import { SearchX } from 'lucide-react'
import EmptyState from '../components/EmptyState'
import LoadState from '../components/LoadState'
import PageHeader from '../components/PageHeader'
import Pagination from '../components/Pagination'
import PeopleGrid from '../components/PeopleGrid'
import SearchBar from '../components/SearchBar'
import usePagedSearch from '../hooks/usePagedSearch'

const People = () => {
  const [openToWork, setOpenToWork] = useState(false)
  const { result, searchFor, setPage } = usePagedSearch('/profiles', { openToWork })

  const toggleOpenToWork = () => {
    setOpenToWork(!openToWork)
    setPage(1)
  }

  return (
    <>
      <PageHeader title="People" description="Find someone by what they do or where they are." />
      <div className="toolbar">
        <SearchBar placeholder="Search by name, username, location or skill" onSearch={searchFor} />
        <button type="button" className="chip" aria-pressed={openToWork} onClick={toggleOpenToWork}>
          Open to work
        </button>
      </div>
      <LoadState {...result}>
        {({ items, page, total, totalPages }) => (
          items.length === 0 ? (
            <EmptyState icon={SearchX} title="No one matches" text="Try a shorter search or remove the filter." />
          ) : (
            <>
              <p className="muted">{total} {total === 1 ? 'person' : 'people'}</p>
              <PeopleGrid people={items} />
              <Pagination page={page} totalPages={totalPages} onChange={setPage} />
            </>
          )
        )}
      </LoadState>
    </>
  )
}

export default People
