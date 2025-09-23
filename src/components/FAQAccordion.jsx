import { useState } from 'react'

export default function FAQAccordion() {
  const [openItems, setOpenItems] = useState({})

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const faqItems = [
    {
      question: "¿Cómo agendo una sesión?",
      answer: "Haz clic en Agenda gratis y reserva tu horario en Calendly."
    },
    {
      question: "¿Qué veremos en la llamada gratuita?",
      answer: "Diagnóstico rápido, próximos pasos y cómo la IA puede ayudarte a acelerar tu carrera."
    },
    {
      question: "¿Qué necesito para la simulación de entrevista?",
      answer: "Tu CV y la descripción del puesto (si la tienes)."
    },
    {
      question: "¿Trabajan con perfiles junior y senior?",
      answer: "Sí, adaptamos el enfoque a tu nivel."
    },
    {
      question: "¿Qué pasa después de la llamada?",
      answer: "Te compartiremos un plan claro de acción y opciones de servicios según tus objetivos."
    }
  ]

  return (
    <section id="faq" className="px-6 py-16 bg-neutral-50">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 text-center mb-12">
          Preguntas frecuentes
        </h2>
        
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-neutral-200 divide-y divide-neutral-100">
          {faqItems.map((item, index) => (
            <div key={index} className="p-1">
              <button
                onClick={() => toggleItem(index)}
                className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 font-semibold text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2 rounded-xl -m-1 transition hover:bg-neutral-50 ${openItems[index] ? 'bg-neutral-50' : ''}`}
                aria-expanded={openItems[index] || false}
                aria-controls={`faq-content-${index}`}
              >
                <span>{item.question}</span>
                <span className="text-neutral-400 group-hover:text-neutral-600 transition-transform" data-open={openItems[index] || false} style={{
                  transform: openItems[index] ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>
                  ▼
                </span>
              </button>
              
              {openItems[index] && (
                <div 
                  id={`faq-content-${index}`}
                  role="region"
                  className="px-5 pb-4 text-sm leading-relaxed text-neutral-700"
                >
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}