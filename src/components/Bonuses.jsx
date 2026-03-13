import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Gift, Zap, ArrowRight } from 'lucide-react'

const bonuses = [
  {
    emoji: '📦',
    title: 'Pack de 50 Prompts Maestros',
    value: '$97',
    color: '#ffd700',
    desc: 'La colección exacta de prompts que uso para crear landing pages que convierten. Copia, pega y lanza.',
    items: ['20 prompts para Bolt.new', '15 prompts de copywriting', '10 prompts de diseño', '5 prompts de estrategia'],
  },
  {
    emoji: '🎨',
    title: 'Biblioteca de Plantillas Premium',
    value: '$197',
    color: '#00d4ff',
    desc: '10 plantillas de landing pages listas para usar en diferentes nichos: cursos, servicios, e-commerce, SaaS.',
    items: ['10 templates completos', 'Código fuente incluido', 'Variables de color personalizables', 'Mobile-first y optimizadas'],
  },
  {
    emoji: '🤝',
    title: 'Comunidad VIP de por Vida',
    value: '$47/mes',
    color: '#a855f7',
    desc: 'Accede a una comunidad privada donde compartimos estrategias, recursos y feedback en tiempo real.',
    items: ['Canal privado de Discord', 'Sesiones semanales en vivo', 'Feedback de tus LPs', 'Networking con alumnos'],
  },
  {
    emoji: '📊',
    title: 'Guía de Métricas y Conversión',
    value: '$47',
    color: '#00ff88',
    desc: 'Aprende a leer los números que importan y usa IA para optimizar tu tasa de conversión continuamente.',
    items: ['KPIs esenciales explicados', 'Dashboard de analytics', 'Cómo hacer A/B testing con IA', 'Plantilla de reportes'],
  },
  {
    emoji: '⚡',
    title: 'Masterclass: Vende Servicios de LP',
    value: '$197',
    color: '#ff0080',
    desc: 'Aprende a monetizar tus nuevas habilidades ofreciendo servicios de landing pages a negocios locales y online.',
    items: ['Cómo fijar tus precios', 'Scripts de ventas probados', 'Contrato de servicio incluido', 'Estrategia de captación de clientes'],
  },
]

export default function Bonuses() {
  const { ref, isVisible } = useScrollAnimation()

  const totalValue = bonuses.reduce((acc, b) => {
    const val = parseInt(b.value.replace(/[^0-9]/g, ''))
    return acc + val
  }, 0)

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="bonos">
      {/* Animated bg */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-5 blur-3xl animate-pulse-slow"
          style={{ background: '#ffd700' }} />
        <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full opacity-5 blur-3xl animate-pulse-slow"
          style={{ background: '#a855f7', animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag" style={{ background: 'rgba(255,215,0,0.1)', borderColor: 'rgba(255,215,0,0.3)', color: '#ffd700' }}>
            <Gift size={14} />
            Bonos Exclusivos
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
            Esto Es Lo Que Recibes
            <span className="gradient-text-gold block">GRATIS Al Inscribirte</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Cuando te unes hoy, además del programa completo, recibes estos bonos
            valorados en <strong className="text-neon-yellow">${totalValue}+ USD</strong> sin costo adicional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {bonuses.map((bonus, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 card-hover transition-all duration-700 relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{
                transitionDelay: `${i * 100}ms`,
                background: `linear-gradient(135deg, rgba(5,5,16,0.9) 0%, ${bonus.color}08 100%)`,
                border: `1px solid ${bonus.color}25`,
              }}
            >
              {/* Value badge */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold"
                style={{ background: `${bonus.color}20`, color: bonus.color, border: `1px solid ${bonus.color}30` }}>
                Valor: {bonus.value}
              </div>

              <div className="text-4xl mb-4">{bonus.emoji}</div>
              <h3 className="text-xl font-display font-bold text-white mb-3 pr-16">{bonus.title}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">{bonus.desc}</p>
              <ul className="space-y-1.5">
                {bonus.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm" style={{ color: `${bonus.color}cc` }}>
                    <span>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Total value callout */}
        <div className={`transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="rounded-3xl p-8 text-center"
            style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.05), rgba(255,140,0,0.05))', border: '1px solid rgba(255,215,0,0.2)' }}>
            <p className="text-slate-400 text-lg mb-2">Valor total de todo lo que recibes</p>
            <div className="text-5xl font-display font-black text-slate-500 line-through">${totalValue}+ USD</div>
            <div className="text-3xl font-display font-black gradient-text-gold mt-2">Lo obtienes TODO por una fracción</div>
            <a href="#precio" className="btn-gold mt-6 inline-flex">
              <Zap size={20} fill="currentColor" />
              Ver el precio especial
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
