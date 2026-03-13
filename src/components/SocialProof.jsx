import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { TrendingUp, Users, Star, Award, Clock, Globe } from 'lucide-react'

const stats = [
  { icon: Users, value: '+500', label: 'Alumnos activos', color: '#00d4ff' },
  { icon: Star, value: '4.9/5', label: 'Valoración media', color: '#ffd700' },
  { icon: TrendingUp, value: '+340%', label: 'Aumento en conversión promedio', color: '#00ff88' },
  { icon: Clock, value: '< 3h', label: 'Para crear tu primera LP', color: '#a855f7' },
  { icon: Globe, value: '15+', label: 'Países representados', color: '#ff0080' },
  { icon: Award, value: '98%', label: 'Satisfacción garantizada', color: '#ff8c00' },
]

const logos = ['Bolt', 'Claude', 'Gemini', 'ChatGPT', 'Claude Code', 'Vercel', 'Netlify', 'Figma']

export default function SocialProof() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] opacity-10 blur-3xl"
          style={{ background: 'linear-gradient(90deg, #00d4ff, #a855f7, #ff0080)' }} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Stats grid */}
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <div
                key={i}
                className={`glass rounded-2xl p-6 text-center card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: `${stat.color}15` }}>
                  <Icon size={20} style={{ color: stat.color }} />
                </div>
                <div className="text-2xl font-display font-black" style={{ color: stat.color }}>
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 mt-1 leading-tight">{stat.label}</div>
              </div>
            )
          })}
        </div>

        {/* Tool logos marquee */}
        <div className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-center text-slate-500 text-xs uppercase tracking-widest mb-8 font-semibold">
            Tecnologías que dominarás en el programa
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {logos.map((logo, i) => (
              <div key={i} className="px-6 py-3 rounded-full glass text-slate-400 font-semibold text-sm
                hover:text-white transition-colors duration-200 cursor-default"
                style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
                {logo}
              </div>
            ))}
          </div>
        </div>

        {/* Quote banner */}
        <div className={`mt-16 transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.05) 0%, rgba(168,85,247,0.05) 50%, rgba(255,0,128,0.05) 100%)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="text-6xl mb-4">🚀</div>
            <blockquote className="text-2xl md:text-3xl font-display font-bold text-white max-w-4xl mx-auto leading-tight">
              "La IA no va a reemplazar a los creadores de contenido.
              <span className="gradient-text"> Pero sí va a reemplazar a los que no saben usarla."</span>
            </blockquote>
            <p className="text-slate-400 mt-4">— La realidad del mercado digital en 2025</p>
          </div>
        </div>
      </div>
    </section>
  )
}
