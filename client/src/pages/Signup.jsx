import React from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import AuthLayout from '../components/AuthLayout'
import Checkbox from '../components/Checkbox'
import FormField from '../components/FormField'
import PasswordField from '../components/PasswordField'
import useAction from '../hooks/useAction'
import useApi from '../hooks/useApi'
import useAuthContext from '../hooks/useAuthContext'
import useForm from '../hooks/useForm'
import { checkPassword, checkUsername } from '../utils/validation'

const Signup = () => {
  const api = useApi()
  const { login } = useAuthContext()
  const { values, handleChange } = useForm({
    name: '', username: '', email: '', password: '', acceptsTerms: false,
  })

  const [submit, isSubmitting] = useAction(async () => {
    const { acceptsTerms, ...account } = values
    const problem = checkUsername(account.username) || checkPassword(account.password)
    if (problem) throw new Error(problem)

    login(await api.post('/user/signup', account))
    toast.success('Your account has been created')
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    submit()
  }

  return (
    <AuthLayout title="Create your profile" description="It takes less than a minute." onSubmit={handleSubmit}>
      <FormField label="Name" name="name" autoComplete="name" required maxLength={60} value={values.name} onChange={handleChange} />
      <FormField label="Username" name="username" autoComplete="username" required maxLength={30} value={values.username} onChange={handleChange} />
      <FormField label="Email" name="email" type="email" autoComplete="email" required value={values.email} onChange={handleChange} />
      <PasswordField label="Password" name="password" showRules autoComplete="new-password" required value={values.password} onChange={handleChange} />
      <Checkbox label="I agree with the terms and conditions" name="acceptsTerms" required checked={values.acceptsTerms} onChange={handleChange} />
      <p className="muted">Your profile is public at first. You can make it private in Settings.</p>
      <button type="submit" className="btn btn-primary btn-large" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account…' : 'Create account'}
      </button>
      <p className="muted">Already have an account? <Link to="/login">Sign in</Link></p>
    </AuthLayout>
  )
}

export default Signup
