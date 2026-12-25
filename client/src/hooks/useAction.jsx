import { useState } from 'react'
import { toast } from 'react-toastify'

// Runs an async action, shows its error as a toast and tracks whether it is still running.
const useAction = (action) => {
  const [isRunning, setIsRunning] = useState(false)

  const run = async (...args) => {
    setIsRunning(true)
    try {
      await action(...args)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsRunning(false)
    }
  }

  return [run, isRunning]
}

export default useAction
