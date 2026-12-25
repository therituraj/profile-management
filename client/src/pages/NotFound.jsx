import React from 'react'
import { SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'

const NotFound = () => (
  <EmptyState icon={SearchX} title="Page not found" text="Check the address, or start again from the home page.">
    <Link to="/" className="btn btn-primary">Go home</Link>
  </EmptyState>
)

export default NotFound
