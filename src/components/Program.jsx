import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { BookOpen, ChevronDown, ChevronUp, CheckCircle, Lock, Play, Zap } from 'lucide-react'

const modules = [
  {
    num: '01',
    title: 'Fundamentos del Método Landing Page',
    duration: '1.5 horas',
    color: '#00d4ff',
    lessons: [
      'Qué hace que una landing page venda (psicología de la conversión)',
      'La anatomía de una LP de alto rendimiento',
      'Cómo funciona la IA para crear páginas web',
      'Configuración de tu ecosistema de herramientas',
      'Tu primera landing page en 60 minutos',
    ],
  },
  {
    num: '02',
    title: 'Bolt.new: De Idea a Prototipo en Minutos',
    duration: '2 horas',
    color: '#ffd700',
    lessons: [
      'Dominando Bolt.new desde cero',
      'Prompts maestros para diseño web',
      'Creando layouts que convierten',
      'Estilos, colores y tipografías con IA',
      'Exportar y desplegar tu proyecto',
    ],
  },
  {
    num: '03',
    title: 'Claude & ChatGPT: Copy que Vende',
    duration: '2.5 horas',
    color: '#a855f7',
    lessons: [
      'Escribir headlines irresistibles con IA',
      'Estructura de copywriting para ventas',
      'Generando propuestas de valor únicas',
      'CTAs que obligan a hacer clic',
      'SEO on-page automatizado con IA',
    ],
  },
  {
    num: '04',
    title: 'Claude Code: Personalización Avanzada',
    duration: '3 horas',
    color: '#00ff88',
    lessons: [
      'Introducción a Claude Code para no-coders',
      'Modificar y personalizar componentes',
      'Animaciones y efectos visuales con IA',
      'Integraciones (formularios, pagos, analytics)',
      'Debugging asistido por IA',
    ],
  },
  {
    num: '05',
    title: 'Gemini: Assets Visuales y Estrategia',
    duration: '2 horas',
    color: '#ff8c00',
    lessons: [
      'Generando imágenes con IA para tu LP',
      'Análisis competitivo automático',
      'Estrategia de contenido con Gemini',
      'Optimización de imágenes y performance',
      'A/B testing con apoyo de IA',
    ],
  },
  {
    num: '06',
    title: 'Publicación, Optimización y Escala',
    duration: '2 horas',
    color: '#ff0080',
    lessons: [
      'Dominio, hosting y configuración técnica',
      'Conectar tu LP con herramientas de email',
      'Analytics y métricas que importan',
      'Cómo iterar con IA para mejorar conversiones',
      'Crear un portafolio y monetizar el servicio',
    ],
  },
]

function ModuleCard({ module, index, isVisible }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`rounded-2xl overflow-hidden card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{
        transitionDelay: `${index * 100}ms`,
        background: 'rgba(255,255,255,0.02)',
        border: `1px solid ${module.color}20`,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full p-6 flex items-center gap-4 text-left hover:bg-white/2 transition-colors"
      >
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-lg flex-shrink-0"
          style={{ background: `${module.color}15`, color: module.color, border: `1px solid ${module.color}30` }}>
          {module.num}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-white text-lg leading-tight">{module.title}</div>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-slate-500 text-sm flex items-center gap-1">
              <Play size={12} /> {module.duration}
            </span>
            <span className="text-slate-500 text-sm">·</span>
            <span className="text-slate-500 text-sm">{module.lessons.length} lecciones</span>
          </div>
        </div>
        <div className="text-slate-500 flex-shrink-0">
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {open && (
        <div className="px-6 pb-6 space-y-3 border-t" style={{ borderColor: `${module.color}15` }}>
          <div className="pt-4" />
          {module.lessons.map((lesson, j) => (
            <div key={j} className="flex items-start gap-3">
              <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: module.color }} />
              <span className="text-slate-300 text-sm">{lesson}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Program() {
  const { ref, isVisible } = useScrollAnimation()

  const totalHours = modules.reduce((acc, m) => acc + parseFloat(m.duration), 0)

  return (
    <section className="py-24 px-6 relative overflow-hidden" id="programa">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-5 blur-3xl"
        style={{ background: 'linear-gradient(90deg, #00d4ff, #a855f7)' }} />

      <div className="max-w-5xl mx-auto">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="section-tag">
            <BookOpen size={14} />
            El Programa
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-4">
            Todo lo que Aprenderás en el
            <br />
            <span className="gradient-text">Método Landing Page</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            6 módulos estratégicos. {totalHours}+ horas de contenido accionable.
            De cero a landing pages que generan ingresos.
          </p>

          {/* Summary stats */}
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { label: 'Módulos', value: `${modules.length}` },
              { label: 'Horas de contenido', value: `${totalHours}+` },
              { label: 'Lecciones', value: `${modules.reduce((acc, m) => acc + m.lessons.length, 0)}+` },
              { label: 'Herramientas de IA', value: '5' },
            ].map((s, i) => (
              <div key={i} className="glass rounded-xl px-6 py-3 text-center">
                <div className="text-2xl font-display font-black gradient-text">{s.value}</div>
                <div className="text-slate-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {modules.map((mod, i) => (
            <ModuleCard key={i} module={mod} index={i} isVisible={isVisible} />
          ))}
        </div>

        <div className={`mt-12 text-center transition-all duration-700 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <a href="#precio" className="btn-gold inline-flex">
            <Zap size={20} fill="currentColor" />
            Quiero acceso a todos los módulos
          </a>
        </div>
      </div>
    </section>
  )
}
