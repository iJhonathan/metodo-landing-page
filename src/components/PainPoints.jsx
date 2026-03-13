import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { XCircle, Clock, DollarSign, Code, TrendingDown, Frown } from 'lucide-react'

const pains = [
  {
    icon: DollarSign,
    title: 'Pagas miles a diseñadores...',
    desc: 'y el resultado no convierte. Tu inversión se evapora sin retorno visible.',
    color: '#ff0080',
  },
  {
    icon: Clock,
    title: 'Tardas semanas en lanzar',
    desc: 'Mientras tú esperas, tu competencia ya está captando clientes. El mercado no espera.',
    color: '#a855f7',
  },
  {
    icon: Code,
    title: '"No sé programar"',
    desc: 'Sientes que crear una página web profesional está reservado para expertos técnicos.',
    color: '#00d4ff',
  },
  {
    icon: TrendingDown,
    title: 'Tus páginas no convierten',
    desc: 'Tienes visitas pero nadie compra. Tu landing page es un agujero negro de tráfico.',
    color: '#ff8c00',
  },
  {
    icon: Frown,
    title: 'Te frustras con herramientas',
    desc: 'WordPress, Wix, Webflow... cada vez más complejidad y menos resultados reales.',
    color: '#00ff88',
  },
  {
    icon: XCircle,
    title: 'Dependes de terceros',
    desc: 'Necesitas pedirle a alguien que haga cambios mínimos. Pierdes tiempo y autonomía.',
    color: '#ffd700',
  },
]

export default function PainPoints() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="problemas">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #ff0080 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag" style={{ background: 'rgba(255,0,128,0.1)', borderColor: 'rgba(255,0,128,0.3)', color: '#ff0080' }}>
            <XCircle size={14} />
            ¿Te identificas?
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
            La Cruda Realidad Que Nadie
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #ff0080, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Quiere Admitir
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Si estás aquí, probablemente ya viviste alguno de estos escenarios.
            Y todos tienen el mismo origen: <strong className="text-white">el método equivocado.</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pains.map((pain, i) => {
            const Icon = pain.icon
            return (
              <div
                key={i}
                className={`glass rounded-2xl p-6 card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${pain.color}15`, border: `1px solid ${pain.color}30` }}>
                    <Icon size={22} style={{ color: pain.color }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{pain.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{pain.desc}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Transition */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl"
            style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.2)' }}>
            <span className="text-3xl">💡</span>
            <p className="text-lg text-white">
              <strong className="text-neon-blue">¿Y si te dijera</strong> que hay una forma de crear landing pages{' '}
              <strong className="text-neon-purple">profesionales, en horas,</strong> sin saber código,{' '}
              usando IA?
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
