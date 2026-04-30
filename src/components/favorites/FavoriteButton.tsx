'use client'

import { useState } from 'react'
import { Heart, Share2, Download, Upload, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useFavorites } from '@/hooks/useFavorites'

interface FavoriteButtonProps {
  item: {
    id: string
    type: 'gallery' | 'service' | 'testimonial'
    title: string
    imageUrl?: string
    price?: number | string
    category?: string
  }
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
}

export function FavoriteButton({ 
  item, 
  className = '', 
  size = 'md', 
  showCount = false 
}: FavoriteButtonProps) {
  const { 
    isFavorite, 
    toggleFavorite, 
    favoriteCount,
    shareFavorites,
    importFavorites 
  } = useFavorites()
  
  const [showMenu, setShowMenu] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleToggle = () => {
    setIsAnimating(true)
    toggleFavorite(item)
    setTimeout(() => setIsAnimating(false), 300)
  }

  const handleShare = () => {
    const shareData = shareFavorites()
    if (navigator.share) {
      navigator.share({
        title: 'Mis Favoritos - Tus Recuerdos Cerámica',
        text: 'Mira mis piezas favoritas de cerámica restaurada',
        url: window.location.origin + '/favoritos?data=' + shareData
      })
    } else {
      // Fallback: copiar al portapapeles
      navigator.clipboard.writeText(
        window.location.origin + '/favoritos?data=' + shareData
      )
    }
    setShowMenu(false)
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const data = e.target?.result as string
          importFavorites(data)
        }
        reader.readAsText(file)
      }
    }
    input.click()
    setShowMenu(false)
  }

  const handleExport = () => {
    const data = shareFavorites()
    const blob = new Blob([atob(data)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'favorites.json'
    a.click()
    URL.revokeObjectURL(url)
    setShowMenu(false)
  }

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  return (
    <div className={`relative ${className}`}>
      {/* Botón principal */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToggle}
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-all duration-300 ${
          isFavorite(item.id, item.type)
            ? 'bg-red-500 text-white shadow-lg shadow-red-500/25'
            : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 hover:border-red-300'
        }`}
      >
        <Heart 
          className={`${iconSizes[size]} ${isAnimating ? 'animate-pulse' : ''} ${
            isFavorite(item.id, item.type) ? 'fill-current' : ''
          }`} 
        />
      </motion.button>

      {/* Contador */}
      {showCount && favoriteCount > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold"
        >
          {favoriteCount}
        </motion.div>
      )}

      {/* Menú de opciones */}
      {showMenu && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="absolute bottom-full right-0 mb-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
        >
          <button
            onClick={handleShare}
            className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-sm"
          >
            <Share2 className="w-4 h-4" />
            Compartir favoritos
          </button>
          <button
            onClick={handleExport}
            className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-sm"
          >
            <Download className="w-4 h-4" />
            Exportar favoritos
          </button>
          <button
            onClick={handleImport}
            className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 text-sm"
          >
            <Upload className="w-4 h-4" />
            Importar favoritos
          </button>
        </motion.div>
      )}

      {/* Botón para abrir menú */}
      {favoriteCount > 0 && (
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="absolute -top-1 -left-1 bg-purple-500 text-white rounded-full p-1 hover:bg-purple-600 transition-colors"
        >
          <Share2 className="w-3 h-3" />
        </button>
      )}
    </div>
  )
}

// Componente para lista de favoritos
interface FavoritesListProps {
  className?: string
  showActions?: boolean
}

export function FavoritesList({ className = '', showActions = true }: FavoritesListProps) {
  const { favorites, removeFromFavorites, clearFavorites, getFavoritesByType } = useFavorites()
  
  const [activeTab, setActiveTab] = useState<'all' | 'gallery' | 'service' | 'testimonial'>('all')
  
  const filteredFavorites = activeTab === 'all' 
    ? favorites 
    : getFavoritesByType(activeTab)

  const tabs = [
    { id: 'all', label: 'Todos', count: favorites.length },
    { id: 'gallery', label: 'Galería', count: getFavoritesByType('gallery').length },
    { id: 'service', label: 'Servicios', count: getFavoritesByType('service').length },
    { id: 'testimonial', label: 'Testimonios', count: getFavoritesByType('testimonial').length }
  ]

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Mis Favoritos
          </h2>
          {favorites.length > 0 && showActions && (
            <button
              onClick={clearFavorites}
              className="text-red-600 hover:text-red-700 flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Limpiar todo
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-2 bg-white/20 px-2 py-0.5 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de favoritos */}
      <div className="p-6">
        {filteredFavorites.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">
              No tienes favoritos guardados
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
              Agrega tus piezas favoritas para verlas aquí
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFavorites.map((item, index) => (
              <motion.div
                key={`${item.id}-${item.type}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex gap-4">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    {item.category && (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.category}
                      </p>
                    )}
                    {item.price && (
                      <p className="text-sm font-medium text-purple-600 dark:text-purple-400">
                        ${typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
                      </p>
                    )}
                  </div>
                </div>
                {showActions && (
                  <button
                    onClick={() => removeFromFavorites(item.id, item.type)}
                    className="mt-3 w-full py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-sm"
                  >
                    Eliminar
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
