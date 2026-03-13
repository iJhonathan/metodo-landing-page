import { Zap } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
              <Zap size={14} className="text-white" fill="white" />
            </div>
            <span className="font-display font-bold gradient-text">Método Landing Page</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Soporte</a>
            <a href="mailto:hola@metodolandingpage.com" className="hover:text-white transition-colors">
              hola@metodolandingpage.com
            </a>
          </div>

          {/* Copyright */}
          <p className="text-slate-600 text-sm">
            © 2025 Método Landing Page. Todos los derechos reservados.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-slate-600 text-xs text-center max-w-4xl mx-auto leading-relaxed">
            Los resultados mencionados en esta página son testimonios reales de alumnos del programa.
            Los resultados individuales pueden variar dependiendo del esfuerzo, experiencia previa,
            mercado y otras variables. Este programa no garantiza ingresos específicos ni resultados financieros concretos.
          </p>
        </div>
      </div>
    </footer>
  )
}
