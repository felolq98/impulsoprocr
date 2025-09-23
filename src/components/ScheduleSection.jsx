export default function ScheduleSection({ openCalendly }) {
  return (
    <section className="relative px-6 py-20 sm:py-24 bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
          {/* Content block (left) */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
              Agenda tu llamada gratis
            </h2>
            
            <p className="mt-3 text-neutral-600">
              Conversemos 15–20 minutos para entender tu situación y cómo la IA y las herramientas digitales pueden acelerar tu carrera.
            </p>

            {/* Benefits */}
            <div className="mt-6 space-y-2 text-sm text-neutral-700">
              <div className="flex items-center">
                <span className="text-green-600 mr-2">✓</span>
                Sin compromiso
              </div>
              <div className="flex items-center">
                <span className="text-green-600 mr-2">✓</span>
                Diagnóstico rápido
              </div>
              <div className="flex items-center">
                <span className="text-green-600 mr-2">✓</span>
                Próximos pasos claros
              </div>
            </div>

            {/* Primary CTA button */}
            <button
              onClick={() => openCalendly("schedule-section")}
              className="mt-6 inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-white bg-red-600 hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 transition duration-200"
              aria-label="Abrir calendario para agendar llamada gratuita"
            >
              Agenda llamada gratis
            </button>

            {/* Note */}
            <p className="mt-4 text-xs text-neutral-500">
              Duración estimada: 15–20 min.
            </p>
          </div>

          {/* Visual placeholder (right) - Desktop only */}
          <div className="mt-10 lg:mt-0 hidden lg:block">
            <div className="rounded-2xl ring-1 ring-neutral-200 overflow-hidden bg-gradient-to-br from-orange-50 to-rose-50 p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">📅</div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  Calendario disponible
                </h3>
                <p className="text-sm text-neutral-600">
                  Haz clic en "Agenda llamada gratis" para ver horarios disponibles
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}