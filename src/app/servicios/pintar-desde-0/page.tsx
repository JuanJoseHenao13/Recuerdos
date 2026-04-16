'use client'

import { ArrowRight, Palette, CheckCircle, Star, Clock, Shield, Sparkles, Image } from 'lucide-react'
import Link from 'next/link'

export default function PintarDesde0Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-pink-900 via-rose-900 to-purple-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/servicios" className="text-white/80 hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4 rotate-180 inline mr-2" />
              Servicios
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white">Pintar desde 0</span>
          </div>
          
          <div className="text-center">
            <div className="inline-flex p-4 bg-white/10 backdrop-blur-sm rounded-full mb-8">
              <Palette className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Creación de
              <span className="block bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
                obras maestras
              </span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Transformamos tus ideas en cerámicas únicas. Desde el concepto inicial hasta la pieza final, 
              cada creación es una expresión artística personalizada.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto" className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center">
                Comenzar mi diseño
              </Link>
              <Link href="/galeria" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 text-center">
                Ver galería de obras
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                ¿Qué es
                <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                  {" "}Pintar desde 0?
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Es el servicio premium donde creamos piezas cerámicas completamente personalizadas desde el inicio. 
                No trabajamos con moldes existentes, sino que diseñamos y fabricamos cada obra según tus especificaciones únicas.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Diseño Exclusivo</h3>
                    <p className="text-gray-600">Cada pieza es única e irrepetible, creada específicamente para ti</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Image className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Materiales Premium</h3>
                    <p className="text-gray-600">Barro de alta calidad, pigmentos profesionales y esmaltes duraderos</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Certificado de Autenticidad</h3>
                    <p className="text-gray-600">Cada obra incluye certificado que garantiza su originalidad</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl p-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Precios por Tipo de Obra</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Tazas y Vasos</h4>
                      <p className="text-gray-600 text-sm">Diseño personalizado completo</p>
                    </div>
                    <span className="text-2xl font-bold text-pink-600">$80.000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Platos y Bowls</h4>
                      <p className="text-gray-600 text-sm">Tamaño mediano-grande</p>
                    </div>
                    <span className="text-2xl font-bold text-pink-600">$120.000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Jarrones Decorativos</h4>
                      <p className="text-gray-600 text-sm">Altura hasta 30cm</p>
                    </div>
                    <span className="text-2xl font-bold text-pink-600">$180.000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Obras de Arte</h4>
                      <p className="text-gray-600 text-sm">Piezas únicas y esculturas</p>
                    </div>
                    <span className="text-2xl font-bold text-pink-600">Desde $250.000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestro proceso de
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                {" "}creación
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada obra pasa por un proceso artesanal de 6 etapas para garantizar perfección
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Consulta</h3>
              <p className="text-gray-600 text-sm">Discutimos tu visión</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Diseño</h3>
              <p className="text-gray-600 text-sm">Bocetos y aprobación</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Moldeado</h3>
              <p className="text-gray-600 text-sm">Creación manual</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Pintura</h3>
              <p className="text-gray-600 text-sm">Aplicación de pigmentos</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                5
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Horneado</h3>
              <p className="text-gray-600 text-sm">Cocción a alta temperatura</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                6
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Entrega</h3>
              <p className="text-gray-600 text-sm">Obra final certificada</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Obras recientes
              <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                {" "}creadas desde 0
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                <div className="aspect-square bg-gradient-to-br from-pink-400 to-purple-400 relative">
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      Obra Única #{i}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Taza Personalizada #{i}</h3>
                  <p className="text-gray-600 mb-4">Diseño exclusivo con motivos florales y dorados</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-pink-600">$95.000</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-pink-900 to-purple-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Lista para crear tu obra maestra?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Contáctanos hoy y comienza el journey de crear una pieza cerámica única que durará generaciones
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-pink-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center">
              Iniciar mi diseño
            </Link>
            <a href="tel:+573043880186" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 text-center">
              +57 304 388 0186
            </a>
          </div>
        </div>
      </section>

      {/* Back Navigation */}
      <section className="py-8 px-4 text-center">
        <Link 
          href="/servicios"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Volver a servicios</span>
        </Link>
      </section>
    </div>
  )
}
