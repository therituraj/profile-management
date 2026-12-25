export class RequestError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

const readJson = async (response) => {
  try {
    return await response.json()
  } catch {
    return {} // Empty or non-JSON response
  }
}

// Sends a request to the API. `body` may be a plain object or FormData.
export const request = async (method, path, { body, token } = {}) => {
  const isFormData = body instanceof FormData
  const headers = {}
  if (token) headers.Authorization = `Bearer ${token}`
  if (body && !isFormData) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers,
      body: isFormData ? body : JSON.stringify(body),
    })
  } catch {
    throw new RequestError(0, 'Could not reach the server. Check your connection')
  }

  const data = await readJson(response)
  if (!response.ok) {
    throw new RequestError(response.status, data.error || 'Something went wrong. Please try again')
  }
  return data
}
