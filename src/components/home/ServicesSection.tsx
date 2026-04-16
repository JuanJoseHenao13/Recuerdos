'use client'

import { Palette, Wrench, Gift, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function ServicesSection() {
  const services = [
    {
      icon: Palette,
      title: "Cerámicas Personalizadas",
      description: "Diseña piezas únicas con tus fotos, mensajes y colores. Perfectas para regalar o decorar.",
      features: ["Fotos impresas", "Mensajes personalizados", "Colores a elección", "Embalaje premium"],
      gradient: "from-pink-500 to-rose-600"
    },
    {
      icon: Wrench,
      title: "Restauración",
      description: "Reparamos y restauramos tus piezas cerámicas con técnicas artesanales y materiales de alta calidad.",
      features: ["Reparación integral", "Pintura artística", "Horneado profesional", "Garantía de durabilidad"],
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      icon: Gift,
      title: "Regalos Personalizados",
      description: "Crea regalos inolvidables que capturen momentos especiales y emociones únicas.",
      features: ["Diseño exclusivo", "Presentación elegante", "Tarjeta personalizada", "Envío rápido"],
      gradient: "from-purple-500 to-indigo-600"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 rounded-full px-4 py-2 mb-6 text-sm font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Nuestros servicios</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Creamos magia con
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}cerámica
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cada servicio está diseñado para transformar tus ideas y recuerdos en piezas únicas que durarán toda la vida.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative p-8">
                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.gradient} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link href="/servicios" className={`w-full py-3 px-6 rounded-xl bg-gradient-to-r ${service.gradient} text-white font-semibold hover:shadow-lg transition-all duration-300 group-hover:scale-105 text-center`}>
                  Explorar servicio
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4">¿No encuentras lo que buscas?</p>
          <Link href="/contacto" className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
            Contáctanos para un diseño personalizado
          </Link>
        </div>
      </div>
    </section>
  )
}
