import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Shield, CheckCircle } from 'lucide-react'

export default function Guarantee() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-20 px-6 relative overflow-hidden" id="garantia">
      <div className="max-w-4xl mx-auto">
        <div ref={ref} className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="rounded-3xl p-8 md:p-16 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(0,255,136,0.03) 0%, rgba(0,212,255,0.03) 100%)',
              border: '1px solid rgba(0,255,136,0.15)',
            }}>

            {/* BG glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-3xl opacity-10"
                style={{ background: '#00ff88' }} />
            </div>

            <div className="relative z-10">
              {/* Shield icon with animation */}
              <div className="relative inline-block mb-8">
                <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto"
                  style={{ background: 'rgba(0,255,136,0.1)', border: '2px solid rgba(0,255,136,0.3)' }}>
                  <Shield size={44} className="text-neon-green" fill="rgba(0,255,136,0.1)" />
                </div>
                <div className="absolute inset-0 rounded-full animate-pulse-ring"
                  style={{ border: '2px solid rgba(0,255,136,0.3)' }} />
              </div>

              <div className="section-tag mx-auto mb-4" style={{ background: 'rgba(0,255,136,0.1)', borderColor: 'rgba(0,255,136,0.3)', color: '#00ff88' }}>
                <Shield size={14} />
                Garantía Total
              </div>

              <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
                Garantía de Satisfacción
                <span className="block" style={{
                  background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  30 Días Sin Riesgo
                </span>
              </h2>

              <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
                Accede al programa completo hoy. Si en los próximos <strong className="text-neon-green">30 días</strong> no
                estás completamente satisfecho con lo que aprendiste, te devolvemos el <strong className="text-white">100% de tu dinero.</strong>
                Sin preguntas. Sin formularios complicados. Sin burocracia.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                {[
                  { icon: '✉️', title: 'Un solo email', desc: 'Escríbenos en cualquier momento durante los 30 días' },
                  { icon: '⚡', title: 'Devolución en 48h', desc: 'Procesamos tu reembolso de forma inmediata' },
                  { icon: '🤝', title: 'Sin condiciones', desc: 'No necesitas justificar ni explicar nada' },
                ].map((item, i) => (
                  <div key={i} className="rounded-xl p-4"
                    style={{ background: 'rgba(0,255,136,0.05)', border: '1px solid rgba(0,255,136,0.1)' }}>
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <div className="font-bold text-white text-sm mb-1">{item.title}</div>
                    <div className="text-slate-400 text-xs">{item.desc}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {[
                  'Tu inversión está 100% protegida',
                  'Riesgo cero para ti como estudiante',
                  'La garantía habla de nuestra confianza en el programa',
                ].map((point, i) => (
                  <div key={i} className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                    <CheckCircle size={16} className="text-neon-green" />
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
