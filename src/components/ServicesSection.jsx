import { useState } from 'react'

export default function ServicesSection({ openCalendly }) {
  const [filter, setFilter] = useState("all")

  const services = [
    {
      slug: "service-preparacion-entrevistas",
      icon: "🎯",
      title: "Preparación de entrevistas",
      description: "Simulaciones reales, feedback inmediato y respuestas STAR.",
      estimado: "45–60 min",
      resultado: "Llega con respuestas claras y estructura.",
      tags: ["empleo"]
    },
    {
      slug: "service-cv",
      icon: "📝",
      title: "Optimización de CV (Hoja de vida)",
      description: "Revisión ATS, keywords y formato profesional.",
      estimado: "48–72 h",
      resultado: "CV listo para pasar filtros.",
      tags: ["empleo"]
    },
    {
      slug: "service-linkedin",
      icon: "🔗",
      title: "Mejora de LinkedIn",
      description: "Titular, about, logros, SEO de perfil.",
      estimado: "48–72 h",
      resultado: "Perfil visible y coherente con tu objetivo.",
      tags: ["empleo"]
    },
    {
      slug: "service-portafolio",
      icon: "💼",
      title: "Portafolio / GitHub Review",
      description: "Estructura, casos, storytelling, README y demos.",
      estimado: "1 semana",
      resultado: "Portafolio claro y convincente.",
      tags: ["desarrollo"]
    },
    {
      slug: "service-mock-tecnico",
      icon: "🧪",
      title: "Mock técnico",
      description: "Algoritmos, system design o preguntas del rol.",
      estimado: "60–90 min",
      resultado: "Práctica dirigida y feedback.",
      tags: ["empleo"]
    },
    {
      slug: "service-plan-carrera",
      icon: "🧭",
      title: "Plan de carrera 3/6/12 meses",
      description: "Objetivos, métricas, hitos y recursos.",
      estimado: "Sesión + seguimiento",
      resultado: "Hoja de ruta accionable.",
      tags: ["desarrollo"]
    },
    {
      slug: "service-productividad-ia",
      icon: "🤖",
      title: "Productividad y automatización con IA",
      description: "Plantillas, prompts y flujos con IA.",
      estimado: "Sesión + entregables",
      resultado: "Tiempo ahorrado y procesos claros.",
      tags: ["productividad"]
    },
    {
      slug: "service-marca-personal",
      icon: "📣",
      title: "Marca personal & contenido",
      description: "Temas, calendario, guías y formatos.",
      estimado: "1–2 semanas",
      resultado: "Presencia profesional y consistente.",
      tags: ["desarrollo"]
    }
  ]

  const filters = [
    { id: "all", label: "Todo" },
    { id: "empleo", label: "Búsqueda de empleo" },
    { id: "desarrollo", label: "Desarrollo profesional" },
    { id: "productividad", label: "Productividad & IA" }
  ]

  const filteredServices = filter === "all" 
    ? services 
    : services.filter(service => service.tags.includes(filter))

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

        {/* Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {filters.map((filterOption) => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`inline-flex items-center rounded-full border px-3 py-1 text-sm cursor-pointer transition ${
                filter === filterOption.id
                  ? "bg-neutral-900 text-white border-neutral-900"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
              aria-pressed={filter === filterOption.id}
            >
              {filterOption.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service) => (
            <div
              key={service.slug}
              className="group rounded-2xl bg-white p-6 shadow-lg ring-1 ring-neutral-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Title row with emoji and service name */}
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">{service.icon}</span>
                <h3 className="text-lg font-semibold text-neutral-900 leading-tight">{service.title}</h3>
              </div>
              
              {/* Description */}
              <p className="text-sm text-neutral-600 mb-3 line-clamp-2">{service.description}</p>
              
              {/* Mini meta row */}
              <div className="text-xs text-neutral-600 mb-4">
                ⏱ {service.estimado} · 🎯 {service.resultado}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => openCalendly(service.slug)}
                className="inline-flex items-center rounded-xl px-4 py-2 border border-neutral-300 text-neutral-800 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 transition duration-200"
                aria-label={`Abrir agenda para ${service.title}`}
              >
                Quiero esto
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}