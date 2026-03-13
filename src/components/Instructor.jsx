import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Award, Users, Star, TrendingUp, Youtube, Instagram, Twitter } from 'lucide-react'

const credentials = [
  { icon: Users, value: '+10K', label: 'Estudiantes formados', color: '#00d4ff' },
  { icon: Star, value: '4.9★', label: 'Valoración media', color: '#ffd700' },
  { icon: TrendingUp, value: '+5 años', label: 'Experiencia con IA', color: '#00ff88' },
  { icon: Award, value: '50+', label: 'Proyectos completados', color: '#a855f7' },
]

export default function Instructor() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="instructor">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-5 blur-3xl"
        style={{ background: '#a855f7' }} />

      <div className="max-w-6xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag" style={{ background: 'rgba(168,85,247,0.1)', borderColor: 'rgba(168,85,247,0.3)', color: '#a855f7' }}>
            <Award size={14} />
            Tu Instructor
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
            Aprende con Quien
            <span className="text-neon-purple block">Ya Lo Hizo</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Photo placeholder with visual effects */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="relative max-w-md mx-auto">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-3xl animate-pulse-slow"
                style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)', opacity: 0.15, filter: 'blur(20px)' }} />

              {/* Card */}
              <div className="relative rounded-3xl overflow-hidden"
                style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1) 0%, rgba(168,85,247,0.1) 100%)', border: '1px solid rgba(168,85,247,0.2)' }}>
                {/* Avatar placeholder */}
                <div className="w-full aspect-square flex flex-col items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.2))' }}>
                  <div className="w-40 h-40 rounded-full mb-4 flex items-center justify-center text-6xl font-display font-black"
                    style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7)', color: 'transparent', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    <div style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.2), rgba(168,85,247,0.2))', borderRadius: '50%', width: '160px', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(168,85,247,0.3)' }}>
                      <span className="text-7xl">👨‍💻</span>
                    </div>
                  </div>
                  <div className="text-center px-6 pb-8">
                    <h3 className="text-2xl font-display font-black text-white">Tu Nombre Aquí</h3>
                    <p className="text-neon-purple text-sm font-semibold mt-1">Experto en IA & Creación Web</p>
                    <div className="flex justify-center gap-4 mt-4">
                      <button className="text-slate-400 hover:text-neon-blue transition-colors">
                        <Youtube size={20} />
                      </button>
                      <button className="text-slate-400 hover:text-neon-pink transition-colors">
                        <Instagram size={20} />
                      </button>
                      <button className="text-slate-400 hover:text-neon-blue transition-colors">
                        <Twitter size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-3 py-2 border border-neon-yellow/30 animate-float">
                <div className="text-xs font-bold text-neon-yellow">⭐ Creador verificado</div>
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3 py-2 border border-neon-green/30 animate-float" style={{ animationDelay: '2s' }}>
                <div className="text-xs font-bold text-neon-green">🎓 +10K alumnos</div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <h3 className="text-3xl font-display font-black text-white mb-2">Hola, soy [Tu Nombre]</h3>
            <p className="text-neon-purple font-semibold mb-6">Especialista en IA Aplicada al Marketing Digital</p>

            <div className="space-y-4 text-slate-300 leading-relaxed mb-8">
              <p>
                Hace 3 años, yo también era como tú. Pagaba miles de dólares a diseñadores,
                esperaba semanas para lanzar proyectos y mis landing pages no convertían.
              </p>
              <p>
                Todo cambió cuando comencé a experimentar con herramientas de IA. Lo que antes
                me tomaba semanas, ahora lo hago en horas. <strong className="text-white">Y lo mejor:</strong> los
                resultados son mejores que antes.
              </p>
              <p>
                Hoy ayudo a emprendedores, freelancers y agencias a multiplicar su productividad
                y sus ingresos usando IA. He formado a más de <strong className="text-neon-blue">10,000 estudiantes</strong>{' '}
                en 15 países diferentes.
              </p>
            </div>

            {/* Credentials */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {credentials.map((cred, i) => {
                const Icon = cred.icon
                return (
                  <div key={i} className="glass rounded-xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: `${cred.color}15` }}>
                      <Icon size={18} style={{ color: cred.color }} />
                    </div>
                    <div>
                      <div className="font-display font-black text-white">{cred.value}</div>
                      <div className="text-slate-500 text-xs">{cred.label}</div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="rounded-xl p-4"
              style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.15)' }}>
              <p className="text-slate-300 italic">
                "Mi misión es democratizar la creación web. Nadie debería depender de terceros
                para construir su presencia digital. Con las herramientas correctas y el método
                adecuado, <strong className="text-neon-blue">cualquiera puede hacerlo.</strong>"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
