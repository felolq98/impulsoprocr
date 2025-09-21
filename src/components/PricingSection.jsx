export default function PricingSection() {
  return (
    <section className="relative px-6 py-20 sm:py-24 bg-white" aria-labelledby="pricing-title">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center">
          <h2 id="pricing-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
            Planes y precios
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Elige el plan que mejor se adapta a tus objetivos.
          </p>
          <p className="mt-2 text-sm text-neutral-500">
            Sin cláusulas ocultas. Cancelación flexible.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid gap-6 lg:grid-cols-3 mt-12 max-w-7xl mx-auto">
          {/* Plan Esencial */}
          <div className="rounded-2xl bg-white shadow-lg ring-1 ring-neutral-200 p-6 flex flex-col transition hover:-translate-y-1 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-neutral-900">Esencial</h3>
            <div className="mt-4">
              <span className="text-4xl font-extrabold tracking-tight text-neutral-900">$89 USD</span>
            </div>
            
            <ul className="mt-6 space-y-3 flex-1">
              <li className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-green-600">✓</span>
                Revisión de CV (ATS)
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-green-600">✓</span>
                Guía de optimización de LinkedIn
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-green-600">✓</span>
                Checklist de entrevista
              </li>
            </ul>

            <a
              href="#contacto"
              className="mt-6 inline-flex justify-center rounded-xl px-5 py-3 border border-neutral-300 text-neutral-800 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 transition"
              aria-label="Empezar con plan Esencial"
            >
              Empezar con Esencial
            </a>
          </div>

          {/* Plan Pro - Featured */}
          <div className="relative rounded-2xl bg-white shadow-xl ring-1 ring-neutral-200 p-6 flex flex-col border-2 border-red-500 transition hover:-translate-y-1 hover:shadow-xl">
            {/* Badge */}
            <div className="absolute -top-3 right-4 rounded-full px-3 py-1 text-xs font-semibold bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 text-white shadow">
              Más popular
            </div>
            
            <h3 className="text-xl font-semibold text-neutral-900">Pro</h3>
            <div className="mt-4">
              <span className="text-4xl font-extrabold tracking-tight text-neutral-900">$199 USD</span>
            </div>
            
            <ul className="mt-6 space-y-3 flex-1">
              <li className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-green-600">✓</span>
                Sesión 1:1 (60 min)
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-green-600">✓</span>
                Simulación de entrevista + feedback
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-green-600">✓</span>
                Plan de acción a 30 días
              </li>
              <li className="flex items-start gap-2 text-sm text-neutral-700">
                <span className="text-green-600">✓</span>
                Plantillas y recursos de IA
              </li>
            </ul>

            <a
              href="#contacto"
              className="mt-6 inline-flex justify-center rounded-xl px-5 py-3 bg-red-600 text-white font-semibold hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 transition"
              aria-label="Elegir plan Pro"
            >
              Elegir Pro
            </a>
          </div>

          {/* Comparison Panel */}
          <div className="rounded-2xl bg-white shadow-lg ring-1 ring-neutral-200 p-6 flex flex-col transition hover:-translate-y-1 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-neutral-900">¿Qué incluye cada plan?</h3>
            
            <div className="mt-6 space-y-3 flex-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-700">CV</span>
                <div className="flex gap-4">
                  <span className="text-green-600">✓</span>
                  <span className="text-green-600">✓</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-700">LinkedIn</span>
                <div className="flex gap-4">
                  <span className="text-green-600">✓</span>
                  <span className="text-green-600">✓</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-700">Simulación</span>
                <div className="flex gap-4">
                  <span className="text-neutral-400">—</span>
                  <span className="text-green-600">✓</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-700">Plan 30 días</span>
                <div className="flex gap-4">
                  <span className="text-neutral-400">—</span>
                  <span className="text-green-600">✓</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-700">Recursos IA</span>
                <div className="flex gap-4">
                  <span className="text-neutral-400">—</span>
                  <span className="text-green-600">✓</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-700">Seguimiento por email</span>
                <div className="flex gap-4">
                  <span className="text-neutral-400">—</span>
                  <span className="text-green-600">✓</span>
                </div>
              </div>
            </div>

            <a
              href="#faq"
              className="mt-6 inline-flex justify-center rounded-xl px-5 py-3 border border-neutral-300 text-neutral-800 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 transition"
              aria-label="Ver detalles completos de los planes"
            >
              Ver detalles completos
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}