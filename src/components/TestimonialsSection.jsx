export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "María González",
      position: "Desarrolladora Frontend",
      text: "Gracias a Impulso Pro CR conseguí mi trabajo soñado en una startup tech. La preparación de entrevistas fue clave.",
      image: "https://via.placeholder.com/80"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      position: "Product Manager",
      text: "El enfoque en herramientas de AI me ayudó a destacar en el proceso de selección. Totalmente recomendado.",
      image: "https://via.placeholder.com/80"
    },
    {
      id: 3,
      name: "Ana Jiménez",
      position: "Data Analyst",
      text: "Mi CV optimizado y las técnicas aprendidas me abrieron puertas que no imaginaba. Excelente inversión.",
      image: "https://via.placeholder.com/80"
    },
    {
      id: 4,
      name: "Diego Morales",
      position: "UX Designer",
      text: "La mentoría personalizada me dio la confianza que necesitaba para negociar un mejor salario.",
      image: "https://via.placeholder.com/80"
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
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="rounded-2xl bg-white shadow-md p-6 min-w-[280px] snap-center flex-shrink-0"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-neutral-900">{testimonial.name}</h3>
                    <p className="text-sm text-neutral-600">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-neutral-700 mb-4">{testimonial.text}</p>
                <div className="flex text-amber-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="rounded-2xl bg-white shadow-md p-6"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-neutral-900">{testimonial.name}</h3>
                  <p className="text-sm text-neutral-600">{testimonial.position}</p>
                </div>
              </div>
              <p className="text-neutral-700 mb-4">{testimonial.text}</p>
              <div className="flex text-amber-400">
                ⭐⭐⭐⭐⭐
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}