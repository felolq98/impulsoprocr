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
        </div>
      </div>
    </section>
  )
}