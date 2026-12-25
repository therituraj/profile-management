export const formatDateTime = (value) =>
  new Date(value).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })

export const formatDate = (value) =>
  new Date(value).toLocaleDateString(undefined, { dateStyle: 'medium' })

// A birthday has no time zone, so read it in UTC to avoid showing the day before.
export const formatBirthday = (value) =>
  new Date(value).toLocaleDateString(undefined, { dateStyle: 'medium', timeZone: 'UTC' })

export const formatYears = ({ startYear, endYear }) => {
  if (!startYear) return endYear ? String(endYear) : ''
  return `${startYear} – ${endYear || 'Present'}`
}
