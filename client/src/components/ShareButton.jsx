import React from 'react'
import { Share2 } from 'lucide-react'
import { toast } from 'react-toastify'

const ShareButton = ({ username }) => {
  const copyLink = async () => {
    const link = `${window.location.origin}/u/${encodeURIComponent(username)}`
    try {
      await navigator.clipboard.writeText(link)
      toast.success('Profile link copied')
    } catch {
      // Browsers only allow copying on secure (https) pages
      toast.info(`Copy this link: ${link}`)
    }
  }

  return (
    <button type="button" className="btn btn-light" onClick={copyLink}>
      <Share2 size={18} aria-hidden="true" /> Share
    </button>
  )
}

export default ShareButton
