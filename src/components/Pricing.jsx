import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { CheckCircle, XCircle, Zap, ArrowRight, Clock, Shield } from 'lucide-react'

const included = [
  'Acceso completo a los 6 módulos del programa',
  '+13 horas de contenido en video HD',
  'Pack de 50 Prompts Maestros (Bono 1)',
  'Biblioteca de 10 Plantillas Premium (Bono 2)',
  'Comunidad VIP de Discord de por vida (Bono 3)',
  'Guía de Métricas y Conversión (Bono 4)',
  'Masterclass: Vende Servicios de LP (Bono 5)',
  'Actualizaciones de por vida del programa',
  'Garantía de 30 días sin preguntas',
  'Acceso inmediato al inscribirte',
]

const notIncluded = [
  'Suscripciones a herramientas de IA (opcionales)',
  'Mentorías 1:1 personalizadas',
]

export default function Pricing() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="precio">
      {/* Animated BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] opacity-5 blur-3xl rounded-full"
          style={{ background: 'radial-gradient(circle, #ffd700 0%, #ff8c00 100%)' }} />
      </div>

      <div className="max-w-4xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag" style={{ background: 'rgba(255,215,0,0.1)', borderColor: 'rgba(255,215,0,0.3)', color: '#ffd700' }}>
            <Zap size={14} fill="currentColor" />
            Inversión
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
            Una Inversión Que Se
            <span className="gradient-text-gold block">Paga Sola</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Un solo cliente de landing page cubre con creces tu inversión en el programa.
          </p>
        </div>

        {/* Urgency banner */}
        <div className={`mb-8 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="rounded-xl px-6 py-3 flex items-center justify-center gap-3"
            style={{ background: 'rgba(255,0,0,0.08)', border: '1px solid rgba(255,0,0,0.2)' }}>
            <Clock size={16} className="text-red-400 animate-pulse" />
            <span className="text-red-400 font-semibold text-sm">
              ⚠️ Precio especial de lanzamiento — Solo por tiempo limitado
            </span>
          </div>
        </div>

        {/* Main pricing card */}
        <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="rounded-3xl overflow-hidden relative"
            style={{
              background: 'linear-gradient(135deg, rgba(5,5,16,0.98) 0%, rgba(255,215,0,0.04) 100%)',
              border: '1px solid rgba(255,215,0,0.25)',
              boxShadow: '0 0 80px rgba(255,215,0,0.08)',
            }}>

            {/* Popular badge */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-2 rounded-full font-bold text-sm text-black"
              style={{ background: 'linear-gradient(135deg, #ffd700, #ff8c00)', boxShadow: '0 4px 20px rgba(255,215,0,0.4)' }}>
              🔥 ACCESO COMPLETO + TODOS LOS BONOS
            </div>

            <div className="p-8 md:p-12 pt-16">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Left: what's included */}
                <div>
                  <h3 className="text-xl font-bold text-white mb-6">Incluido en tu acceso:</h3>
                  <ul className="space-y-3">
                    {included.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle size={18} className="text-neon-green mt-0.5 flex-shrink-0" fill="rgba(0,255,136,0.1)" />
                        <span className="text-slate-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {notIncluded.length > 0 && (
                    <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <p className="text-slate-500 text-xs mb-3">No incluido:</p>
                      {notIncluded.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 mb-2">
                          <XCircle size={14} className="text-slate-600" />
                          <span className="text-slate-600 text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: price */}
                <div className="flex flex-col items-center justify-center text-center">
                  {/* Original price */}
                  <div className="mb-2">
                    <span className="text-slate-500 text-lg line-through">$785 USD</span>
                    <span className="ml-2 px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-xs font-bold">-75% OFF</span>
                  </div>

                  {/* Price */}
                  <div className="mb-2">
                    <span className="text-6xl font-display font-black gradient-text-gold">$197</span>
                    <span className="text-slate-400 text-lg ml-2">USD</span>
                  </div>

                  <p className="text-slate-500 text-sm mb-2">Pago único · Acceso de por vida</p>

                  {/* Or installments */}
                  <div className="px-4 py-2 rounded-lg mb-8"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <span className="text-slate-400 text-sm">o 3 cuotas de <strong className="text-white">$74</strong></span>
                  </div>

                  {/* CTA */}
                  <a href="#" className="btn-gold w-full justify-center mb-4">
                    <Zap size={20} fill="currentColor" />
                    QUIERO ACCESO AHORA
                    <ArrowRight size={20} />
                  </a>

                  {/* Security badges */}
                  <div className="flex items-center gap-2 text-slate-500 text-xs mb-4">
                    <Shield size={14} />
                    <span>Pago 100% seguro · SSL encriptado</span>
                  </div>

                  <div className="flex flex-wrap justify-center gap-3">
                    {['💳 Tarjeta', '📦 PayPal', '🏦 Transferencia'].map((method, i) => (
                      <span key={i} className="text-xs text-slate-500 px-3 py-1 rounded-full"
                        style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee mini */}
        <div className={`mt-8 text-center transition-all duration-700 delay-400 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass">
            <Shield size={18} className="text-neon-green" />
            <span className="text-slate-300 text-sm">
              <strong className="text-white">Garantía 30 días.</strong> Si no estás satisfecho, te devolvemos el 100% sin preguntas.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
