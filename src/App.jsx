import { useState } from 'react'
import HeroSection from './components/HeroSection.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import PricingSection from './components/PricingSection.jsx'
import FAQAccordion from './components/FAQAccordion.jsx'
import ContactSection from './components/ContactSection.jsx'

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
              <a href="#" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Inicio
              </a>
              <a href="#servicios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Servicios
              </a>
              <a href="#testimonios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Testimonios
              </a>
              <a href="#precios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Precios
              </a>
              <a href="#contacto" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                Contacto
              </a>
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
                <a href="#" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Inicio
                </a>
                <a href="#servicios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Servicios
                </a>
                <a href="#testimonios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Testimonios
                </a>
                <a href="#precios" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Precios
                </a>
                <a href="#contacto" className="text-neutral-700 hover:text-red-600 transition-colors font-medium">
                  Contacto
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="space-y-24">
        <HeroSection />
        <section id="servicios" className="scroll-mt-24">
          <ServicesSection />
        </section>
        <TestimonialsSection />
        <section id="precios" className="scroll-mt-24">
          <PricingSection />
        </section>
        <FAQAccordion />
        <section id="contacto" className="scroll-mt-24">
          <ContactSection />
        </section>
      </main>

      {/* Sticky CTA Bar */}
      <div 
        className="fixed bottom-4 inset-x-0 mx-auto max-w-md sm:max-w-2xl lg:max-w-4xl z-50 px-4"
        role="complementary"
        aria-label="Barra de llamada a la acción"
      >
        <div className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 text-white rounded-2xl shadow-xl px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-center sm:text-left font-medium">
            ¿Listo para impulsar tu carrera?
          </p>
          <a
            href="#contacto"
            className="bg-white text-red-600 hover:bg-neutral-100 rounded-xl px-5 py-2 font-semibold transition-colors duration-200 whitespace-nowrap"
          >
            Agenda tu sesión
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 mt-24">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="text-center">
            <p className="text-sm text-neutral-500">
              © 2024 Impulso Pro CR. Todos los derechos reservados.
            </p>
            <div className="mt-4 flex justify-center space-x-6">
              <a href="#" className="text-sm text-neutral-500 hover:text-red-600 transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="text-sm text-neutral-500 hover:text-red-600 transition-colors">
                Términos de Servicio
              </a>
            </div>
            <div className="mt-4 flex items-center gap-4 justify-center">
              <span className="text-sm text-neutral-500">Síguenos:</span>
              <a
                href={SOCIAL_LINKS.instagram}
                aria-label="Abrir Instagram en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
              >
                <InstagramIcon />
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                aria-label="Abrir TikTok en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="TikTok"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
              >
                <TikTokIcon />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                aria-label="Abrir Facebook en nueva pestaña"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 hover:text-red-600 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-600"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App