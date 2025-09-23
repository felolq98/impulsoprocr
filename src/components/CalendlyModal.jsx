import { useState, useEffect } from 'react'

export default function CalendlyModal({ open, onClose, utm }) {
  const [mountIframe, setMountIframe] = useState(false)
  const [iframeSrc, setIframeSrc] = useState("")

  // Handle opening and lazy loading
  const handleOpen = () => {
    if (open && !mountIframe) {
      const base = "https://calendly.com/impulsoprocr/informacion-impulso-pro"
      const params = new URLSearchParams({
        hide_event_type_details: "1",
        background_color: "f9fafb",
        text_color: "111827",
        primary_color: "dc2626",
      })
      if (utm) params.set("utm_campaign", utm)
      params.set("utm_source", "site")
      params.set("utm_medium", "cta")
      const src = `${base}?${params.toString()}`
      setIframeSrc(src)
      setMountIframe(true)
    }
  }

  useEffect(() => {
    handleOpen()
  }, [open, mountIframe])

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) {
      document.addEventListener('keydown', handleEsc)
      return () => document.removeEventListener('keydown', handleEsc)
    }
  }, [open, onClose])

  // Block body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendlyTitle"
    >
      {/* Mobile: Full screen sheet, Desktop: Centered dialog */}
      <div
        className="fixed inset-0 bg-white p-4 lg:flex lg:items-center lg:justify-center lg:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-w-3xl lg:rounded-2xl lg:bg-white lg:shadow-xl h-full lg:h-auto lg:max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-neutral-200 flex-shrink-0">
            <h2 id="calendlyTitle" className="text-lg font-semibold text-neutral-900">
              Agenda tu llamada gratis
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              aria-label="Cerrar"
              autoFocus
            >
              ✕
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-hidden">
            {mountIframe && (
              <iframe
                title="Calendly - Impulso Pro CR"
                src={iframeSrc}
                className="w-full"
                style={{ height: '720px' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}