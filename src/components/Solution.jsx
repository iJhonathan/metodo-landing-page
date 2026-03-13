import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Zap, CheckCircle, ArrowRight } from 'lucide-react'

const tools = [
  { name: 'Bolt', emoji: '⚡', desc: 'Prototipa interfaces completas en segundos', color: '#ffd700' },
  { name: 'Claude', emoji: '🧠', desc: 'Genera código limpio y copy persuasivo', color: '#a855f7' },
  { name: 'Claude Code', emoji: '💻', desc: 'Refina y personaliza al máximo nivel', color: '#00d4ff' },
  { name: 'ChatGPT', emoji: '🤖', desc: 'Optimiza estructuras y estrategias de ventas', color: '#00ff88' },
  { name: 'Gemini', emoji: '✨', desc: 'Genera assets visuales y análisis de competencia', color: '#ff8c00' },
]

const benefits = [
  'Crea una landing page en menos de 3 horas',
  'Sin saber una sola línea de código',
  'Resultados profesionales desde el primer intento',
  'Actualiza y modifica en minutos, no días',
  'Reduce tu inversión en diseño un 90%',
  'Multiplica tus tasas de conversión',
]

export default function Solution() {
  const { ref, isVisible } = useScrollAnimation()
  const { ref: ref2, isVisible: isVisible2 } = useScrollAnimation()

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="solucion">
      {/* BG glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-5 -translate-y-1/4"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #00d4ff 0%, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className={`text-center mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag">
            <Zap size={14} fill="currentColor" />
            La Solución
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6">
            Presentamos El
            <br />
            <span className="gradient-text">Método Landing Page</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Un sistema paso a paso para crear páginas web y landing pages de alta conversión
            usando las herramientas de IA más poderosas del mercado.
            <strong className="text-white block mt-2">Sin código. Sin diseñadores. Sin esperas.</strong>
          </p>
        </div>

        {/* Tools showcase */}
        <div ref={ref2} className={`mb-20 transition-all duration-700 ${isVisible2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-center text-slate-500 text-sm uppercase tracking-widest mb-8 font-semibold">
            Las herramientas que dominarás
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {tools.map((tool, i) => (
              <div
                key={i}
                className="glass rounded-2xl px-6 py-4 flex items-center gap-3 card-hover transition-all duration-500"
                style={{
                  transitionDelay: `${i * 100}ms`,
                  border: `1px solid ${tool.color}20`,
                  boxShadow: `0 0 20px ${tool.color}10`,
                }}
              >
                <span className="text-2xl">{tool.emoji}</span>
                <div>
                  <div className="font-bold text-white text-sm" style={{ color: tool.color }}>{tool.name}</div>
                  <div className="text-slate-400 text-xs max-w-[180px]">{tool.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual */}
          <div className={`transition-all duration-700 delay-200 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden" style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.05) 0%, rgba(168,85,247,0.05) 100%)',
                border: '1px solid rgba(0,212,255,0.15)',
              }}>
                {/* Mock browser window */}
                <div className="bg-slate-900/80 px-4 py-3 flex items-center gap-2 border-b border-white/5">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex-1 mx-4 bg-slate-800 rounded-full px-4 py-1 text-xs text-slate-400">
                    milandingpage.com
                  </div>
                </div>
                {/* Fake LP preview */}
                <div className="p-8 space-y-4">
                  <div className="h-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full w-3/4" />
                  <div className="h-2 bg-slate-700 rounded-full w-full" />
                  <div className="h-2 bg-slate-700 rounded-full w-5/6" />
                  <div className="h-10 bg-gradient-to-r from-neon-yellow to-orange-500 rounded-xl w-1/2 flex items-center justify-center">
                    <div className="h-2 bg-black/30 rounded w-24" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {[0,1,2].map(i => (
                      <div key={i} className="rounded-xl p-3 bg-slate-800/60 space-y-2">
                        <div className="h-2 bg-neon-blue/30 rounded w-1/2" />
                        <div className="h-1.5 bg-slate-700 rounded w-full" />
                        <div className="h-1.5 bg-slate-700 rounded w-4/5" />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-4">
                    {[0,1,2,3,4].map(i => (
                      <div key={i} className="w-5 h-5 rounded bg-neon-yellow/60" />
                    ))}
                    <div className="h-2 bg-slate-700 rounded flex-1 self-center" />
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 border border-neon-green/30 animate-float">
                <div className="text-neon-green font-bold text-sm">⚡ 2 horas</div>
                <div className="text-slate-400 text-xs">Desde idea a publicado</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-4 py-2 border border-neon-purple/30 animate-float" style={{ animationDelay: '3s' }}>
                <div className="text-neon-purple font-bold text-sm">🚀 +340% conversión</div>
                <div className="text-slate-400 text-xs">vs páginas tradicionales</div>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className={`transition-all duration-700 delay-300 ${isVisible2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-3xl font-display font-black text-white mb-8">
              Lo que lograrás con
              <span className="gradient-text block">el Método</span>
            </h3>
            <ul className="space-y-4">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle size={22} className="text-neon-green flex-shrink-0" fill="rgba(0,255,136,0.15)" />
                  <span className="text-slate-200 text-lg">{b}</span>
                </li>
              ))}
            </ul>
            <a href="#precio" className="btn-gold mt-10 inline-flex">
              <Zap size={20} fill="currentColor" />
              Empieza hoy mismo
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
