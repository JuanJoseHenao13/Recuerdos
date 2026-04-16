'use client'

import { ArrowRight, Calendar, Clock, User, Heart, MessageCircle, Share2, Search, Filter, Star } from 'lucide-react'
import Link from 'next/link'

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: "El Arte de Restaurar Cerámica: Técnicas Milenarias",
      excerpt: "Descubre cómo las técnicas antiguas se combinan con la tecnología moderna para devolver la vida a piezas históricas.",
      author: "María González",
      date: "15 de Marzo, 2026",
      readTime: "8 min",
      category: "Técnicas",
      image: "gradient-1",
      likes: 234,
      comments: 45,
      gradient: "from-purple-400 to-pink-500"
    },
    {
      id: 2,
      title: "5 Tips para Cuidar tus Piezas Cerámicas",
      excerpt: "Aprende los secretos para mantener tus obras de cerámica en perfectas condiciones por generaciones.",
      author: "Carlos Rodríguez",
      date: "10 de Marzo, 2026",
      readTime: "5 min",
      category: "Consejos",
      image: "gradient-2",
      likes: 189,
      comments: 32,
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      id: 3,
      title: "La Historia Detrás de Cada Pieza",
      excerpt: "Cada objeto cerámico cuenta una historia única. Conoce algunas de las historias más emotivas que hemos restaurado.",
      author: "Laura Martínez",
      date: "5 de Marzo, 2026",
      readTime: "12 min",
      category: "Historias",
      image: "gradient-3",
      likes: 312,
      comments: 67,
      gradient: "from-pink-400 to-rose-500"
    },
    {
      id: 4,
      title: "Tendencias 2026: Cerámica Moderna",
      excerpt: "Explora las últimas tendencias en diseño cerámico y cómo estamos incorporándolas en nuestras obras.",
      author: "Diego Herrera",
      date: "28 de Febrero, 2026",
      readTime: "6 min",
      category: "Tendencias",
      image: "gradient-4",
      likes: 278,
      comments: 41,
      gradient: "from-orange-400 to-red-500"
    },
    {
      id: 5,
      title: "El Proceso Creativo: De la Idea a la Obra",
      excerpt: "Un recorrido completo por nuestro proceso creativo, desde el concepto inicial hasta la pieza final.",
      author: "María González",
      date: "20 de Febrero, 2026",
      readTime: "10 min",
      category: "Proceso",
      image: "gradient-5",
      likes: 423,
      comments: 89,
      gradient: "from-green-400 to-emerald-500"
    },
    {
      id: 6,
      title: "Materiales Premium: La Diferencia está en los Detalles",
      excerpt: "Conoce los materiales de alta calidad que usamos y por qué hacen la diferencia en cada obra.",
      author: "Carlos Rodríguez",
      date: "15 de Febrero, 2026",
      readTime: "7 min",
      category: "Materiales",
      image: "gradient-6",
      likes: 167,
      comments: 28,
      gradient: "from-yellow-400 to-amber-500"
    }
  ]

  const categories = ["Todas", "Técnicas", "Consejos", "Historias", "Tendencias", "Proceso", "Materiales"]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Blog de
            <span className="block bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
              {" "}Tus Recuerdos
            </span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Descubre el fascinante mundo de la cerámica, técnicas artesanales, 
            historias emotivas y consejos de expertos para preservar tus tesoros.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Suscribirse al blog
            </button>
            <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300">
              Explorar categorías
            </button>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 px-4 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar artículos..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 transition-colors"
              />
            </div>
            
            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                    category === "Todas"
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            {/* Sort */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-purple-500">
                <option>Más recientes</option>
                <option>Más populares</option>
                <option>Más leídos</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient}`}></div>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Engagement */}
                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                    
                    <button className="text-purple-600 font-medium hover:text-purple-700 transition-colors group-hover:gap-2 flex items-center gap-1">
                      <span>Leer más</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¿No te quieres perder nada?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Suscríbete a nuestro blog y recibe artículos exclusivos, 
            consejos de expertos y las últimas tendencias en cerámica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu email"
              className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-purple-500"
            />
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
              Suscribirse
            </button>
          </div>
        </div>
      </section>

      {/* Load More */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
            <span>Cargar más artículos</span>
          </button>
        </div>
      </section>

      {/* Back Navigation */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link 
            href="/"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            <ArrowRight className="w-5 h-5 rotate-180 relative z-10" />
            <span className="relative z-10">Volver al inicio</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
