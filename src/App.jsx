import { useState } from 'react'
import HeroSection from './components/HeroSection.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import TestimonialsSection from './components/TestimonialsSection.jsx'
import PricingSection from './components/PricingSection.jsx'
import FAQAccordion from './components/FAQAccordion.jsx'
import ContactSection from './components/ContactSection.jsx'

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
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App