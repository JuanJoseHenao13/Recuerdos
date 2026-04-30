'use client'

import { useState, useEffect } from 'react'
import { Plus, Trash2, Upload, Image as ImageIcon, Save, X, Moon, Sun } from 'lucide-react'
import { useAppNotifications } from '@/hooks/useNotifications'
import { useTheme } from '@/contexts/ThemeContext'

interface Transformacion {
  id: string
  title: string
  description: string
  price: number
  beforeImage: string
  afterImage: string
  rating: number
}

export default function TransformacionesPage() {
  const { showSuccess, showError } = useAppNotifications()
  const { theme, toggleTheme } = useTheme()
  const [transformaciones, setTransformaciones] = useState<Transformacion[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    beforeImage: '',
    afterImage: '',
    rating: 5
  })
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    fetchTransformaciones()
  }, [])

  const fetchTransformaciones = async () => {
    try {
      const response = await fetch('/api/transformaciones')
      const data = await response.json()
      if (data.success) {
        setTransformaciones(data.transformaciones)
      }
    } catch (error) {
      console.error('Error fetching transformaciones:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (file: File, type: 'before' | 'after') => {
    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('type', type)

    try {
      const response = await fetch('/api/transformaciones/upload', {
        method: 'POST',
        body: formData
      })
      const data = await response.json()
      
      if (data.success) {
        setFormData(prev => ({
          ...prev,
          [type === 'before' ? 'beforeImage' : 'afterImage']: data.imageUrl
        }))
        showSuccess('Imagen subida', 'La imagen se ha subido correctamente')
      } else {
        showError('Error', 'No se pudo subir la imagen')
      }
    } catch (error) {
      showError('Error', 'No se pudo subir la imagen')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.beforeImage || !formData.afterImage) {
      showError('Error', 'Debes subir ambas imágenes (antes y después)')
      return
    }

    try {
      const response = await fetch('/api/transformaciones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          price: parseFloat(formData.price),
          beforeImage: formData.beforeImage,
          afterImage: formData.afterImage,
          rating: formData.rating
        })
      })

      const data = await response.json()
      
      if (data.success) {
        showSuccess('Transformación agregada', 'Se ha agregado la nueva transformación')
        setFormData({
          title: '',
          description: '',
          price: '',
          beforeImage: '',
          afterImage: '',
          rating: 5
        })
        setShowForm(false)
        fetchTransformaciones()
      } else {
        showError('Error', 'No se pudo agregar la transformación')
      }
    } catch (error) {
      showError('Error', 'No se pudo agregar la transformación')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta transformación?')) return

    try {
      const response = await fetch(`/api/transformaciones/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()
      
      if (data.success) {
        showSuccess('Transformación eliminada', 'Se ha eliminado la transformación')
        fetchTransformaciones()
      } else {
        showError('Error', 'No se pudo eliminar la transformación')
      }
    } catch (error) {
      showError('Error', 'No se pudo eliminar la transformación')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header con botón de tema */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                Gestión de Transformaciones
              </h1>
              <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
                Administra tu galería de transformaciones de cerámica
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-300"
                title={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => setShowForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 dark:bg-purple-700 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-800 transition-colors duration-300"
              >
                <Plus className="w-5 h-5" />
                Agregar Transformación
              </button>
            </div>
          </div>
        </div>

      {/* Formulario */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Nueva Transformación
                </h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Título
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Ej: Plato Colonial #1"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Ej: Reparación de fracturas múltiples"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Precio
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="95000"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Imagen ANTES
                    </label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
                      {formData.beforeImage ? (
                        <div className="relative">
                          <img
                            src={formData.beforeImage}
                            alt="Antes"
                            className="w-full h-32 object-cover rounded"
                          />
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, beforeImage: '' }))}
                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            Subir imagen ANTES
                          </p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) handleImageUpload(file, 'before')
                            }}
                            className="hidden"
                            id="before-upload"
                          />
                          <label
                            htmlFor="before-upload"
                            className="cursor-pointer inline-flex items-center gap-2 px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                          >
                            <ImageIcon className="w-4 h-4" />
                            ANTES
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Imagen DESPUÉS
                    </label>
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4">
                      {formData.afterImage ? (
                        <div className="relative">
                          <img
                            src={formData.afterImage}
                            alt="Después"
                            className="w-full h-32 object-cover rounded"
                          />
                          <button
                            type="button"
                            onClick={() => setFormData(prev => ({ ...prev, afterImage: '' }))}
                            className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="text-center">
                          <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                            Subir imagen DESPUÉS
                          </p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) handleImageUpload(file, 'after')
                            }}
                            className="hidden"
                            id="after-upload"
                          />
                          <label
                            htmlFor="after-upload"
                            className="cursor-pointer inline-flex items-center gap-2 px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
                          >
                            <ImageIcon className="w-4 h-4" />
                            DESPUÉS
                          </label>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    {uploading ? 'Subiendo...' : 'Guardar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Lista de Transformaciones */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {transformaciones.map((transformacion) => (
          <div key={transformacion.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="grid grid-cols-2">
              <div className="relative">
                <img
                  src={transformacion.beforeImage}
                  alt="Antes"
                  className="w-full h-32 object-cover"
                />
                <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                  ANTES
                </div>
              </div>
              <div className="relative">
                <img
                  src={transformacion.afterImage}
                  alt="Después"
                  className="w-full h-32 object-cover"
                />
                <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
                  DESPUÉS
                </div>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                {transformacion.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {transformacion.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-blue-600 dark:text-blue-400 font-bold transition-colors duration-300">
                  ${transformacion.price.toLocaleString()}
                </span>
                <button
                  onClick={() => handleDelete(transformacion.id)}
                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {transformaciones.length === 0 && (
        <div className="text-center py-12">
          <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600 transition-colors duration-300" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2 transition-colors duration-300">
            No hay transformaciones
          </h3>
          <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
            Agrega tu primera transformación usando el botón de arriba
          </p>
        </div>
      )}
      </div>
    </div>
  )
}
