import React from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Checkbox from '../components/Checkbox'
import FormField from '../components/FormField'
import PasswordField from '../components/PasswordField'
import useAction from '../hooks/useAction'
import useApi from '../hooks/useApi'
import useAuthContext from '../hooks/useAuthContext'
import useForm from '../hooks/useForm'

const Login = () => {
  const api = useApi()
  const { login } = useAuthContext()
  const { values, handleChange } = useForm({ login: '', password: '', rememberMe: false })

  const [submit, isSubmitting] = useAction(async () => {
    const session = await api.post('/user/login', values)
    login({ ...session, rememberMe: values.rememberMe })
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    submit()
  }

  return (
    <AuthLayout title="Welcome back" description="Sign in to your profile." onSubmit={handleSubmit}>
      <FormField label="Email or username" name="login" autoComplete="username" required value={values.login} onChange={handleChange} />
      <PasswordField label="Password" name="password" autoComplete="current-password" required value={values.password} onChange={handleChange} />
      <Checkbox label="Remember me" name="rememberMe" checked={values.rememberMe} onChange={handleChange} />
      <button type="submit" className="btn btn-primary btn-large" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in…' : 'Sign in'}
      </button>
      <p className="muted">Don't have an account? <Link to="/signup">Sign up</Link></p>
    </AuthLayout>
  )
}

export default Login
