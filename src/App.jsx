import HeroSection from './components/HeroSection.jsx'

function App() {
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-brand-red text-xl">
              Impulso Pro CR
            </div>
            <div className="hidden sm:flex space-x-8">
              <a href="#servicios" className="text-gray-700 hover:text-brand-red transition-colors">
                Servicios
              </a>
              <a href="#testimonios" className="text-gray-700 hover:text-brand-red transition-colors">
                Testimonios
              </a>
              <a href="#contacto" className="text-gray-700 hover:text-brand-red transition-colors">
                Contacto
              </a>
            </div>
          </div>
        </nav>
      </header>
      
      <main>
        <HeroSection />
      </main>
    </>
  )
}

export default App