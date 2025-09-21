export default function ServicesSection() {
  const services = [
    {
      icon: "🎯",
      title: "Preparación de entrevistas",
      bullets: ["Simulaciones reales", "Feedback inmediato", "Respuestas STAR"],
      cta: "Agendar",
      ariaLabel: "Agendar preparación de entrevistas"
    },
    {
      icon: "📝",
      title: "Optimización de CV (Hoja de vida)",
      bullets: ["Palabras clave ATS", "Formato profesional", "LinkedIn alineado"],
      cta: "Solicitar revisión",
      ariaLabel: "Solicitar revisión de CV"
    },
    {
      icon: "🧭",
      title: "Plan de carrera",
      bullets: ["Objetivos claros", "Rutas a 3/6/12 meses", "Indicadores de avance"],
      cta: "Empezar",
      ariaLabel: "Empezar plan de carrera"
    },
    {
      icon: "🤖",
      title: "Productividad y automatización con AI",
      bullets: ["Flujos con IA", "Herramientas digitales", "Plantillas"],
      cta: "Descubrir",
      ariaLabel: "Descubrir herramientas de AI"
    }
  ]

  return (
    <section className="relative px-6 py-20 sm:py-24 bg-white" aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center">
          <h2 id="services-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
            Servicios para acelerar tu{' '}
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 bg-clip-text text-transparent">
              crecimiento
            </span>
          </h2>
          <p className="mt-3 text-base text-neutral-600 max-w-2xl mx-auto">
            Soluciones prácticas enfocadas en resultados y productividad con AI.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200 transition duration-700 hover:-translate-y-1 hover:shadow-xl focus-within:ring-red-500"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-50 to-rose-50 opacity-0 group-hover:opacity-100 transition duration-700" />
              
              {/* Content */}
              <div className="relative">
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-neutral-900">{service.title}</h3>
                
                <ul className="mt-3 space-y-1 text-sm text-neutral-600">
                  {service.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="flex items-center">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 flex-shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <button
                  className="mt-5 inline-flex items-center rounded-xl px-4 py-2 border border-neutral-300 text-neutral-800 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 transition duration-200"
                  aria-label={service.ariaLabel}
                >
                  {service.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}