import { memo } from 'react'
import AvatarInitials from './AvatarInitials'
import Star from './icons/Star'
import { testimonials } from '../data/testimonials.js'

const renderStars = (rating) => [...Array(5)].map((_, i) =>
  <Star key={i} className={i < rating ? "h-4 w-4 text-amber-500" : "h-4 w-4 text-neutral-200"} />
);

const TestimonialCard = memo(({ testimonial, index }) => (
  <div
    className="group relative rounded-2xl bg-white p-5 shadow-md ring-1 ring-neutral-200 transition hover:-translate-y-0.5 hover:shadow-lg snap-start opacity-0 animate-[fadeUp_0.6s_ease_forwards] [animation-delay:calc(var(--i)*120ms)]"
    style={{ '--i': index }}
    aria-label={`Testimonio de ${testimonial.name}`}
  >
    <div className="absolute -top-3 left-5 h-6 w-6 rounded-md bg-neutral-50 ring-1 ring-neutral-200 grid place-items-center text-neutral-400">
      <svg viewBox="0 0 24 24" className="h-3 w-3">
        <path fill="currentColor" d="M7 11h3v6H5v-4c0-1.1.9-2 2-2zm9 0h3v6h-5v-4c0-1.1.9-2 2-2z"/>
      </svg>
    </div>
    
    <div className="flex items-center gap-3">
      <AvatarInitials name={testimonial.name} />
      <div>
        <p className="font-semibold text-neutral-900">{testimonial.name}</p>
        <p className="text-xs text-neutral-500">{testimonial.role}</p>
      </div>
    </div>
    
    <p className="mt-3 text-sm leading-relaxed text-neutral-700">{testimonial.text}</p>
    
    <div className="mt-3 flex items-center gap-1" aria-label={`Calificación ${testimonial.rating} de 5`}>
      {renderStars(testimonial.rating)}
    </div>
  </div>
));



export default function TestimonialsSection() {
  return (
    <section id="testimonios" className="px-6 py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-6xl">
        <header className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Historias de éxito</h2>
          <p className="mt-3 text-neutral-600">Profesionales que transformaron su carrera con Impulso Pro CR.</p>
        </header>

        {/* Mobile: horizontal scroll with snap */}
        <div className="sm:hidden -mx-4 px-4 overflow-x-auto snap-x snap-mandatory" aria-roledescription="carousel" aria-label="Testimonios">
          <div className="inline-grid grid-flow-col auto-cols-[85%] gap-4">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>

        {/* Desktop: grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}