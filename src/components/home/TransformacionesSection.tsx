'use client'

import { useState, useEffect } from 'react'
import { Star, ArrowRight, Image as ImageIcon } from 'lucide-react'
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

export default function TransformacionesSection() {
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
          setTransformaciones(datos.transformaciones.slice(0, 6)) // Mostrar máximo 6
        }
      } catch (error) {
        console.error('Error cargando transformaciones:', error)
        // Si hay error, dejamos el array vacío
      }
    }
    cargarTransformaciones()
  }, [])

  return (
    <section className="py-20 px-4 bg-gradient-to-r from-blue-50 to-cyan-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full"></div>
            <span className="text-blue-600 text-sm font-medium">Transformaciones Reales</span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Antes y
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              {" "}Después
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mira cómo hemos devuelto la vida a piezas que parecían perdidas
          </p>
        </div>

        {transformaciones.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {transformaciones.map((transformacion) => (
              <div key={transformacion.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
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
            ))}
          </div>
        ) : (
          // Mostrar mensaje simple si no hay transformaciones
          <div className="text-center py-12 mb-12">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Próximamente transformaciones
            </h3>
            <p className="text-gray-600">
              El administrador estará agregando pronto ejemplos de nuestro trabajo
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            ¿Tienes una pieza que necesita restauración?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Nuestros expertos pueden devolverle la vida a tus objetos queridos
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              Solicitar Cotización
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              href="/servicios/restauracion"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-blue-600 text-blue-600 font-semibold rounded-full hover:bg-blue-50 transition-all duration-300"
            >
              Ver Más Trabajos
              <ImageIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
