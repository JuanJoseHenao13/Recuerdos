'use client'

import { useState } from 'react'
import { Palette, Brush, Wand2, Package } from 'lucide-react'
import PremiumCard from '@/components/ui/PremiumCard'

export default function PremiumServicesSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  const services = [
    {
      title: "Restauración Completa",
      description: "Devolvemos la vida a tus piezas cerámicas con técnicas tradicionales y modernas",
      icon: <Palette className="w-8 h-8 text-white" />,
      features: [
        "Reconstrucción estructural",
        "Pintura y texturizado",
        "Tratamiento anti-envejecimiento",
        "Garantía de durabilidad"
      ],
      price: "$150",
      gradient: "from-purple-600 to-pink-600"
    },
    {
      title: "Pintura desde Cero",
      description: "Transformamos piezas simples en obras de arte con diseños personalizados",
      icon: <Brush className="w-8 h-8 text-white" />,
      features: [
        "Diseños personalizados",
        "Pinturas de alta calidad",
        "Efectos 3D y texturas",
        "Acabados protectores"
      ],
      price: "$80",
      gradient: "from-blue-600 to-cyan-600"
    },
    {
      title: "Arreglos de Cerámica",
      description: "Reparamos grietas, roturas y desperfectos con precisión quirúrgica",
      icon: <Wand2 className="w-8 h-8 text-white" />,
      features: [
        "Reparación de grietas",
        "Unión de fragmentos",
        "Restauración de color",
        "Invisibilidad de reparaciones"
      ],
      price: "$60",
      gradient: "from-green-600 to-emerald-600"
    },
    {
      title: "Paquete Premium",
      description: "El tratamiento completo para tus piezas más valiosas y especiales",
      icon: <Package className="w-8 h-8 text-white" />,
      features: [
        "Todos los servicios incluidos",
        "Atención prioritaria",
        "Seguro especial",
        "Certificado de autenticidad"
      ],
      price: "$250",
      gradient: "from-yellow-600 to-orange-600"
    }
  ]

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-grid-purple-100/30 bg-grid-16"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
            <span className="text-white text-sm font-medium">Nuestros Servicios</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            <span className="bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
              Servicios de
            </span>
            <span className="block bg-gradient-to-r from-pink-300 to-yellow-300 bg-clip-text text-transparent">
              Restauración Premium
            </span>
          </h2>
          
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Cada pieza es única y merece un tratamiento especial. Ofrecemos servicios personalizados 
            para restaurar y transformar tus objetos cerámicos con la máxima calidad y cuidado.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div 
              key={index}
              onMouseEnter={() => setActiveCard(index)}
              onMouseLeave={() => setActiveCard(null)}
            >
              <PremiumCard
                title={service.title}
                description={service.description}
                icon={service.icon}
                features={service.features}
                price={service.price}
                gradient={service.gradient}
                delay={index * 200}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex items-center gap-4 p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                ¿No encuentras lo que buscas?
              </h3>
              <p className="text-white/70">
                Contáctanos para una consulta personalizada
              </p>
            </div>
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
              Consultar Ahora
            </button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-8 h-8 bg-purple-400/20 rounded-full animate-bounce"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-pink-400/20 rounded-full animate-bounce animation-delay-1000"></div>
      <div className="absolute bottom-40 left-1/4 w-10 h-10 bg-yellow-400/20 rounded-full animate-bounce animation-delay-2000"></div>

      <style jsx>{`
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  )
}
