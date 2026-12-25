import React from 'react'
import heroImage from '../images/hero.png'

// The two-column layout shared by the login and signup pages.
const AuthLayout = ({ title, description, onSubmit, children }) => (
  <div className="auth-page">
    <div className="auth-panel cover cover-blue">
      <h2>Your work, your story, one link.</h2>
      <img src={heroImage} alt="" />
    </div>
    <form className="stack" onSubmit={onSubmit}>
      <div>
        <h1>{title}</h1>
        <p className="muted">{description}</p>
      </div>
      {children}
    </form>
  </div>
)

export default AuthLayout
