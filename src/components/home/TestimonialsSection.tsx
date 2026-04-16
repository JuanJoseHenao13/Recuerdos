'use client'

import { Star, Quote } from 'lucide-react'

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: "María González",
      role: "Cliente VIP",
      content: "¡Increíble! Transformaron la foto de mi abuela en una placa cerámica preciosa. Cada vez que la miro, siento que ella está aquí conmigo. El detalle y el cariño que pusieron es inigualable.",
      rating: 5,
      image: "/api/placeholder/80/80",
      gradient: "from-pink-400 to-rose-500"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      role: "Artista",
      content: "Como artista, valoro la calidad y el detalle. Las piezas que crearon para mi exposición superaron todas mis expectativas. Mis clientes quedaron maravillados con la técnica y el acabado.",
      rating: 5,
      image: "/api/placeholder/80/80",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      id: 3,
      name: "Laura Martínez",
      role: "Emprendedora",
      content: "Pedí 50 tazas personalizadas para mi empresa y el resultado fue espectacular. Todos mis clientes preguntan dónde las compré. ¡Definitivamente volveré a pedir más!",
      rating: 5,
      image: "/api/placeholder/80/80",
      gradient: "from-purple-400 to-indigo-500"
    },
    {
      id: 4,
      name: "Diego Herrera",
      role: " Fotógrafo",
      content: "Restauraron una pieza de cerámica rota que tenía un valor incalculable para mí. No solo la repararon, sino que la dejaron como nueva. Su trabajo es verdadero arte.",
      rating: 5,
      image: "/api/placeholder/80/80",
      gradient: "from-orange-400 to-red-500"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Quote className="w-12 h-12 text-purple-600 mx-auto mb-4" />
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Historias que
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}inspiran
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Las palabras de nuestros clientes son el mejor testimonio de nuestro compromiso 
            con la calidad y el servicio excepcional.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 p-6"
            >
              {/* Quote Icon */}
              <div className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity`}>
                <Quote className="w-4 h-4 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 leading-relaxed text-sm">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-semibold`}>
                  {testimonial.name.charAt(0)}
                </div>
                
                {/* Info */}
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">4.9/5</div>
            <div className="text-gray-600 text-sm">Calificación promedio</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600 mb-2">2,500+</div>
            <div className="text-gray-600 text-sm">Clientes felices</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
            <div className="text-gray-600 text-sm">Satisfacción garantizada</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-600 mb-2">5+</div>
            <div className="text-gray-600 text-sm">Años de experiencia</div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
            <span>Únete a nuestra familia de clientes</span>
          </button>
        </div>
      </div>
    </section>
  )
}
