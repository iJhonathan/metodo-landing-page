import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Carlos Mendoza',
    role: 'Emprendedor Digital',
    location: 'México',
    avatar: '👨‍💼',
    rating: 5,
    text: 'Increíble. En mi primera semana ya había creado 3 landing pages para mis clientes. Lo que antes me costaba $800 con un diseñador, ahora lo hago en 2 horas con IA. Recuperé mi inversión en el primer proyecto.',
    highlight: 'Recuperé mi inversión en el primer proyecto',
    color: '#00d4ff',
  },
  {
    name: 'María García',
    role: 'Consultora de Marketing',
    location: 'España',
    avatar: '👩‍💻',
    rating: 5,
    text: 'Pasé de tardar una semana en crear una landing page a hacerlo en 3 horas. La calidad es brutalmente superior a lo que hacía antes. Mis clientes no pueden creer el resultado.',
    highlight: 'De 1 semana a 3 horas',
    color: '#a855f7',
  },
  {
    name: 'Rodrigo Silva',
    role: 'Agencia de Diseño',
    location: 'Brasil',
    avatar: '🧑‍🎨',
    rating: 5,
    text: 'Este curso me permitió escalar mi agencia sin contratar más diseñadores. Ahora mi equipo de 2 personas entrega lo que antes hacían 6. Los márgenes se dispararon.',
    highlight: 'Escalé sin contratar más personal',
    color: '#00ff88',
  },
  {
    name: 'Ana Rodríguez',
    role: 'Coach de Negocios',
    location: 'Argentina',
    avatar: '👩‍🏫',
    rating: 5,
    text: 'Soy completamente non-technical. Nunca había tocado código en mi vida. En 4 días ya tenía mi primera landing page publicada y generando leads. El método es INCREÍBLE.',
    highlight: 'Sin saber código, publicada en 4 días',
    color: '#ffd700',
  },
  {
    name: 'David Morales',
    role: 'Freelancer Web',
    location: 'Colombia',
    avatar: '👨‍🎓',
    rating: 5,
    text: 'Subí mis tarifas un 200% después de este curso. Los clientes no se imaginan que uso IA. Simplemente ven resultados profesionales que antes no podía entregar a ese nivel.',
    highlight: 'Subí mis tarifas un 200%',
    color: '#ff0080',
  },
  {
    name: 'Laura Jiménez',
    role: 'E-commerce Owner',
    location: 'Perú',
    avatar: '👩‍💼',
    rating: 5,
    text: 'Mi tasa de conversión pasó del 1.2% al 4.8% después de aplicar el método en mi tienda online. Son casi 4 veces más ventas con el mismo tráfico. ¿Qué más puedo decir?',
    highlight: '+400% en tasa de conversión',
    color: '#ff8c00',
  },
]

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="testimonios">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] opacity-5 blur-3xl rounded-full"
          style={{ background: '#00d4ff' }} />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] opacity-5 blur-3xl rounded-full"
          style={{ background: '#a855f7' }} />
      </div>

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag" style={{ background: 'rgba(255,215,0,0.1)', borderColor: 'rgba(255,215,0,0.3)', color: '#ffd700' }}>
            <Star size={14} fill="currentColor" />
            Historias Reales
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
            Lo Que Dicen Nuestros
            <span className="gradient-text block">Alumnos</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            No solo palabras. Resultados medibles de personas reales que aplicaron el Método.
          </p>

          {/* Overall rating */}
          <div className="flex justify-center items-center gap-3 mt-6">
            <div className="flex gap-1">
              {[0,1,2,3,4].map(i => (
                <Star key={i} size={24} className="text-neon-yellow" fill="currentColor" />
              ))}
            </div>
            <span className="text-3xl font-display font-black text-white">4.9</span>
            <span className="text-slate-400">/5 · 500+ reseñas</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`rounded-2xl p-6 card-hover transition-all duration-700 relative ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{
                transitionDelay: `${i * 100}ms`,
                background: `linear-gradient(135deg, rgba(5,5,16,0.9), ${t.color}08)`,
                border: `1px solid ${t.color}20`,
              }}
            >
              {/* Quote icon */}
              <Quote size={24} className="mb-4 opacity-30" style={{ color: t.color }} />

              {/* Highlight */}
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-4"
                style={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}30` }}>
                ✓ {t.highlight}
              </div>

              {/* Text */}
              <p className="text-slate-300 text-sm leading-relaxed mb-6">"{t.text}"</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: `1px solid ${t.color}15` }}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${t.color}15` }}>
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-white text-sm">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role} · {t.location}</div>
                </div>
                <div className="flex gap-0.5 flex-shrink-0">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={12} className="text-neon-yellow" fill="currentColor" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-slate-400 mb-4">
            Únete a más de <strong className="text-white">500 alumnos</strong> que ya transformaron su negocio
          </p>
          <a href="#precio" className="btn-primary inline-flex">
            <Star size={18} fill="currentColor" />
            Quiero ser el siguiente caso de éxito
          </a>
        </div>
      </div>
    </section>
  )
}
