import { useEffect, useRef } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import * as THREE from 'three'
import { Zap, ArrowRight, CheckCircle, Clock } from 'lucide-react'

const included = [
  '6 módulos completos del programa',
  '+13 horas de contenido en video',
  '5 bonos exclusivos incluidos',
  'Comunidad VIP de por vida',
  'Garantía de 30 días',
  'Actualizaciones permanentes',
]

export default function FinalCTA() {
  const { ref, isVisible } = useScrollAnimation()
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000)
    camera.position.z = 5

    // Particle burst
    const count = 2000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const colorPalette = [
      new THREE.Color(0xffd700),
      new THREE.Color(0xff8c00),
      new THREE.Color(0x00d4ff),
      new THREE.Color(0xa855f7),
    ]

    for (let i = 0; i < count; i++) {
      const r = 8
      positions[i * 3] = (Math.random() - 0.5) * r
      positions[i * 3 + 1] = (Math.random() - 0.5) * r
      positions[i * 3 + 2] = (Math.random() - 0.5) * r
      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({ size: 0.025, vertexColors: true, transparent: true, opacity: 0.7 })
    const pts = new THREE.Points(geo, mat)
    scene.add(pts)

    const handleResize = () => {
      if (!canvas) return
      camera.aspect = canvas.clientWidth / canvas.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    let frame
    const clock = new THREE.Clock()
    const animate = () => {
      frame = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()
      pts.rotation.y = t * 0.04
      pts.rotation.x = t * 0.02
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
    }
  }, [])

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Three.js bg */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-40" style={{ zIndex: 0 }} />

      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at center, rgba(5,5,16,0.4) 0%, rgba(5,5,16,0.85) 70%)',
        zIndex: 1,
      }} />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div ref={ref} className={`text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* Urgency */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 animate-pulse"
            style={{ background: 'rgba(255,0,0,0.1)', border: '1px solid rgba(255,0,0,0.3)', color: '#f87171' }}>
            <Clock size={14} />
            <span className="text-sm font-semibold">Precio de lanzamiento expira pronto</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-display font-black text-white mb-6 leading-tight">
            ¿Vas a Seguir Esperando
            <br />
            <span className="gradient-text-gold">Mientras Otros Avanzan?</span>
          </h2>

          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed">
            La IA no va a esperar. El mercado no va a esperar. <br />
            <strong className="text-white">La pregunta es: ¿vas a liderar o a quedarte atrás?</strong>
          </p>

          {/* What you get */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl mx-auto mb-12">
            {included.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-left px-4 py-3 rounded-xl glass">
                <CheckCircle size={16} className="text-neon-green flex-shrink-0" />
                <span className="text-slate-300 text-sm">{item}</span>
              </div>
            ))}
          </div>

          {/* Price display */}
          <div className="mb-8">
            <span className="text-slate-500 line-through text-xl">$785 USD</span>
            <span className="text-6xl font-display font-black gradient-text-gold mx-4">$197</span>
            <span className="text-slate-400 text-xl">USD</span>
          </div>

          {/* Main CTA */}
          <div className="flex flex-col items-center gap-4">
            <a href="#" className="btn-gold text-xl px-12 py-5 animate-glow w-full max-w-md justify-center">
              <Zap size={24} fill="currentColor" />
              QUIERO ACCESO AHORA
              <ArrowRight size={24} />
            </a>

            <p className="text-slate-500 text-sm flex items-center gap-2">
              🔒 Pago seguro · 30 días de garantía · Acceso inmediato
            </p>
          </div>

          {/* Final message */}
          <div className="mt-16 pt-12" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              En 12 meses desde ahora, <strong className="text-white">seguirás exactamente igual</strong> o
              habrás <strong className="text-neon-blue">dominado la herramienta más poderosa</strong> del
              marketing digital. <span className="text-neon-purple font-semibold">La decisión es tuya.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
