import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { Zap, ArrowRight, Play, Star } from 'lucide-react'

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000)
    camera.position.z = 3

    // Particle system
    const particleCount = 3000
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    const colorPalette = [
      new THREE.Color(0x00d4ff),
      new THREE.Color(0xa855f7),
      new THREE.Color(0xff0080),
      new THREE.Color(0x00ff88),
    ]

    for (let i = 0; i < particleCount; i++) {
      const spread = 10
      positions[i * 3] = (Math.random() - 0.5) * spread
      positions[i * 3 + 1] = (Math.random() - 0.5) * spread
      positions[i * 3 + 2] = (Math.random() - 0.5) * spread

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)]
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      sizes[i] = Math.random() * 3 + 0.5
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const material = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Floating torus
    const torusGeometry = new THREE.TorusGeometry(1.2, 0.02, 16, 100)
    const torusMaterial = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.3,
    })
    const torus = new THREE.Mesh(torusGeometry, torusMaterial)
    scene.add(torus)

    const torus2Geometry = new THREE.TorusGeometry(1.8, 0.015, 16, 100)
    const torus2Material = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.2,
    })
    const torus2 = new THREE.Mesh(torus2Geometry, torus2Material)
    torus2.rotation.x = Math.PI / 4
    scene.add(torus2)

    let mouse = { x: 0, y: 0 }
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)

    const handleResize = () => {
      if (!canvas) return
      camera.aspect = canvas.clientWidth / canvas.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    }
    window.addEventListener('resize', handleResize)

    let frameId
    const clock = new THREE.Clock()

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      particles.rotation.y = elapsed * 0.03
      particles.rotation.x = elapsed * 0.01

      torus.rotation.x = elapsed * 0.4
      torus.rotation.y = elapsed * 0.2
      torus2.rotation.y = elapsed * 0.3
      torus2.rotation.z = elapsed * 0.1

      camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.02
      camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.02
      camera.lookAt(scene.position)

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Three.js canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0 }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at center, rgba(5,5,16,0.3) 0%, rgba(5,5,16,0.7) 60%, rgba(5,5,16,0.95) 100%)',
        zIndex: 1
      }} />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40" style={{
        background: 'linear-gradient(to bottom, transparent, #050510)',
        zIndex: 2
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8
          bg-gradient-to-r from-neon-blue/10 to-neon-purple/10
          border border-neon-blue/30 text-neon-blue text-sm font-semibold
          animate-pulse-slow shadow-lg shadow-neon-blue/10">
          <Star size={14} fill="currentColor" />
          El programa #1 para crear landing pages con IA
          <Star size={14} fill="currentColor" />
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black leading-none tracking-tighter mb-6">
          <span className="block text-white">Crea Landing Pages</span>
          <span className="block gradient-text mt-2">Que Venden</span>
          <span className="block text-white mt-2">Con Inteligencia</span>
          <span className="block text-white">Artificial</span>
        </h1>

        {/* Sub-headline */}
        <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-4 leading-relaxed">
          Sin saber programar. Sin gastar miles en diseñadores.
          <br />
          <span className="text-neon-blue font-semibold">En horas, no semanas.</span>
        </p>

        <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-12">
          Aprende a usar <span className="text-neon-purple font-semibold">Bolt</span>,{' '}
          <span className="text-neon-blue font-semibold">Claude</span>,{' '}
          <span className="text-neon-green font-semibold">Gemini</span>,{' '}
          <span className="text-neon-pink font-semibold">ChatGPT</span> y{' '}
          <span className="text-neon-yellow font-semibold">Claude Code</span>{' '}
          para construir páginas web profesionales de alta conversión.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a href="#precio" className="btn-gold text-base md:text-lg w-full sm:w-auto justify-center">
            <Zap size={20} fill="currentColor" />
            QUIERO ACCESO AHORA
            <ArrowRight size={20} />
          </a>
          <a
            href="#programa"
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-lg hover:border-neon-blue/50 hover:text-neon-blue transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <Play size={18} fill="currentColor" />
            Ver el programa
          </a>
        </div>

        {/* Social proof mini */}
        <div className="flex flex-wrap justify-center items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[0,1,2,3,4].map(i => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-[#050510] overflow-hidden"
                  style={{ background: `hsl(${i * 70 + 200}, 70%, 50%)` }}>
                  <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                    {String.fromCharCode(65 + i)}
                  </div>
                </div>
              ))}
            </div>
            <span className="text-slate-400 text-sm">
              <span className="text-white font-bold">+500</span> alumnos ya inscritos
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {[0,1,2,3,4].map(i => (
              <Star key={i} size={16} className="text-neon-yellow" fill="currentColor" />
            ))}
            <span className="text-slate-400 text-sm ml-1">4.9/5 valoración media</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
            <span className="text-slate-400 text-sm">Acceso inmediato al inscribirte</span>
          </div>
        </div>
      </div>
    </section>
  )
}
