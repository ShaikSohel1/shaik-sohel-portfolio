import { useEffect, useState } from 'react'
import { Check, Copy, ExternalLink, Loader2, Mail, Send, X } from 'lucide-react'
import { CONTACT_FORM, PROFILE } from '../data/projects'

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(CONTACT_FORM.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: CONTACT_FORM.accessKey,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Inquiry from ${formData.name}`,
        }),
      })

      const data = await response.json()
      if (response.ok && data.success) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
        setErrorMessage(
          data.message || 'Could not send message right now. Please copy my email below.'
        )
      }
    } catch {
      setStatus('error')
      setErrorMessage('Network error while sending. Please copy my email or use your mail app.')
    }
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-[#EAEAEA] p-3 shadow-[0_24px_64px_rgba(0,0,0,0.16)]">
        <div className="rounded-2xl border border-dashed border-gray-300 bg-[#FAFAFA]/60 p-5 sm:p-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-5">
            <div>
              <h2
                id="contact-modal-title"
                className="text-xl font-semibold tracking-tight text-[#141414]"
              >
                Send a Message
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#71717A]">
                Have a role or project in mind? Drop a note below.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact modal"
              className="w-8 h-8 rounded-xl bg-white border border-[#E5E5E5] flex items-center justify-center text-[#52525B] hover:text-[#141414] hover:bg-gray-50 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Success State */}
          {status === 'success' ? (
            <div className="rounded-2xl bg-white border border-[#EAEAEA] p-6 text-center space-y-3">
              <div className="mx-auto w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#22C55E]">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-[#141414]">Message sent!</h3>
              <p className="text-xs sm:text-sm text-[#71717A]">
                Thanks for reaching out. I&apos;ll get back to you shortly.
              </p>
              <div className="pt-2 flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="rounded-xl bg-white text-[#141414] border border-[#E5E5E5] px-4 py-2 text-xs font-medium hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Send Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl bg-[#141414] text-white px-4 py-2 text-xs font-medium hover:bg-[#222222] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-[#141414] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl bg-white border border-[#E5E5E5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#141414] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-[#141414] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full rounded-xl bg-white border border-[#E5E5E5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#141414] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#141414] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  className="w-full rounded-xl bg-white border border-[#E5E5E5] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#141414] transition-colors resize-none"
                />
              </div>

              {status === 'error' && (
                <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-600">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#141414] text-white px-4 py-3 text-sm font-medium shadow-[0_4px_14px_rgba(0,0,0,0.14)] hover:bg-[#222222] disabled:opacity-60 transition-all cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Message</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Quick Copy Email & Fallback */}
          <div className="mt-5 pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#E5E5E5] px-3 py-1.5 text-xs font-medium text-[#141414] hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#71717A]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1 text-xs text-[#71717A] hover:text-[#141414] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Open in Mail App</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
