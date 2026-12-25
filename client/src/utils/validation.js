export const PASSWORD_RULES = [
  { label: '8 characters', test: (password) => password.length >= 8 },
  { label: 'Uppercase letter', test: (password) => /[A-Z]/.test(password) },
  { label: 'Lowercase letter', test: (password) => /[a-z]/.test(password) },
  { label: 'Number', test: (password) => /[0-9]/.test(password) },
  { label: 'Symbol', test: (password) => /[^a-zA-Z0-9]/.test(password) },
]

// Each check returns an error message, or an empty string when the value is fine.
export const checkPassword = (password) => {
  const missing = PASSWORD_RULES.filter((rule) => !rule.test(password)).map((rule) => rule.label.toLowerCase())
  return missing.length > 0 ? `The password still needs: ${missing.join(', ')}` : ''
}

export const checkUsername = (username) =>
  /^[a-zA-Z0-9_]{3,30}$/.test(username.trim())
    ? ''
    : 'Username must be 3-30 letters, numbers or underscores'

const MAX_AVATAR_BYTES = 2 * 1024 * 1024
export const AVATAR_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export const checkAvatar = (file) => {
  if (!AVATAR_TYPES.includes(file.type)) return 'Choose a JPG, PNG or WebP image'
  if (file.size > MAX_AVATAR_BYTES) return 'The picture must be smaller than 2 MB'
  return ''
}
