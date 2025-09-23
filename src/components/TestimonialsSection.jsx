import AvatarInitials from './AvatarInitials'

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "María González",
      position: "Desarrolladora Frontend",
      text: "Gracias a Impulso Pro CR conseguí mi trabajo soñado en una startup tech. La preparación de entrevistas fue clave.",
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      position: "Product Manager",
      text: "El enfoque en herramientas de AI me ayudó a destacar en el proceso de selección. Totalmente recomendado.",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Ana Jiménez",
      position: "Data Analyst",
      text: "Mi CV optimizado y las técnicas aprendidas me abrieron puertas que no imaginaba. Excelente inversión.",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "Diego Morales",
      position: "UX Designer",
      text: "La mentoría personalizada me dio la confianza que necesitaba para negociar un mejor salario.",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
    }
  ]

  return (
    <section id="testimonios" className="relative px-6 py-20 sm:py-24 bg-neutral-50">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 mb-4">
            Historias de éxito
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Profesionales que transformaron su carrera con Impulso Pro CR.
          </p>
        </div>

        {/* Mobile Carousel */}
        <div className="sm:hidden">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 scrollbar-hide">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-neutral-200 transition hover:-translate-y-0.5 hover:shadow-lg min-w-[280px] snap-center flex-shrink-0 opacity-0 translate-y-2 animate-[fadeUp_0.6s_ease_forwards]"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3">
                  {testimonial.photo ? (
                    <img 
                      src={testimonial.photo} 
                      alt={`Foto de ${testimonial.name}`} 
                      loading="lazy" 
                      className="h-10 w-10 rounded-full object-cover" 
                    />
                  ) : (
                    <AvatarInitials name={testimonial.name} />
                  )}
                  <div>
                    <h3 className="font-semibold text-neutral-900">{testimonial.name}</h3>
                    <p className="text-xs text-neutral-500">{testimonial.position}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-neutral-700">{testimonial.text}</p>
                <div className="mt-3 text-amber-500">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-neutral-200 transition hover:-translate-y-0.5 hover:shadow-lg opacity-0 translate-y-2 animate-[fadeUp_0.6s_ease_forwards]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3">
                {testimonial.photo ? (
                  <img 
                    src={testimonial.photo} 
                    alt={`Foto de ${testimonial.name}`} 
                    loading="lazy" 
                    className="h-10 w-10 rounded-full object-cover" 
                  />
                ) : (
                  <AvatarInitials name={testimonial.name} />
                )}
                <div>
                  <h3 className="font-semibold text-neutral-900">{testimonial.name}</h3>
                  <p className="text-xs text-neutral-500">{testimonial.position}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-neutral-700">{testimonial.text}</p>
              <div className="mt-3 text-amber-500">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}