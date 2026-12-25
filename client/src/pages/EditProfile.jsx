import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import AvatarEditor from '../components/AvatarEditor'
import CoverPicker from '../components/CoverPicker'
import FormField from '../components/FormField'
import ListEditor from '../components/ListEditor'
import LoadState from '../components/LoadState'
import PageHeader from '../components/PageHeader'
import SkillInput from '../components/SkillInput'
import Switch from '../components/Switch'
import useAction from '../hooks/useAction'
import useApi from '../hooks/useApi'
import useAuthContext from '../hooks/useAuthContext'
import useFetch from '../hooks/useFetch'
import useForm from '../hooks/useForm'

const GENDER_OPTIONS = [
  ['', 'Not set'],
  ['male', 'Male'],
  ['female', 'Female'],
  ['other', 'Other'],
  ['prefer not to say', 'Prefer not to say'],
]

const YEAR_FIELDS = [
  { name: 'startYear', label: 'Start year', type: 'number', min: 1900, max: 2100 },
  { name: 'endYear', label: 'End year (empty if ongoing)', type: 'number', min: 1900, max: 2100 },
]

const EXPERIENCE_FIELDS = [
  { name: 'title', label: 'Job title', required: true, maxLength: 100 },
  { name: 'company', label: 'Company', required: true, maxLength: 100 },
  ...YEAR_FIELDS,
  { name: 'description', label: 'Description', as: 'textarea', maxLength: 500 },
]

const EDUCATION_FIELDS = [
  { name: 'school', label: 'School', required: true, maxLength: 100 },
  { name: 'degree', label: 'Degree', maxLength: 100 },
  ...YEAR_FIELDS,
]

const PROJECT_FIELDS = [
  { name: 'title', label: 'Title', required: true, maxLength: 100 },
  { name: 'link', label: 'Link', type: 'url', placeholder: 'https://' },
  { name: 'description', label: 'Description', as: 'textarea', maxLength: 500 },
]

const LINK_FIELDS = [
  ['website', 'Website'],
  ['github', 'GitHub'],
  ['linkedin', 'LinkedIn'],
  ['twitter', 'Twitter'],
]

// Date inputs need the format YYYY-MM-DD.
const toFormValues = (profile) => ({
  name: profile.name,
  username: profile.username,
  bio: profile.bio,
  phone: profile.phone,
  location: profile.location,
  occupation: profile.occupation,
  gender: profile.gender,
  dateOfBirth: profile.dateOfBirth ? profile.dateOfBirth.slice(0, 10) : '',
  coverColor: profile.coverColor,
  openToWork: profile.openToWork,
  skills: profile.skills,
  projects: profile.projects,
  experience: profile.experience,
  education: profile.education,
  socialLinks: profile.socialLinks,
})

const ProfileForm = ({ profile }) => {
  const api = useApi()
  const navigate = useNavigate()
  const { updateSession } = useAuthContext()
  const { values, setField, handleChange } = useForm(toFormValues(profile))

  const [save, isSaving] = useAction(async () => {
    updateSession({ user: await api.patch('/account', values) })
    toast.success('Profile saved')
    navigate('/profile')
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    save()
  }

  const handleLinkChange = ({ target }) =>
    setField('socialLinks', { ...values.socialLinks, [target.name]: target.value })

  const fieldProps = (name) => ({ name, value: values[name], onChange: handleChange })

  return (
    <form className="stack" onSubmit={handleSubmit}>
      <section className="card">
        <h2>Appearance</h2>
        <CoverPicker value={values.coverColor} onChange={(color) => setField('coverColor', color)} />
        <Switch
          label="Open to work"
          description="Shows a badge on your profile and includes you in the “Open to work” filter."
          name="openToWork"
          checked={values.openToWork}
          onChange={handleChange}
        />
      </section>

      <section className="card">
        <h2>Basic details</h2>
        <div className="form-grid">
          <FormField label="Name" required maxLength={60} {...fieldProps('name')} />
          <FormField label="Username" required maxLength={30} {...fieldProps('username')} />
          <FormField label="Occupation" maxLength={100} {...fieldProps('occupation')} />
          <FormField label="Location" maxLength={100} {...fieldProps('location')} />
          <FormField label="Phone" type="tel" maxLength={20} hint="Only visible to you" {...fieldProps('phone')} />
          <FormField label="Date of birth" type="date" hint="Only visible to you" {...fieldProps('dateOfBirth')} />
          <FormField label="Gender" as="select" {...fieldProps('gender')}>
            {GENDER_OPTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </FormField>
        </div>
        <FormField label="Bio" as="textarea" rows={4} maxLength={500} {...fieldProps('bio')} />
      </section>

      <section className="card">
        <h2>Skills</h2>
        <SkillInput skills={values.skills} onChange={(skills) => setField('skills', skills)} />
      </section>

      <ListEditor
        title="Projects"
        itemLabel="Project"
        fields={PROJECT_FIELDS}
        items={values.projects}
        onChange={(items) => setField('projects', items)}
      />
      <ListEditor
        title="Work experience"
        itemLabel="Job"
        fields={EXPERIENCE_FIELDS}
        items={values.experience}
        onChange={(items) => setField('experience', items)}
      />
      <ListEditor
        title="Education"
        itemLabel="School"
        fields={EDUCATION_FIELDS}
        items={values.education}
        onChange={(items) => setField('education', items)}
      />

      <section className="card">
        <h2>Links</h2>
        <div className="form-grid">
          {LINK_FIELDS.map(([name, label]) => (
            <FormField
              key={name}
              label={label}
              name={name}
              type="url"
              placeholder="https://"
              value={values.socialLinks[name] ?? ''}
              onChange={handleLinkChange}
            />
          ))}
        </div>
      </section>

      <div className="actions save-bar">
        <button type="submit" className="btn btn-primary" disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save profile'}
        </button>
        <button type="button" className="btn btn-light" onClick={() => navigate('/profile')}>Cancel</button>
      </div>
    </form>
  )
}

const EditProfile = () => {
  const profile = useFetch('/account')

  return (
    <>
      <PageHeader title="Edit profile" />
      <AvatarEditor />
      <LoadState {...profile}>{(data) => <ProfileForm profile={data} />}</LoadState>
    </>
  )
}

export default EditProfile
