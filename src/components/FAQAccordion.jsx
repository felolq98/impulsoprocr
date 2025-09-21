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
      answer: "Completa el formulario en Contacto y elige tu horario."
    },
    {
      question: "¿Qué necesito para la simulación?",
      answer: "Tu CV y la descripción del puesto."
    },
    {
      question: "¿Ofrecen garantía?",
      answer: "Si no recibes valor en la primera sesión, te reembolsamos."
    },
    {
      question: "¿Puedo cambiar de plan?",
      answer: "Sí, puedes actualizar cuando quieras."
    },
    {
      question: "¿Trabajan con perfiles junior y senior?",
      answer: "Sí, adaptamos el enfoque a tu nivel."
    }
  ]

  return (
    <section id="faq" className="px-6 py-16 bg-neutral-50">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 text-center mb-12">
          Preguntas frecuentes
        </h2>
        
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div key={index} className="rounded-xl bg-white shadow-sm ring-1 ring-neutral-200">
              <button
                onClick={() => toggleItem(index)}
                className="w-full text-left px-5 py-4 font-semibold flex items-center justify-between hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 rounded-xl transition"
                aria-expanded={openItems[index] || false}
                aria-controls={`faq-content-${index}`}
              >
                <span className="text-neutral-900">{item.question}</span>
                <span className="text-neutral-500 transition-transform duration-200" style={{
                  transform: openItems[index] ? 'rotate(180deg)' : 'rotate(0deg)'
                }}>
                  ▼
                </span>
              </button>
              
              {openItems[index] && (
                <div 
                  id={`faq-content-${index}`}
                  className="px-5 pb-4 text-sm text-neutral-700 transition-all duration-200"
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