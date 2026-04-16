'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Search, Filter, Image as ImageIcon } from 'lucide-react'
import Link from 'next/link'
import FileUpload from '@/components/ui/FileUpload'

interface ImagenFigura {
  id: number
  nombre: string
  descripcion?: string
  url_imagen: string
  categoria?: string
  precio?: number
  activo: boolean
  createdAt: string
  updatedAt: string
}

export default function ImagenesPage() {
  const [imagenes, setImagenes] = useState<ImagenFigura[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoriaFilter, setCategoriaFilter] = useState('todas')
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingImagen, setEditingImagen] = useState<ImagenFigura | null>(null)
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    url_imagen: '',
    categoria: '',
    precio: ''
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const categorias = [
    'todas',
    'figuras',
    'vasijas',
    'platos',
    'tazas',
    'decorativos',
    'utilitarios'
  ]

  useEffect(() => {
    fetchImagenes()
  }, [currentPage, categoriaFilter, searchTerm])

  const fetchImagenes = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '12',
        categoria: categoriaFilter,
        ...(searchTerm && { search: searchTerm })
      })

      const response = await fetch(`/api/imagenes?${params}`)
      const data = await response.json()

      if (response.ok) {
        setImagenes(data.imagenes || [])
        setTotalPages(data.pagination?.totalPages || 1)
      } else {
        console.error('Error al cargar imágenes:', data.error)
      }
    } catch (error) {
      console.error('Error al cargar imágenes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      // Si hay un archivo seleccionado, subirlo primero
      let imageUrl = formData.url_imagen
      
      if (selectedFile) {
        const formDataUpload = new FormData()
        formDataUpload.append('file', selectedFile)
        
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: formDataUpload
        })
        
        if (uploadResponse.ok) {
          const uploadData = await uploadResponse.json()
          imageUrl = uploadData.url
        } else {
          alert('Error al subir la imagen')
          return
        }
      }
      
      const url = editingImagen 
        ? `/api/imagenes/${editingImagen.id}`
        : '/api/imagenes'
      
      const method = editingImagen ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          url_imagen: imageUrl,
          precio: formData.precio ? parseFloat(formData.precio) : null
        }),
      })

      if (response.ok) {
        await fetchImagenes()
        setIsModalOpen(false)
        resetForm()
      } else {
        const error = await response.json()
        alert(error.error || 'Error al guardar imagen')
      }
    } catch (error) {
      console.error('Error al guardar imagen:', error)
      alert('Error al guardar imagen')
    }
  }

  const handleEdit = (imagen: ImagenFigura) => {
    setEditingImagen(imagen)
    setFormData({
      nombre: imagen.nombre,
      descripcion: imagen.descripcion || '',
      url_imagen: imagen.url_imagen,
      categoria: imagen.categoria || '',
      precio: imagen.precio?.toString() || ''
    })
    setIsModalOpen(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar esta imagen?')) return

    try {
      const response = await fetch(`/api/imagenes/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        await fetchImagenes()
      } else {
        const error = await response.json()
        alert(error.error || 'Error al eliminar imagen')
      }
    } catch (error) {
      console.error('Error al eliminar imagen:', error)
      alert('Error al eliminar imagen')
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      url_imagen: '',
      categoria: '',
      precio: ''
    })
    setEditingImagen(null)
    setSelectedFile(null)
  }

  const openModal = () => {
    resetForm()
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Gestión de Imágenes</h1>
              <p className="text-gray-600 mt-1">Administra las imágenes de figuras y productos</p>
            </div>
            <button
              onClick={openModal}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Nueva Imagen
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Buscar imágenes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={categoriaFilter}
                onChange={(e) => setCategoriaFilter(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categorias.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'todas' ? 'Todas las categorías' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid de imágenes */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-gray-500">Cargando imágenes...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-6">
            {imagenes.map((imagen) => (
              <div key={imagen.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="aspect-square bg-gray-100 relative">
                  <img
                    src={imagen.url_imagen}
                    alt={imagen.nombre}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = `https://via.placeholder.com/400x400?text=${encodeURIComponent(imagen.nombre)}`
                    }}
                  />
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      imagen.activo 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {imagen.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1 truncate">{imagen.nombre}</h3>
                  {imagen.categoria && (
                    <p className="text-sm text-gray-500 mb-2">{imagen.categoria}</p>
                  )}
                  {imagen.precio && (
                    <p className="text-lg font-bold text-blue-600 mb-3">
                      ${imagen.precio.toFixed(2)}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleEdit(imagen)}
                      className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(imagen.id)}
                      className="text-red-600 hover:text-red-800 p-1 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Paginación */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            <span className="px-3 py-1">
              Página {currentPage} de {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente
            </button>
          </div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  {editingImagen ? 'Editar Imagen' : 'Nueva Imagen'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descripción
                    </label>
                    <textarea
                      value={formData.descripcion}
                      onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <FileUpload
                    onFileSelect={setSelectedFile}
                    onUrlChange={(url) => setFormData({...formData, url_imagen: url})}
                    currentUrl={formData.url_imagen}
                    accept="image/*"
                    maxSize={5}
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Categoría
                    </label>
                    <select
                      value={formData.categoria}
                      onChange={(e) => setFormData({...formData, categoria: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Seleccionar categoría</option>
                      {categorias.filter(cat => cat !== 'todas').map(cat => (
                        <option key={cat} value={cat}>
                          {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Precio
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.precio}
                      onChange={(e) => setFormData({...formData, precio: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {editingImagen ? 'Actualizar' : 'Crear'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
