import PropTypes from 'prop-types'
import { useState, useEffect } from 'react'

const TypewriterText = ({ texts, speed = 100 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = texts[currentTextIndex]
      
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1))
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1))
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentTextIndex((prev) => (prev + 1) % texts.length)
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentTextIndex, texts, speed])

  return (
    <span className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 bg-clip-text text-transparent">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

const FloatingCard = ({ children, delay = 0, className = "" }) => (
  <div 
    className={`animate-float ${className}`}
    style={{ 
      animationDelay: `${delay}s`,
      animationDuration: '6s'
    }}
  >
    {children}
  </div>
)

export default function HeroSectionModern({ openCalendly }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const typewriterTexts = [
    "herramientas digitales y AI",
    "preparación de entrevistas",
    "optimización de CV",
    "automatización inteligente"
  ]

  return (
    <section className="relative overflow-hidden px-6 py-20 sm:py-28 min-h-[90vh] flex items-center">
      {/* Enhanced Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-red-50 to-amber-50" />
        <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-gradient-to-br from-orange-200/40 to-red-200/40 blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-gradient-to-tr from-red-200/40 to-amber-200/40 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-gradient-to-r from-orange-100/30 to-red-100/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Left Content */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur border border-orange-200 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            +100 profesionales transformados
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-neutral-900 leading-tight">
            Impulsa tu carrera con{' '}
            <br className="hidden sm:block" />
            <TypewriterText texts={typewriterTexts} speed={80} />
          </h1>
          
          <p className="mt-6 text-lg text-neutral-600 max-w-2xl leading-relaxed">
            Preparación de entrevistas, optimización de CV y planes de desarrollo con enfoque en 
            <span className="font-semibold text-neutral-800"> automatización y productividad</span>.
          </p>

          {/* Enhanced CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => openCalendly("hero-primary-cta")}
              className="group relative inline-flex items-center justify-center rounded-xl px-8 py-4 text-white font-semibold bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              aria-label="Agendar llamada gratuita"
            >
              <span className="relative z-10">Agenda llamada gratis</span>
              <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-600 to-red-700 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
            </button>
            
            <a
              href="#servicios"
              className="group inline-flex items-center justify-center rounded-xl px-8 py-4 border-2 border-neutral-300 text-neutral-800 hover:bg-neutral-100 hover:border-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2 transition-all duration-200 font-medium"
            >
              Ver servicios
              <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>

          {/* Enhanced Trust Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-neutral-600">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="font-medium">5.0 • 50+ reseñas</span>
            </div>
            <div className="h-4 w-px bg-neutral-300" />
            <span>Enfoque práctico</span>
            <div className="h-4 w-px bg-neutral-300" />
            <span>Resultados medibles</span>
          </div>
        </div>

        {/* Right Visual - Enhanced */}
        <div className="mt-12 lg:mt-0 flex justify-center lg:justify-end relative">
          {/* Main floating card */}
          <FloatingCard className="relative z-10">
            <div className="relative rounded-3xl p-8 bg-white/90 backdrop-blur shadow-2xl ring-1 ring-neutral-200/50 bg-gradient-to-br from-white to-orange-50/50">
              <img
                src="/FullLogo.png"
                alt="Logo Impulso Pro CR"
                loading="lazy"
                decoding="async"
                className="h-32 w-auto mx-auto"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-orange-200/10 via-red-200/10 to-amber-200/10" />
            </div>
          </FloatingCard>

          {/* Floating stats cards */}
          <FloatingCard delay={1} className="absolute -top-4 -left-8 z-20">
            <div className="bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg ring-1 ring-neutral-200/50">
              <div className="text-2xl font-bold text-green-600">+40%</div>
              <div className="text-xs text-neutral-600">Aumento salarial promedio</div>
            </div>
          </FloatingCard>

          <FloatingCard delay={2} className="absolute -bottom-4 -right-8 z-20">
            <div className="bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg ring-1 ring-neutral-200/50">
              <div className="text-2xl font-bold text-blue-600">30d</div>
              <div className="text-xs text-neutral-600">Tiempo promedio de colocación</div>
            </div>
          </FloatingCard>

          <FloatingCard delay={0.5} className="absolute top-1/2 -right-12 z-20">
            <div className="bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg ring-1 ring-neutral-200/50">
              <div className="text-2xl font-bold text-purple-600">5x</div>
              <div className="text-xs text-neutral-600">Más entrevistas</div>
            </div>
          </FloatingCard>

          {/* Background decorative elements */}
          <div className="absolute -inset-8 rounded-3xl bg-gradient-to-r from-orange-200/20 via-red-200/20 to-amber-200/20 blur-2xl -z-10 animate-pulse" />
        </div>
      </div>
    </section>
  )
}

HeroSectionModern.propTypes = {
  openCalendly: PropTypes.func.isRequired
}