import { useState } from 'react'
import HeroSection from './components/HeroSection.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import ScheduleSection from './components/ScheduleSection.jsx'
import FAQAccordion from './components/FAQAccordion.jsx'

import CalendlyModal from './components/CalendlyModal.jsx'

// Social Links Constants
const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/impulso.pro.cr',
  tiktok: 'https://www.tiktok.com/@impulsoprocr',
  facebook: 'https://www.facebook.com/people/Impulso-Pro-Cr/61563429843679/'
}

// Social Icons Components
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="3.5" />
    <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)

const TikTokIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
)

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
    <path d="M13.5 8H15V5h-1.5C11.6 5 11 6.6 11 8.4V10H9v3h2v6h3v-6h2.1l.4-3H14v-1.4c0-.9.3-1.6 1.5-1.6z"/>
  </svg>
)

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCalendlyOpen, setCalendlyOpen] = useState(false)
  const [calendlyUTM, setCalendlyUTM] = useState("")
  
  const openCalendly = (utm = "") => { 
    setCalendlyUTM(utm)
    setCalendlyOpen(true) 
  }
  const closeCalendly = () => setCalendlyOpen(false)

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-neutral-200">
        <nav className="mx-auto max-w-7xl px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src="/FullLogo.png" 
                alt="Impulso Pro CR" 
                className="h-8 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Inicio
              </a>
              <a href="#servicios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Servicios
              </a>
              <a href="#testimonios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Testimonios
              </a>
              <button
                type="button"
                onClick={() => openCalendly("top-cta-nav")}
                className="text-neutral-700 hover:text-red-600 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 rounded"
              >
                Agenda gratis
              </button>
            </div>

            {/* Social Links */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                aria-label="Abrir Instagram en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <InstagramIcon />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                aria-label="Abrir TikTok en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="TikTok"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <TikTokIcon />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                aria-label="Abrir Facebook en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
              >
                <FacebookIcon />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-neutral-700 hover:text-red-600 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2"
              aria-label="Abrir menú de navegación"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-neutral-200">
              <div className="flex flex-col space-y-3 pt-4">
                <a href="#inicio" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Inicio
                </a>
                <a href="#servicios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Servicios
                </a>
                <a href="#testimonios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Testimonios
                </a>
                <button
                  type="button"
                  onClick={() => openCalendly("mobile-nav")}
                  className="text-neutral-700 hover:text-red-600 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 rounded text-left"
                >
                  Agenda gratis
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="space-y-24">
        <section id="inicio">
          <HeroSection openCalendly={openCalendly} />
        </section>
        <section id="servicios" className="scroll-mt-24">
          <ServicesSection openCalendly={openCalendly} />
        </section>
        <TestimonialsSection />
        <section id="agenda" className="scroll-mt-24">
          <ScheduleSection openCalendly={openCalendly} />
        </section>
        <FAQAccordion />

      </main>

      {/* Sticky CTA Bar - Mobile only, hidden when modal is open */}
      <div 
        className={`fixed bottom-4 inset-x-0 sm:hidden z-50 px-4 ${isCalendlyOpen ? 'hidden' : ''}`}
        role="complementary"
        aria-label="Barra de llamada a la acción"
      >
        <div className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 text-white rounded-2xl shadow-xl px-6 py-4 flex items-center justify-between gap-3">
          <p className="font-medium">
            ¿Listo para impulsar tu carrera?
          </p>
          <button
            onClick={() => openCalendly("sticky-cta-mobile")}
            className="bg-white text-red-600 hover:bg-neutral-100 rounded-xl px-5 py-2 font-semibold transition-colors duration-200 whitespace-nowrap"
            aria-label="Agendar sesión gratuita"
          >
Agenda llamada gratis
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col items-center gap-4">
            {/* Tagline breve */}
            <p className="text-sm text-neutral-600 text-center">
              Impulso Pro CR — IA y herramientas digitales para acelerar tu carrera.
            </p>

            {/* Social */}
            <div className="flex items-center gap-4">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"
                 className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok"
                 className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                <TikTokIcon />
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"
                 className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                <FacebookIcon />
              </a>
            </div>

            {/* Quick links */}
            <nav className="flex flex-wrap items-center justify-center gap-5 text-sm text-neutral-600">
              <a href="#inicio" className="hover:text-neutral-900">Inicio</a>
              <a href="#servicios" className="hover:text-neutral-900">Servicios</a>
              <a href="#testimonios" className="hover:text-neutral-900">Testimonios</a>
              <button type="button" onClick={openCalendly} className="hover:text-neutral-900 underline underline-offset-4">
                Agenda gratis
              </button>
            </nav>

            {/* Copyright dinámico */}
            <p className="text-xs text-neutral-500">
              © {new Date().getFullYear()} Impulso Pro CR. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Calendly Modal */}
      <CalendlyModal open={isCalendlyOpen} onClose={closeCalendly} utm={calendlyUTM} />
    </div>
  )
}

export default App