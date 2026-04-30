'use client'

import { useState, useEffect } from 'react'
import { ArrowRight, Wrench, Hammer, CheckCircle, Star, Shield, Clock, Image, Zap, Award, Camera } from 'lucide-react'
import Link from 'next/link'

interface Transformacion {
  id: string
  title: string
  description: string
  price: number
  beforeImage: string
  afterImage: string
  rating: number
}

export default function RestauracionPage() {
  const [transformaciones, setTransformaciones] = useState<Transformacion[]>([])

  useEffect(() => {
    const cargarTransformaciones = async () => {
      try {
        const respuesta = await fetch('/api/transformaciones')
        if (!respuesta.ok) {
          throw new Error(`HTTP error! status: ${respuesta.status}`)
        }
        const datos = await respuesta.json()
        if (datos.success) {
          setTransformaciones(datos.transformaciones)
        }
      } catch (error) {
        console.error('Error cargando transformaciones:', error)
        // Si hay error, dejamos el array vacío para mostrar los ejemplos estáticos
        setTransformaciones([])
      }
    }
    cargarTransformaciones()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-blue-900 via-cyan-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/servicios" className="text-white/80 hover:text-white transition-colors">
              <ArrowRight className="w-4 h-4 rotate-180 inline mr-2" />
              Servicios
            </Link>
            <span className="text-white/60">/</span>
            <span className="text-white">Restauración</span>
          </div>
          
          <div className="text-center">
            <div className="inline-flex p-4 bg-white/10 backdrop-blur-sm rounded-full mb-8">
              <Wrench className="w-12 h-12 text-white" />
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Devolvemos la vida a
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                tus tesoros
              </span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Especialistas en restauración de cerámica. Recuperamos piezas dañadas con técnicas 
              que preservan su valor histórico y sentimental, devolviéndoles su esplendor original.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contacto" className="bg-gradient-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center">
                Evaluar mi pieza
              </Link>
              <Link href="/galeria" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 text-center">
                Ver antes y después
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
                Nuestro arte de
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  {" "}restaurar
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                La restauración de cerámica es un proceso delicado que combina ciencia, arte y paciencia. 
                Cada pieza tiene su propia historia y nosotros somos los guardianes de su legado.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Técnicas Tradicionales</h3>
                    <p className="text-gray-600">Usamos métodos ancestrales combinados con tecnología moderna</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Reparación Invisible</h3>
                    <p className="text-gray-600">Nuestras uniones son tan precisas que resultan imperceptibles</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Preservación del Valor</h3>
                    <p className="text-gray-600">Mantenemos el valor histórico y sentimental de cada obra</p>
                  </div>
                </div>
              </div>
            </div>
            
                      </div>
        </div>
      </section>

      {/* Before/After */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Transformaciones
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {" "}increíbles
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mira cómo hemos devuelto la vida a piezas que parecían perdidas
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {transformaciones.length > 0 ? (
              transformaciones.map((transformacion) => (
                <div key={transformacion.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="grid grid-cols-2">
                    <div className="aspect-square relative">
                      <img
                        src={transformacion.beforeImage}
                        alt="Antes"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                        ANTES
                      </div>
                    </div>
                    <div className="aspect-square relative">
                      <img
                        src={transformacion.afterImage}
                        alt="Después"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                        DESPUÉS
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2">{transformacion.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{transformacion.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 font-bold">
                        ${transformacion.price.toLocaleString()}
                      </span>
                      <div className="flex items-center gap-1">
                        {[...Array(transformacion.rating)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              // Mostrar ejemplos estáticos si no hay datos
              [1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="grid grid-cols-2">
                    <div className="aspect-square bg-gradient-to-br from-gray-300 to-gray-400 relative">
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                        ANTES
                      </div>
                    </div>
                    <div className="aspect-square bg-gradient-to-br from-blue-400 to-cyan-400 relative">
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                        DESPUÉS
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2">Plato Colonial #{i}</h3>
                    <p className="text-gray-600 text-sm mb-2">Reparación de fracturas múltiples</p>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-600 font-bold">$95.000</span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Proceso de
              <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                {" "}restauración
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada restauración sigue un protocolo riguroso para garantizar resultados perfectos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Evaluación</h3>
              <p className="text-gray-600 text-sm">Análisis de daños y materiales</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Limpieza</h3>
              <p className="text-gray-600 text-sm">Remoción de contaminantes</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Reparación</h3>
              <p className="text-gray-600 text-sm">Unión y reconstrucción</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                4
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Finalización</h3>
              <p className="text-gray-600 text-sm">Pintura y protección</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-900 to-cyan-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Tu pieza cerámica necesita una segunda oportunidad?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Envíanos fotos de tu pieza dañada y te daremos una evaluación gratuita sin compromiso
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center">
              Enviar fotos para evaluación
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
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
          <span>Volver a servicios</span>
        </Link>
      </section>
    </div>
  )
}
