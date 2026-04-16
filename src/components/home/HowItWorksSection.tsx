'use client'

import { Search, Palette, Package, ArrowRight } from 'lucide-react'

export default function HowItWorksSection() {
  const steps = [
    {
      number: 1,
      icon: Search,
      title: "Elige tu diseño",
      description: "Explora nuestro catálogo o describe tu idea única. Tenemos cientos de diseños o creamos uno exclusivo para ti.",
      details: ["Catálogo extenso", "Diseño personalizado", "Asesoría gratuita"],
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      number: 2,
      icon: Palette,
      title: "Personaliza",
      description: "Agrega tus fotos, mensajes, colores y detalles especiales. Cada pieza será tan única como tu recuerdo.",
      details: ["Fotos y texto", "Colores personalizados", "Vista previa 3D"],
      gradient: "from-purple-500 to-pink-600"
    },
    {
      number: 3,
      icon: Package,
      title: "Recíbelo",
      description: "Recibe tu obra de arte en 5-7 días hábiles con embalaje premium y certificado de autenticidad.",
      details: ["Envío seguro", "Seguimiento online", "Garantía de satisfacción"],
      gradient: "from-orange-500 to-red-600"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Cómo
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}funciona
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transformar tus recuerdos en arte es más fácil de lo que imaginas. 
            Te guiamos en cada paso del proceso.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500 transform -translate-x-1/2"></div>
          
          {/* Steps */}
          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Number Circle */}
                <div className="flex-shrink-0 relative">
                  <div className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-gray-100">
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.gradient} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
                      {step.number}
                    </div>
                  </div>
                  {/* Connecting line on mobile */}
                  {index < steps.length - 1 && (
                    <div className="md:hidden absolute top-20 left-1/2 w-0.5 h-12 bg-gradient-to-b from-purple-500 to-pink-500 transform -translate-x-1/2"></div>
                  )}
                </div>

                {/* Content Card */}
                <div className="flex-1 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 p-8 border border-gray-100">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${step.gradient} text-white mb-6`}>
                    <step.icon className="w-6 h-6" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Details */}
                  <div className="space-y-2 mb-6">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                        <span className="text-gray-700">{detail}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button className={`inline-flex items-center gap-2 text-transparent bg-gradient-to-r ${step.gradient} bg-clip-text font-semibold hover:gap-3 transition-all duration-300`}>
                    <span>Ver detalles</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <span className="font-semibold">¿Listo para empezar?</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  )
}
