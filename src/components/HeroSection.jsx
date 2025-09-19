// HeroSection.tsx
export default function HeroSection() {
  return (
    <section
      className="relative isolate overflow-hidden text-[#FEFAF8]"
      aria-labelledby="hero-heading"
    >
      {/* --- CSS inline (animaciones + helpers) --- */}
      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(6%, -4%) scale(1.05); }
          66% { transform: translate(-4%, 5%) scale(0.98); }
        }
        /* Soporte para usuarios con motion-reduce */
        @media (prefers-reduced-motion: reduce) {
          .motion-safe\\:animate-none { animation: none !important; }
        }
      `}</style>

      {/* Fondo: gradiente de marca + viñeta + ruido */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Gradiente */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#AE2C3E_0%,#E6533C_35%,#EF8B37_100%)]" />
        {/* Viñeta para contraste */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_20%,rgba(0,0,0,0.35),transparent_60%)] mix-blend-multiply" />
        {/* Ruido sutil anti-banding */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.28'/></svg>\")",
            backgroundSize: "140px 140px",
          }}
        />
        {/* Glows decorativos en la paleta */}
        <div className="absolute -right-24 top-12 h-[34rem] w-[34rem] rounded-full bg-[#F5C5B4]/30 blur-3xl" />
        <div className="absolute right-6 -top-10 h-72 w-72 rounded-full bg-[#EF8B37]/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 items-center gap-12 text-center md:max-w-none md:grid-cols-2 md:text-left">
          {/* Izquierda: contenido */}
          <div className="md:flex md:flex-col md:justify-center">
            {/* Eyebrow */}
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5C5B4]">
              <span className="inline-block h-1 w-6 rounded-full bg-[#F5C5B4]/70" />
              Impulso Pro CR
            </p>

            {/* Título */}
            <h1 id="hero-heading" className="text-5xl font-extrabold leading-[1.05] sm:text-6xl">
              Stop stalling.
              <br />
              <span className="text-[#F5C5B4]">Start your impulse.</span>
            </h1>

            {/* Párrafo */}
            <p className="mt-6 max-w-xl text-lg text-[color:rgba(254,250,248,0.9)]">
              Transform your business with strategic solutions that drive real results.
              We help ambitious companies break through barriers and accelerate growth.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row md:items-start">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-xl bg-[#FEFAF8] px-6 py-3 font-semibold text-[#AE2C3E] shadow ring-1 ring-black/5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white hover:bg-[#F5C5B4] hover:text-[#AE2C3E]"
              >
                Book a call
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-[#FEFAF8] ring-2 ring-[color:rgba(254,250,248,0.8)] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white hover:bg-white/10"
              >
                See services
              </a>
            </div>

            {/* Microcopy opcional */}
            <p className="mt-5 text-sm text-[color:rgba(254,250,248,0.7)]">
              No fluff. Tailored strategies. Measurable outcomes.
            </p>
          </div>

          {/* Derecha: visual decorativo (a11y: puramente decorativo) */}
          <div className="relative mx-auto mt-8 h-72 w-72 md:mt-0 md:ml-auto">
            {/* Orb “glassy” */}
            <div className="absolute inset-0 rounded-full bg-[linear-gradient(to_br,rgba(254,250,248,0.15),rgba(255,255,255,0.1),transparent)] backdrop-blur-md ring-1 ring-white/20" />
            {/* Blobs con animación inline */}
            <div className="absolute inset-0 rounded-full bg-[#E6533C]/30 mix-blend-screen will-change-transform [animation:blob_16s_ease-in-out_infinite] motion-safe:animate-none" />
            <div className="absolute inset-0 scale-75 rounded-full bg-[#EF8B37]/25 mix-blend-screen will-change-transform [animation:blob_22s_ease-in-out_infinite] motion-safe:animate-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
