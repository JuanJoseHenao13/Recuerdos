'use client'

import { Heart, Eye, ShoppingCart } from 'lucide-react'
import Image from 'next/image'

export default function GallerySection() {
  const products = [
    {
      id: 1,
      title: "Taza Personalizada",
      category: "Regalos",
      price: "$45.000",
      image: "/api/placeholder/400/400",
      likes: 234,
      views: 1200,
      gradient: "from-pink-400 to-rose-500"
    },
    {
      id: 2,
      title: "Plato Familiar",
      category: "Decoración",
      price: "$89.000",
      image: "/api/placeholder/400/400",
      likes: 189,
      views: 890,
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      id: 3,
      title: "Jarrón Único",
      category: "Arte",
      price: "$125.000",
      image: "/api/placeholder/400/400",
      likes: 312,
      views: 1560,
      gradient: "from-purple-400 to-indigo-500"
    },
    {
      id: 4,
      title: "Set de Tazas",
      category: "Regalos",
      price: "$156.000",
      image: "/api/placeholder/400/400",
      likes: 278,
      views: 1340,
      gradient: "from-orange-400 to-red-500"
    },
    {
      id: 5,
      title: "Cuadro Cerámico",
      category: "Decoración",
      price: "$234.000",
      image: "/api/placeholder/400/400",
      likes: 423,
      views: 2100,
      gradient: "from-green-400 to-emerald-500"
    },
    {
      id: 6,
      title: "Bowl Decorativo",
      category: "Arte",
      price: "$98.000",
      image: "/api/placeholder/400/400",
      likes: 167,
      views: 780,
      gradient: "from-yellow-400 to-amber-500"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Galería de
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}obras maestras
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Cada pieza es única, hecha con amor y diseñada para durar toda la vida.
            Explora nuestras creaciones más recientes.
          </p>
          
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4">
            {["Todos", "Regalos", "Decoración", "Arte"].map((category) => (
              <button
                key={category}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  category === "Todos"
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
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
                        i < 4 ? "bg-gradient-to-r from-yellow-400 to-orange-500" : "bg-gray-200"
                      }`}
                    ></div>
                  ))}
                  <span className="text-sm text-gray-600 ml-2">(4.8)</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
            <span>Cargar más obras</span>
          </button>
        </div>
      </div>
    </section>
  )
}
