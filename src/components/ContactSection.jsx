import { useState } from 'react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    
    if (!formData.name.trim()) newErrors.name = true
    if (!formData.email.trim()) newErrors.email = true
    if (!formData.message.trim()) newErrors.message = true
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <section className="relative px-6 py-20 sm:py-24 bg-neutral-50">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm text-neutral-500 mb-4">
            ¿Prefieres escribirnos?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            Agenda tu sesión
          </h2>
          <p className="text-lg text-neutral-600">
            Déjanos tus datos y nos pondremos en contacto para confirmar tu sesión personalizada.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-neutral-700">
              Nombre completo
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              aria-invalid={errors.name ? 'true' : 'false'}
              className="mt-1 block w-full rounded-lg border-neutral-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-neutral-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              aria-invalid={errors.email ? 'true' : 'false'}
              className="mt-1 block w-full rounded-lg border-neutral-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-neutral-700">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Cuéntanos tu objetivo profesional"
              required
              aria-invalid={errors.message ? 'true' : 'false'}
              className="mt-1 block w-full rounded-lg border-neutral-300 shadow-sm focus:border-red-500 focus:ring-red-500 sm:text-sm"
            />
          </div>

          <button
            type="submit"
            aria-label="Enviar formulario de contacto"
            className="mt-6 w-full rounded-xl bg-red-600 px-5 py-3 text-white font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-600 transition-colors duration-200"
          >
            Enviar
          </button>
        </form>

        {/* Trust Block */}
        <div className="rounded-2xl bg-white shadow p-6 mt-10 text-sm text-neutral-700">
          <div className="space-y-2">
            <p>✔ Más de 100 profesionales guiados</p>
            <p>✔ Sesiones prácticas y personalizadas</p>
            <p>✔ Garantía de satisfacción</p>
          </div>
          <p className="mt-3 text-xs text-neutral-500">
            Tus datos estarán protegidos. Consulta nuestra <a href="#" className="underline hover:text-neutral-700">Política de Privacidad</a>.
          </p>
          
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-neutral-700">Síguenos</h3>
            <div className="mt-3 flex items-center gap-3">
              <a
                href="https://www.instagram.com/impulso.pro.cr"
                aria-label="Abrir Instagram en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="3.5" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@impulsoprocr"
                aria-label="Abrir TikTok en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="TikTok"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/people/Impulso-Pro-Cr/61563429843679/"
                aria-label="Abrir Facebook en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                  <path d="M13.5 8H15V5h-1.5C11.6 5 11 6.6 11 8.4V10H9v3h2v6h3v-6h2.1l.4-3H14v-1.4c0-.9.3-1.6 1.5-1.6z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}