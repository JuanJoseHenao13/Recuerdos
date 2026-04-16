'use client'

import { ArrowRight, Sparkles, Heart } from 'lucide-react'
import Link from 'next/link'

export default function FinalCTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background with animated elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Animated particles */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-pink-500/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-20 right-20 w-48 h-48 bg-purple-500/20 rounded-full blur-xl animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-10 left-1/3 w-40 h-40 bg-indigo-500/20 rounded-full blur-xl animate-pulse animation-delay-4000"></div>
          <div className="absolute bottom-20 right-1/4 w-36 h-36 bg-yellow-500/20 rounded-full blur-xl animate-pulse animation-delay-6000"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          {/* Icon */}
          <div className="inline-flex p-4 bg-white/10 backdrop-blur-sm rounded-full mb-8">
            <Heart className="w-8 h-8 text-white" />
          </div>

          {/* Main heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Tu historia merece ser
            <span className="block bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
              eterna
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            No dejes que tus recuerdos se desvanezcan. Conviértelos en obras de arte 
            que puedas tocar, ver y sentir cada día. El momento es ahora.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Link href="/contacto" className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-10 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <span>Crear mi obra maestra</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link href="/galeria" className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-white/20 transition-all duration-300">
              <Sparkles className="w-6 h-6" />
              <span>Ver catálogo completo</span>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Envío gratis</div>
              <div className="text-white/70 text-sm">En pedidos +$100.000</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Garantía total</div>
              <div className="text-white/70 text-sm">Satisfacción 100%</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Soporte 24/7</div>
              <div className="text-white/70 text-sm">Siempre aquí para ti</div>
            </div>
          </div>

          {/* Final message */}
          <div className="mt-16">
            <p className="text-white/60 text-lg italic">
              "Cada pieza que creamos lleva una historia, una emoción, un pedazo de corazón."
            </p>
            <p className="text-white/80 font-semibold mt-2">- Tus Recuerdos</p>
          </div>
        </div>
      </div>
    </section>
  )
}
