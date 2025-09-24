import PropTypes from 'prop-types';
import Star from './icons/Star';

export default function HeroSection({ openCalendly }) {
  return (
    <section className="relative overflow-hidden px-6 py-20 sm:py-28">
      {/* Background Decoration */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {/* Subtle radial gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-red-50 to-amber-50" />
        {/* Faint blob shapes */}
        <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-gradient-to-br from-orange-200/30 to-red-200/30 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-gradient-to-tr from-red-200/30 to-amber-200/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
        {/* Left Content */}
        <div className="animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900">
            Impulsa tu carrera con{' '}
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 bg-clip-text text-transparent">
              herramientas digitales y AI
            </span>
          </h1>
          
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl">
            Preparación de entrevistas, optimización de CV y planes de desarrollo con enfoque en automatización y productividad.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => openCalendly("top-cta-hero")}
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-white font-semibold bg-red-600 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 transition duration-200"
              aria-label="Agendar llamada gratuita"
            >
              Agenda llamada gratis
            </button>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 border border-neutral-300 text-neutral-800 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 transition duration-200"
            >
              Ver servicios
            </a>
          </div>

          {/* Trust Strip */}
          <div className="mt-6 flex items-center text-sm text-neutral-500">
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-amber-500" />
              <Star className="h-4 w-4 text-amber-500" />
              <Star className="h-4 w-4 text-amber-500" />
              <Star className="h-4 w-4 text-amber-500" />
              <Star className="h-4 w-4 text-amber-500" />
            </div>
            <span className="ml-3">
              +100 profesionales guiados • Enfoque práctico • Resultados medibles
            </span>
          </div>
        </div>

        {/* Right Visual */}
        <div className="mt-12 lg:mt-0 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Animated container with logo */}
            <div className="float-slow relative rounded-3xl p-8 bg-white shadow-xl bg-gradient-to-br from-orange-100 to-rose-100">
              <img
                src="/FullLogo.png"
                alt="Logo Impulso Pro CR"
                loading="lazy"
                decoding="async"
                className="h-32 w-auto mx-auto"
              />
              
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-3xl ring-1 ring-orange-200/50" />
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-orange-200/20 via-red-200/20 to-amber-200/20 blur-lg -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

HeroSection.propTypes = {
  openCalendly: PropTypes.func.isRequired
};