import { useState } from 'react'
import AvatarInitials from './AvatarInitials'

const QuoteIcon = () => (
  <svg className="h-8 w-8 text-red-500/20" fill="currentColor" viewBox="0 0 32 32">
    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z"/>
  </svg>
)

export default function TestimonialsModern() {
  const [activeIndex, setActiveIndex] = useState(0)
  
  const testimonials = [
    {
      id: 1,
      name: "María González",
      position: "Desarrolladora Frontend",
      company: "TechStartup",
      text: "Gracias a Impulso Pro CR conseguí mi trabajo soñado en una startup tech. La preparación de entrevistas fue clave para destacar entre 200+ candidatos.",
      achievement: "↗️ +40% salario"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      position: "Product Manager",
      company: "Fintech",
      text: "El enfoque en herramientas de AI me ayudó a destacar en el proceso de selección. Ahora lidero un equipo de 8 personas.",
      achievement: "🚀 Ascenso en 4 meses"
    },
    {
      id: 3,
      name: "Ana Jiménez",
      position: "Data Analyst",
      company: "E-commerce",
      text: "Mi CV optimizado y las técnicas aprendidas me abrieron puertas que no imaginaba. Pasé de 0 a 5 entrevistas en 2 semanas.",
      achievement: "📈 5x más entrevistas"
    },
    {
      id: 4,
      name: "Diego Morales",
      position: "UX Designer",
      company: "Agencia Digital",
      text: "La mentoría personalizada me dio la confianza que necesitaba para negociar un mejor salario y condiciones remotas.",
      achievement: "💰 Negociación exitosa"
    }
  ]

  return (
    <section id="testimonios" className="relative px-6 py-20 sm:py-24 bg-gradient-to-br from-neutral-50 via-orange-50/30 to-red-50/30">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span>⭐</span>
            Casos de éxito reales
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Profesionales que{' '}
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 bg-clip-text text-transparent">
              transformaron su carrera
            </span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Resultados medibles en búsqueda de empleo, negociación salarial y crecimiento profesional.
          </p>
        </div>

        {/* Desktop: Featured testimonial + Grid */}
        <div className="hidden lg:block">
          {/* Featured testimonial */}
          <div className="mb-12 relative">
            <div className="bg-white rounded-3xl p-8 shadow-xl ring-1 ring-neutral-200 relative overflow-hidden">
              <QuoteIcon />
              <blockquote className="text-xl text-neutral-700 leading-relaxed mb-6 relative z-10">
                "{testimonials[activeIndex].text}"
              </blockquote>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <AvatarInitials name={testimonials[activeIndex].name} />
                  <div>
                    <h4 className="font-semibold text-neutral-900">{testimonials[activeIndex].name}</h4>
                    <p className="text-sm text-neutral-600">{testimonials[activeIndex].position} • {testimonials[activeIndex].company}</p>
                  </div>
                </div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  {testimonials[activeIndex].achievement}
                </div>
              </div>
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-full blur-2xl" />
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mb-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === activeIndex 
                    ? 'bg-red-500 w-8' 
                    : 'bg-neutral-300 hover:bg-neutral-400'
                }`}
                aria-label={`Ver testimonio ${index + 1}`}
              />
            ))}
          </div>

          {/* Grid of other testimonials */}
          <div className="grid grid-cols-3 gap-6">
            {testimonials.filter((_, index) => index !== activeIndex).map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl p-6 shadow-md ring-1 ring-neutral-200 hover:shadow-lg transition-all cursor-pointer group"
                onClick={() => setActiveIndex(testimonials.findIndex(t => t.id === testimonial.id))}
              >
                <div className="flex items-center gap-3 mb-4">
                  <AvatarInitials name={testimonial.name} />
                  <div>
                    <h4 className="font-semibold text-neutral-900 text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-neutral-600">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-sm text-neutral-700 line-clamp-3 group-hover:text-neutral-900 transition-colors">
                  "{testimonial.text}"
                </p>
                <div className="mt-3 text-xs text-green-600 font-medium">
                  {testimonial.achievement}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: Carousel */}
        <div className="lg:hidden">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-4 scrollbar-hide">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl p-6 shadow-lg ring-1 ring-neutral-200 min-w-[300px] snap-center flex-shrink-0 relative overflow-hidden"
              >
                <QuoteIcon />
                <blockquote className="text-sm text-neutral-700 mb-4 relative z-10">
                  "{testimonial.text}"
                </blockquote>
                <div className="flex items-center gap-3 mb-3">
                  <AvatarInitials name={testimonial.name} />
                  <div>
                    <h4 className="font-semibold text-neutral-900 text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-neutral-600">{testimonial.position}</p>
                  </div>
                </div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium inline-block">
                  {testimonial.achievement}
                </div>
                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-full blur-xl" />
              </div>
            ))}
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-6 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              +100 profesionales guiados
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              Resultados en 30-90 días
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              Seguimiento personalizado
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}