import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    q: '¿Necesito saber programar para tomar el curso?',
    a: 'Absolutamente no. El Método Landing Page está diseñado específicamente para personas sin conocimientos técnicos. Usamos IA para hacer todo el trabajo técnico por ti. Si puedes escribir en un chat, puedes crear landing pages profesionales.',
  },
  {
    q: '¿Qué herramientas de IA necesito y cuánto cuestan?',
    a: 'Las herramientas principales que usamos tienen planes gratuitos suficientes para empezar: ChatGPT (gratuito o Plus por $20/mes), Claude (gratuito o Pro por $20/mes), Bolt.new (plan gratuito disponible) y Gemini (gratuito). Puedes arrancar sin gastar nada en herramientas.',
  },
  {
    q: '¿Cuánto tiempo necesito dedicarle al programa?',
    a: 'El programa tiene 13+ horas de contenido. Puedes avanzar a tu ritmo. La mayoría de alumnos terminan el programa en 1-2 semanas dedicando 1-2 horas diarias. Además, el acceso es de por vida, así que no hay prisa.',
  },
  {
    q: '¿Cuánto tiempo tarda en crear una landing page real?',
    a: 'Con el Método, crear una landing page completa lleva entre 2 y 4 horas para un principiante. Con práctica, puedes reducirlo a menos de 2 horas. Algunos alumnos avanzados crean LPs en menos de 1 hora.',
  },
  {
    q: '¿El acceso al programa vence algún día?',
    a: 'No. Tu acceso es de por vida. Además, cuando actualicemos el contenido del programa (que hacemos regularmente), recibirás las actualizaciones sin costo adicional.',
  },
  {
    q: '¿Puedo monetizar lo que aprendo?',
    a: 'Sí, y eso es precisamente el Bono 5: una masterclass completa sobre cómo ofrecer servicios de creación de landing pages a negocios. Muchos alumnos recuperan su inversión en el primer o segundo cliente.',
  },
  {
    q: '¿Las páginas que creo se ven profesionales?',
    a: 'Completamente. Las herramientas de IA que enseñamos generan diseños de nivel agencia. Ningún cliente sabrá que usaste IA, solo verán el resultado final: una página hermosa y que convierte.',
  },
  {
    q: '¿Qué pasa si tengo preguntas durante el programa?',
    a: 'Tienes acceso a la comunidad VIP de Discord donde puedes hacer preguntas y recibir feedback. Además, hacemos sesiones en vivo semanales donde resolvemos dudas en tiempo real.',
  },
  {
    q: '¿Hay garantía de devolución?',
    a: 'Sí. Ofrecemos garantía completa de 30 días. Si por cualquier razón no estás satisfecho, te devolvemos el 100% de tu dinero con un solo email. Sin preguntas, sin burocracia.',
  },
  {
    q: '¿Es compatible con mi negocio o nicho?',
    a: 'El método funciona para cualquier tipo de negocio: servicios profesionales, e-commerce, cursos online, coaching, agencias, negocios locales, SaaS... Si necesitas una landing page, este programa te sirve.',
  },
]

function FAQItem({ faq, index, isVisible }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`rounded-2xl overflow-hidden transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{
        transitionDelay: `${index * 60}ms`,
        border: open ? '1px solid rgba(0,212,255,0.2)' : '1px solid rgba(255,255,255,0.06)',
        background: open ? 'rgba(0,212,255,0.03)' : 'rgba(255,255,255,0.02)',
        transition: 'all 0.3s ease',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full p-6 flex items-start gap-4 text-left"
      >
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ background: open ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.05)' }}>
          <span className="text-sm font-bold" style={{ color: open ? '#00d4ff' : '#64748b' }}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <span className={`font-semibold text-base ${open ? 'text-white' : 'text-slate-200'}`}>
            {faq.q}
          </span>
        </div>
        <div className="text-slate-500 flex-shrink-0 mt-0.5">
          {open ? <ChevronUp size={18} className="text-neon-blue" /> : <ChevronDown size={18} />}
        </div>
      </button>

      {open && (
        <div className="px-6 pb-6 pl-20">
          <p className="text-slate-400 leading-relaxed">{faq.a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="faq">
      <div className="max-w-3xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag">
            <HelpCircle size={14} />
            Preguntas Frecuentes
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
            ¿Tienes Dudas?
            <span className="gradient-text block">Aquí las Resolvemos</span>
          </h2>
          <p className="text-xl text-slate-400">
            Todo lo que necesitas saber antes de unirte al programa.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} isVisible={isVisible} />
          ))}
        </div>

        <div className={`mt-12 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-slate-500 mb-2 text-sm">¿Tienes otra pregunta?</p>
          <a href="mailto:hola@metodolandingpage.com" className="text-neon-blue hover:text-white transition-colors font-medium">
            Escríbenos directamente →
          </a>
        </div>
      </div>
    </section>
  )
}
