'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search, Filter, X, ChevronDown, Tag, Calendar, DollarSign } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDebounce } from '@/hooks/usePerformanceOptimization'

interface SearchFilters {
  query: string
  category: string
  minPrice: number
  maxPrice: number
  dateRange: 'all' | 'week' | 'month' | 'year'
  rating: number
  tags: string[]
  sortBy: 'relevance' | 'price-asc' | 'price-desc' | 'date-desc' | 'rating-desc'
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void
  categories?: string[]
  tags?: string[]
  className?: string
  placeholder?: string
}

export function AdvancedSearch({
  onSearch,
  categories = [],
  tags = [],
  className = '',
  placeholder = 'Buscar obras, servicios, técnicas...'
}: AdvancedSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: 'all',
    minPrice: 0,
    maxPrice: 1000000,
    dateRange: 'all',
    rating: 0,
    tags: [],
    sortBy: 'relevance'
  })
  const [showFilters, setShowFilters] = useState(false)
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  // Debounce para la búsqueda
  const debouncedQuery = useDebounce((query: string) => query, 300)(filters.query)

  // Generar sugerencias basadas en el query
  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }

    // Aquí podrías llamar a una API para obtener sugerencias
    const mockSuggestions = [
      'restauración de cerámica',
      'pintura a mano',
      'arreglos de jarrones',
      'técnicas tradicionales',
      'cerámica antigua'
    ].filter(suggestion => 
      suggestion.toLowerCase().includes(debouncedQuery.toLowerCase())
    )

    setSuggestions(mockSuggestions.slice(0, 5))
    setShowSuggestions(true)
  }, [debouncedQuery])

  // Manejar cambios en los filtros
  const handleFilterChange = useCallback((key: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onSearch(newFilters)
  }, [filters, onSearch])

  // Limpiar filtros
  const clearFilters = () => {
    const clearedFilters: SearchFilters = {
      query: '',
      category: 'all',
      minPrice: 0,
      maxPrice: 1000000,
      dateRange: 'all',
      rating: 0,
      tags: [],
      sortBy: 'relevance'
    }
    setFilters(clearedFilters)
    onSearch(clearedFilters)
    setShowSuggestions(false)
  }

  // Agregar/remover tags
  const toggleTag = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag]
    handleFilterChange('tags', newTags)
  }

  // Aplicar sugerencia
  const applySuggestion = (suggestion: string) => {
    handleFilterChange('query', suggestion)
    setShowSuggestions(false)
  }

  const hasActiveFilters = filters.category !== 'all' || 
    filters.minPrice > 0 || 
    filters.maxPrice < 1000000 || 
    filters.dateRange !== 'all' || 
    filters.rating > 0 || 
    filters.tags.length > 0

  return (
    <div className={`relative ${className}`}>
      {/* Barra de búsqueda principal */}
      <div className="relative">
        <div className="flex items-center bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="flex-1 flex items-center">
            <Search className="w-5 h-5 text-gray-400 ml-4" />
            <input
              type="text"
              value={filters.query}
              onChange={(e) => handleFilterChange('query', e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              placeholder={placeholder}
              className="flex-1 px-4 py-3 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none"
            />
          </div>
          
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`px-4 py-3 flex items-center gap-2 transition-colors ${
              hasActiveFilters 
                ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300' 
                : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline">Filtros</span>
            {hasActiveFilters && (
              <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                {[
                  filters.category !== 'all' ? 1 : 0,
                  filters.minPrice > 0 || filters.maxPrice < 1000000 ? 1 : 0,
                  filters.dateRange !== 'all' ? 1 : 0,
                  filters.rating > 0 ? 1 : 0,
                  filters.tags.length
                ].reduce((a, b) => a + b, 0)}
              </span>
            )}
          </button>

          {filters.query && (
            <button
              onClick={() => handleFilterChange('query', '')}
              className="px-3 py-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sugerencias de búsqueda */}
        <AnimatePresence>
          {showSuggestions && suggestions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50"
            >
              {suggestions.map((suggestion, index) => (
                <button
                  key={suggestion}
                  onClick={() => applySuggestion(suggestion)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors flex items-center gap-3"
                >
                  <Search className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-900 dark:text-white">{suggestion}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Panel de filtros avanzados */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Categoría */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Categoría
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="all">Todas las categorías</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rango de precios */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <DollarSign className="w-4 h-4 inline mr-1" />
                  Rango de precios
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value) || 0)}
                    placeholder="Mín"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value) || 1000000)}
                    placeholder="Máx"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Fecha */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Periodo
                </label>
                <select
                  value={filters.dateRange}
                  onChange={(e) => handleFilterChange('dateRange', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="all">Todo el tiempo</option>
                  <option value="week">Última semana</option>
                  <option value="month">Último mes</option>
                  <option value="year">Último año</option>
                </select>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Calificación mínima
                </label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => handleFilterChange('rating', rating === filters.rating ? 0 : rating)}
                      className={`w-8 h-8 rounded-lg border transition-colors ${
                        rating <= filters.rating
                          ? 'border-yellow-400 bg-yellow-50 dark:bg-yellow-900 text-yellow-600'
                          : 'border-gray-300 dark:border-gray-600 text-gray-400'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Tag className="w-4 h-4 inline mr-1" />
                  Etiquetas
                </label>
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 rounded-full text-sm transition-colors ${
                        filters.tags.includes(tag)
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ordenamiento */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ordenar por
                </label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="relevance">Relevancia</option>
                  <option value="price-asc">Precio: Menor a Mayor</option>
                  <option value="price-desc">Precio: Mayor a Menor</option>
                  <option value="date-desc">Más Recientes</option>
                  <option value="rating-desc">Mejor Calificados</option>
                </select>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {hasActiveFilters && (
                  <span>{Object.values(filters).filter(v => 
                    v !== '' && v !== 'all' && v !== 0 && v !== 1000000 && 
                    (!Array.isArray(v) || v.length > 0)
                  ).length} filtros activos</span>
                )}
              </div>
              <div className="flex gap-2">
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                  >
                    Limpiar filtros
                  </button>
                )}
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Aplicar
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
