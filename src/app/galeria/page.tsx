'use client'

import { useState, useEffect } from 'react'
import { Search, Filter, Heart, Eye, Calendar, Tag, ShoppingCart, Info, Star, Camera } from 'lucide-react'
import PremiumSkeleton from '@/components/ui/PremiumSkeleton'
import { useAppNotifications } from '@/hooks/useNotifications'

interface Imagen {
  id: number
  title: string
  imageUrl: string
  category: string | null
  description: string | null
  price: number | string
  createdAt: string
}

interface Transformacion {
  id: string
  title: string
  description: string
  price: number
  beforeImage: string
  afterImage: string
  rating: number
}

export default function GaleriaPage() {
  const [imagenes, setImagenes] = useState<Imagen[]>([])
  const [filteredImagenes, setFilteredImagenes] = useState<Imagen[]>([])
  const [transformaciones, setTransformaciones] = useState<Transformacion[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('todas')
  const [categories, setCategories] = useState<string[]>([])
  const [selectedImage, setSelectedImage] = useState<Imagen | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [activeTab, setActiveTab] = useState<'galeria' | 'transformaciones'>('galeria')
  const { showSuccess, showInfo, showError } = useAppNotifications()

  useEffect(() => {
    const fetchImagenes = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/gallery')
        const data = await response.json()
        
        if (data.success) {
          setImagenes(data.data)
          setFilteredImagenes(data.data)
          
          // Extraer categorías únicas
          const categoriasUnicas = ['todas', ...new Set(data.data.map((img: Imagen) => img.category).filter(Boolean) as string[])]
          setCategories(categoriasUnicas)
        }
      } catch (error) {
        console.error('Error al cargar imágenes:', error)
      }
    }

    const fetchTransformaciones = async () => {
      try {
        const response = await fetch('/api/transformaciones')
        const data = await response.json()
        
        if (data.success) {
          setTransformaciones(data.transformaciones)
        }
      } catch (error) {
        console.error('Error al cargar transformaciones:', error)
      }
    }

    fetchImagenes()
    fetchTransformaciones()
    setLoading(false)
  }, [])

  useEffect(() => {
    let filtered = imagenes

    // Filtrar por categoría
    if (selectedCategory !== 'todas') {
      filtered = filtered.filter(img => img.category === selectedCategory)
    }

    // Filtrar por término de búsqueda
    if (searchTerm) {
      filtered = filtered.filter(img =>
        img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredImagenes(filtered)
  }, [imagenes, searchTerm, selectedCategory])

  const handleAddToFavorites = (imagen: Imagen) => {
    showSuccess('Añadido a Favoritos', `${imagen.title} ha sido añadido a tus favoritos`)
  }

  const handleBuy = (imagen: Imagen) => {
    showInfo('Proceso de Compra', `Iniciando proceso de compra para: ${imagen.title}`)
    setShowModal(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center">
        <PremiumSkeleton />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-96 h-96 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-grid-purple-100/30 bg-grid-16"></div>
      </div>

      {/* Header */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-6 py-3 mb-8 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md rounded-full border border-cyan-400/30 shadow-lg">
              <div className="w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse"></div>
              <span className="text-white text-sm font-semibold">Galería de Obras Premium</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                Nuestra
              </span>
              <span className="block bg-gradient-to-r from-pink-400 via-red-400 to-yellow-400 bg-clip-text text-transparent">
                Colección Exclusiva
              </span>
            </h1>
            
            <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed">
              Descubre obras maestras de restauración cerámica. 
              Cada pieza es única, con historia y arte transformados en experiencias visuales inolvidables.
            </p>
            
            {/* Tabs */}
            <div className="flex justify-center mb-8">
              <div className="inline-flex bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
                <button
                  onClick={() => setActiveTab('galeria')}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeTab === 'galeria'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    Galería
                  </div>
                </button>
                <button
                  onClick={() => setActiveTab('transformaciones')}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    activeTab === 'transformaciones'
                      ? 'bg-gradient-to-r from-pink-500 to-red-500 text-white shadow-lg'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    Antes y Después
                  </div>
                </button>
              </div>
            </div>
            
            {/* Search and Filter - Solo mostrar en tab de galería */}
            {activeTab === 'galeria' && (
              <div className="flex flex-col sm:flex-row gap-4 max-w-4xl mx-auto">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar obras..."
                    value={searchTerm}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  />
                </div>

                {/* Category Filter */}
                <div className="relative">
                  <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedCategory(e.target.value)}
                    className="pl-12 pr-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all appearance-none cursor-pointer"
                  >
                    {categories.map(category => (
                      <option key={category} value={category} className="bg-gray-800 text-white">
                        {category === 'todas' ? 'Todas las categorías' : category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 pb-12">
          {activeTab === 'galeria' ? (
            <>
              {filteredImagenes.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-32 h-32 bg-gray-700/50 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                    <Search className="w-12 h-12 text-gray-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">No se encontraron obras</h3>
                  <p className="text-white/60">
                    Intenta con otros términos de búsqueda o categorías
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredImagenes.map((imagen, index) => (
                    <div 
                      key={imagen.id}
                      className="group relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 hover:border-cyan-400/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {/* Glow Effect */}
                      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                      
                      {/* Image Container */}
                      <div className="relative aspect-square overflow-hidden rounded-2xl">
                        <img
                          src={imagen.imageUrl}
                          alt={imagen.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        
                        {/* Category Badge */}
                        {imagen.category && (
                          <div className="absolute top-4 left-4">
                            <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-purple-500/90 to-pink-500/90 backdrop-blur-md rounded-full border border-purple-400/30">
                              <Tag className="w-3 h-3 text-purple-300" />
                              <span className="text-xs text-purple-300 font-medium">{imagen.category}</span>
                            </div>
                          </div>
                        )}
                        
                        {/* Price Badge */}
                        <div className="absolute bottom-4 right-4">
                          <div className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-green-500/90 to-emerald-500/90 backdrop-blur-md rounded-full border border-green-400/30">
                            <span className="text-xs text-green-300 font-bold">
                              ${typeof imagen.price === 'number' ? imagen.price.toFixed(2) : parseFloat(imagen.price).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                          {imagen.title}
                        </h3>
                        
                        <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(imagen.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-white/60 text-sm">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                          <span className="text-xs text-yellow-300 font-medium">Disponible</span>
                        </div>
                      </div>
                      
                      {/* Hover Actions */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                        <button
                          onClick={() => {
                            setSelectedImage(imagen)
                            setShowModal(true)
                          }}
                          className="p-3 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all duration-300"
                        >
                          <Eye className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            // Sección de Transformaciones
            <>
              {transformaciones.length === 0 ? (
                <div className="text-center py-20">
                  <div className="w-32 h-32 bg-gray-700/50 rounded-2xl mx-auto mb-6 flex items-center justify-center">
                    <Camera className="w-12 h-12 text-gray-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">No hay transformaciones</h3>
                  <p className="text-white/60 mb-6">
                    El administrador estará agregando pronto ejemplos de antes y después
                  </p>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 opacity-75">
                        <div className="grid grid-cols-2">
                          <div className="aspect-square bg-gradient-to-br from-gray-600 to-gray-700 relative">
                            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                              ANTES
                            </div>
                          </div>
                          <div className="aspect-square bg-gradient-to-br from-pink-600 to-red-600 relative">
                            <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                              DESPUÉS
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-white mb-2">Ejemplo #{i}</h3>
                          <p className="text-white/70 text-sm mb-2">Transformación increíble</p>
                          <div className="flex items-center justify-between">
                            <span className="text-pink-300 font-bold">$95.000</span>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, j) => (
                                <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {transformaciones.map((transformacion) => (
                    <div key={transformacion.id} className="bg-white/10 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/20 hover:border-pink-400/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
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
                        <h3 className="font-bold text-white mb-2">{transformacion.title}</h3>
                        <p className="text-white/70 text-sm mb-2">{transformacion.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-pink-300 font-bold">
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
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal de Detalles */}
      {showModal && selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Header del Modal */}
            <div className="relative p-6 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white pr-8">
                {selectedImage.title}
              </h2>
            </div>
            
            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Imagen */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Imagen</h3>
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    <img
                      src={selectedImage.imageUrl}
                      alt={selectedImage.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Información */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Información</h3>
                    
                    {selectedImage.category && (
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Categoría
                        </label>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"></div>
                          <span className="text-gray-900 dark:text-white font-medium">
                            {selectedImage.category}
                          </span>
                        </div>
                      </div>
                    )}

                    {selectedImage.description && (
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Descripción
                        </label>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {selectedImage.description}
                        </p>
                      </div>
                    )}

                    {selectedImage.price && (
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Precio
                        </label>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                          ${typeof selectedImage.price === 'number' ? selectedImage.price.toFixed(2) : parseFloat(selectedImage.price).toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Footer del Modal */}
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-4">
              <button
                onClick={() => {
                  handleAddToFavorites(selectedImage)
                  setShowModal(false)
                }}
                className="flex-1 sm:flex-none px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-300 font-medium"
              >
                <Heart className="w-5 h-5 mr-2" />
                Añadir a Favoritos
              </button>
              
              <button
                onClick={() => {
                  handleBuy(selectedImage)
                  setShowModal(false)
                }}
                className="flex-1 sm:flex-none px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 font-medium"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Comprar Ahora
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
