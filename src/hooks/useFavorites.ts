'use client'

import { useState, useEffect, useCallback } from 'react'

interface FavoriteItem {
  id: string
  type: 'gallery' | 'service' | 'testimonial'
  title: string
  imageUrl?: string
  price?: number | string
  category?: string
  addedAt: string
}

interface UseFavoritesReturn {
  favorites: FavoriteItem[]
  isFavorite: (id: string, type: string) => boolean
  addToFavorites: (item: Omit<FavoriteItem, 'addedAt'>) => void
  removeFromFavorites: (id: string, type: string) => void
  toggleFavorite: (item: Omit<FavoriteItem, 'addedAt'>) => void
  clearFavorites: () => void
  getFavoritesByType: (type: FavoriteItem['type']) => FavoriteItem[]
  shareFavorites: () => string
  importFavorites: (data: string) => boolean
  favoriteCount: number
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])

  // Cargar favoritos desde localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('favorites')
      if (stored) {
        const parsed = JSON.parse(stored)
        setFavorites(parsed)
      }
    } catch (error) {
      console.error('Error loading favorites:', error)
    }
  }, [])

  // Guardar favoritos en localStorage
  useEffect(() => {
    try {
      localStorage.setItem('favorites', JSON.stringify(favorites))
    } catch (error) {
      console.error('Error saving favorites:', error)
    }
  }, [favorites])

  // Verificar si un item es favorito
  const isFavorite = useCallback((id: string, type: string) => {
    return favorites.some(fav => fav.id === id && fav.type === type)
  }, [favorites])

  // Agregar a favoritos
  const addToFavorites = useCallback((item: Omit<FavoriteItem, 'addedAt'>) => {
    setFavorites(prev => {
      // Evitar duplicados
      if (prev.some(fav => fav.id === item.id && fav.type === item.type)) {
        return prev
      }
      
      return [...prev, { ...item, addedAt: new Date().toISOString() }]
    })
  }, [])

  // Eliminar de favoritos
  const removeFromFavorites = useCallback((id: string, type: string) => {
    setFavorites(prev => prev.filter(fav => !(fav.id === id && fav.type === type)))
  }, [])

  // Toggle favorito
  const toggleFavorite = useCallback((item: Omit<FavoriteItem, 'addedAt'>) => {
    if (isFavorite(item.id, item.type)) {
      removeFromFavorites(item.id, item.type)
    } else {
      addToFavorites(item)
    }
  }, [isFavorite, addToFavorites, removeFromFavorites])

  // Limpiar todos los favoritos
  const clearFavorites = useCallback(() => {
    setFavorites([])
  }, [])

  // Obtener favoritos por tipo
  const getFavoritesByType = useCallback((type: FavoriteItem['type']) => {
    return favorites.filter(fav => fav.type === type)
  }, [favorites])

  // Compartir favoritos
  const shareFavorites = useCallback(() => {
    const shareData = {
      items: favorites,
      sharedAt: new Date().toISOString(),
      version: '1.0'
    }
    
    return btoa(JSON.stringify(shareData))
  }, [favorites])

  // Importar favoritos
  const importFavorites = useCallback((data: string) => {
    try {
      const decoded = atob(data)
      const parsed = JSON.parse(decoded)
      
      if (parsed.items && Array.isArray(parsed.items)) {
        setFavorites(prev => {
          // Combinar favoritos existentes con importados, evitando duplicados
          const combined = [...prev]
          parsed.items.forEach((item: FavoriteItem) => {
            if (!combined.some(fav => fav.id === item.id && fav.type === item.type)) {
              combined.push(item)
            }
          })
          return combined
        })
        return true
      }
      return false
    } catch (error) {
      console.error('Error importing favorites:', error)
      return false
    }
  }, [])

  return {
    favorites,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
    toggleFavorite,
    clearFavorites,
    getFavoritesByType,
    shareFavorites,
    importFavorites,
    favoriteCount: favorites.length
  }
}

// Hook para comparador de items
export function useCompareItems() {
  const [compareItems, setCompareItems] = useState<FavoriteItem[]>([])
  const maxCompareItems = 3

  const addToCompare = useCallback((item: FavoriteItem) => {
    setCompareItems(prev => {
      // Evitar duplicados
      if (prev.some(comp => comp.id === item.id && comp.type === item.type)) {
        return prev
      }
      
      // Limitar a maxCompareItems
      if (prev.length >= maxCompareItems) {
        return [...prev.slice(1), item]
      }
      
      return [...prev, item]
    })
  }, [])

  const removeFromCompare = useCallback((id: string, type: string) => {
    setCompareItems(prev => prev.filter(item => !(item.id === id && item.type === type)))
  }, [])

  const clearCompare = useCallback(() => {
    setCompareItems([])
  }, [])

  const isInCompare = useCallback((id: string, type: string) => {
    return compareItems.some(item => item.id === id && item.type === type)
  }, [compareItems])

  return {
    compareItems,
    addToCompare,
    removeFromCompare,
    clearCompare,
    isInCompare,
    canAddMore: compareItems.length < maxCompareItems,
    maxItems: maxCompareItems
  }
}
