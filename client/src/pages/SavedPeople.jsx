import React from 'react'
import { Bookmark } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import LoadState from '../components/LoadState'
import PageHeader from '../components/PageHeader'
import PeopleGrid from '../components/PeopleGrid'
import useFetch from '../hooks/useFetch'

const SavedPeople = () => {
  const saved = useFetch('/account/saved')

  return (
    <>
      <PageHeader title="Saved people" description="Only you can see this list." />
      <LoadState {...saved}>
        {(people) => (
          people.length > 0 ? (
            <PeopleGrid people={people} />
          ) : (
            <EmptyState icon={Bookmark} title="No saved people yet" text="Open someone’s profile and choose Save to keep it here.">
              <Link to="/people" className="btn btn-primary">Browse people</Link>
            </EmptyState>
          )
        )}
      </LoadState>
    </>
  )
}

export default SavedPeople
