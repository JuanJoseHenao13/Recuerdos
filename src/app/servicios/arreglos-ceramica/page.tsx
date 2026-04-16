'use client'

import { ArrowRight, Hammer, CheckCircle, Star, Clock, Shield, Sparkles, Zap, Wrench } from 'lucide-react'
import Link from 'next/link'

export default function ArreglosCeramicaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-orange-900 via-red-900 to-amber-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/servicios" className="text-white/80 hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4 rotate-180 inline mr-2" />
              Servicios
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white">Arreglos de Cerámica</span>
          </div>
          
          <div className="text-center">
            <div className="inline-flex p-4 bg-white/10 backdrop-blur-sm rounded-full mb-8">
              <Hammer className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Soluciones rápidas para
              <span className="block bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                {" "}tus piezas favoritas
              </span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Arreglos express de cerámica con resultados profesionales. 
              Reparamos daños menores en 48 horas, devolviendo la funcionalidad a tus objetos queridos.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto" className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center">
                Solicitar arreglo express
              </Link>
              <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300">
                Ver tipos de arreglos
              </button>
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
                Arreglos
                <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                  {" "}express que funcionan
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                No dejes que un daño pequeño arruine tu pieza favorita. 
                Nuestros arreglos express están diseñados para solucionar problemas comunes 
                de forma rápida, económica y duradera.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">48 Horas Garantizadas</h3>
                    <p className="text-gray-600">La mayoría de arreglos listos en 2 días hábiles</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Wrench className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Técnicas Modernas</h3>
                    <p className="text-gray-600">Adhesivos profesionales y métodos avanzados</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Garantía de Servicio</h3>
                    <p className="text-gray-600">6 meses de garantía en todos nuestros arreglos</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl p-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Tipos de Arreglos Express</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Fijación de Grietas</h4>
                      <p className="text-gray-600 text-sm">Grietas pequeñas y medianas</p>
                    </div>
                    <span className="text-2xl font-bold text-orange-600">$25.000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Repegado de Astillas</h4>
                      <p className="text-gray-600 text-sm">Piezas pequeñas desprendidas</p>
                    </div>
                    <span className="text-2xl font-bold text-orange-600">$35.000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Reparación de Asas</h4>
                      <p className="text-gray-600 text-sm">Tazas, jarras y ollas</p>
                    </div>
                    <span className="text-2xl font-bold text-orange-600">$45.000</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-gray-900">Pulido y Brillo</h4>
                      <p className="text-gray-600 text-sm">Restauración de superficie</p>
                    </div>
                    <span className="text-2xl font-bold text-orange-600">$30.000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Fix */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              ¿Qué tipo de
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                {" "}daños arreglamos?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Especialistas en reparaciones menores con resultados profesionales
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                <Hammer className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Grietas y Fisuras</h3>
              <p className="text-gray-600 mb-4">Reparamos grietas pequeñas y medianas con adhesivos transparentes de alta resistencia</p>
              <div className="flex items-center gap-2">
                <span className="text-orange-600 font-bold">$25.000</span>
                <span className="text-gray-500 text-sm">48h</span>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Astillas y Fragmentos</h3>
              <p className="text-gray-600 mb-4">Repegamos piezas pequeñas desprendidas con uniones casi invisibles</p>
              <div className="flex items-center gap-2">
                <span className="text-orange-600 font-bold">$35.000</span>
                <span className="text-gray-500 text-sm">48h</span>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Asas y Mangos</h3>
              <p className="text-gray-600 mb-4">Reparamos y reforzamos asas rotas de tazas, jarras y ollas</p>
              <div className="flex items-center gap-2">
                <span className="text-orange-600 font-bold">$45.000</span>
                <span className="text-gray-500 text-sm">72h</span>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Desgaste Superficial</h3>
              <p className="text-gray-600 mb-4">Restauramos brillo y eliminamos rayones superficiales</p>
              <div className="flex items-center gap-2">
                <span className="text-orange-600 font-bold">$30.000</span>
                <span className="text-gray-500 text-sm">24h</span>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pequeños Agujeros</h3>
              <p className="text-gray-600 mb-4">Rellenamos perforaciones pequeñas con material resistente</p>
              <div className="flex items-center gap-2">
                <span className="text-orange-600 font-bold">$20.000</span>
                <span className="text-gray-500 text-sm">24h</span>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center text-white mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Impermeabilización</h3>
              <p className="text-gray-600 mb-4">Aplicamos selladores para proteger contra humedad</p>
              <div className="flex items-center gap-2">
                <span className="text-orange-600 font-bold">$15.000</span>
                <span className="text-gray-500 text-sm">12h</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proceso de
              <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                {" "}arreglo express
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple, rápido y efectivo - tu pieza como nueva en 4 pasos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Envío de Fotos</h3>
              <p className="text-gray-600 text-sm">Nos envías imágenes del daño</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Cotización</h3>
              <p className="text-gray-600 text-sm">Presupuesto en 2 horas</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Reparación</h3>
              <p className="text-gray-600 text-sm">Arreglo profesional</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Entrega</h3>
              <p className="text-gray-600 text-sm">Retiro o envío seguro</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-900 to-red-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Tu pieza favorita está dañada?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            No esperes más. Envíanos una foto y te daremos una cotización gratuita en menos de 2 horas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-orange-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center">
              Enviar foto para cotización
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
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Volver a servicios</span>
        </Link>
      </section>
    </div>
  )
}
