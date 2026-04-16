'use client'

import { ArrowRight, Heart, Eye, ShoppingCart, Filter, Search, Star, Camera } from 'lucide-react'
import Link from 'next/link'

export default function GaleriaPage() {
  const categories = ["Todas", "Pintar desde 0", "Restauración", "Arreglos", "Decoración", "Regalos"]
  const products = [
    {
      id: 1,
      title: "Taza Personalizada Familiar",
      category: "Pintar desde 0",
      price: "$95.000",
      likes: 234,
      views: 1200,
      rating: 5,
      gradient: "from-pink-400 to-rose-500"
    },
    {
      id: 2,
      title: "Plato Colonial Restaurado",
      category: "Restauración",
      price: "$120.000",
      likes: 189,
      views: 890,
      rating: 5,
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      id: 3,
      title: "Jarrón Único Artesanal",
      category: "Pintar desde 0",
      price: "$180.000",
      likes: 312,
      views: 1560,
      rating: 5,
      gradient: "from-purple-400 to-indigo-500"
    },
    {
      id: 4,
      title: "Set de Tazas Corporativo",
      category: "Regalos",
      price: "$156.000",
      likes: 278,
      views: 1340,
      rating: 5,
      gradient: "from-orange-400 to-red-500"
    },
    {
      id: 5,
      title: "Cuadro Cerámico Abstracto",
      category: "Decoración",
      price: "$234.000",
      likes: 423,
      views: 2100,
      rating: 5,
      gradient: "from-green-400 to-emerald-500"
    },
    {
      id: 6,
      title: "Bowl Decorativo Reparado",
      category: "Arreglos",
      price: "$45.000",
      likes: 167,
      views: 780,
      rating: 4,
      gradient: "from-yellow-400 to-amber-500"
    },
    {
      id: 7,
      title: "Vasos Personalizados Boda",
      category: "Regalos",
      price: "$85.000",
      likes: 298,
      views: 1450,
      rating: 5,
      gradient: "from-pink-400 to-purple-500"
    },
    {
      id: 8,
      title: "Fuente Cerámica Restaurada",
      category: "Restauración",
      price: "$95.000",
      likes: 156,
      views: 670,
      rating: 5,
      gradient: "from-blue-400 to-indigo-500"
    },
    {
      id: 9,
      title: "Plato Decorativo Minimalista",
      category: "Decoración",
      price: "$78.000",
      likes: 234,
      views: 1120,
      rating: 4,
      gradient: "from-gray-400 to-slate-500"
    }
  ]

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
          <div className="inline-flex p-4 bg-white/10 backdrop-blur-sm rounded-full mb-8">
            <Camera className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Galería de
            <span className="block bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
              {" "}obras maestras
            </span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Explora nuestra colección de piezas únicas. Cada obra cuenta una historia 
            de transformación, creatividad y maestría artesanal.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 text-center">
              Solicitar mi obra personalizada
            </Link>
            <Link href="/sobre-nosotros" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300 text-center">
              Ver proceso de creación
            </Link>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 px-4 bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar obras..."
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
                <option>Más populares</option>
                <option>Más nuevos</option>
                <option>Precio: Menor a mayor</option>
                <option>Precio: Mayor a menor</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden"
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                  {/* Placeholder gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${product.gradient}`}></div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                  
                  {/* Quick Actions */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <Heart className="w-4 h-4 text-gray-700" />
                    </button>
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <Eye className="w-4 h-4 text-gray-700" />
                    </button>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                      {product.category}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      <span>Añadir al carrito</span>
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 group-hover:bg-clip-text transition-all duration-300">
                    {product.title}
                  </h3>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-gray-900">{product.price}</span>
                    <div className="flex items-center gap-3 text-gray-500 text-sm">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{product.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{product.views}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-4 h-4 rounded-full ${
                          i < product.rating ? "bg-gradient-to-r from-yellow-400 to-orange-500" : "bg-gray-200"
                        }`}
                      ></div>
                    ))}
                    <span className="text-sm text-gray-600 ml-2">({product.rating}.0)</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Load More */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
            <span>Cargar más obras</span>
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900 to-pink-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Lista para tener tu propia obra maestra?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Cada pieza en nuestra galería puede inspirar tu creación personalizada. 
            Contáctanos y creemos algo único juntos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center">
              Comenzar mi diseño personalizado
            </Link>
            <a href="tel:+573043880186" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 text-center">
              +57 304 388 0186
            </a>
          </div>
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
