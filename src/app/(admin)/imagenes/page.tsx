'use client'

import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Search, Filter, Image as ImageIcon, Moon, Sun } from 'lucide-react'
import Link from 'next/link'
import FileUpload from '@/components/ui/FileUpload'
import { useAppNotifications } from '@/hooks/useNotifications'
import { useTheme } from '@/contexts/ThemeContext'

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
  const { showSuccess, showError } = useAppNotifications()
  const { theme, toggleTheme } = useTheme()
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

  const categorias = ['todas','figuras','vasijas','platos','tazas','decorativos','utilitarios']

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
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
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
        headers: { 'Content-Type': 'application/json' },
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
      }
    } catch (error) {
      console.error(error)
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
    if (!confirm('¿Eliminar imagen?')) return

    const response = await fetch(`/api/imagenes/${id}`, {
      method: 'DELETE'
    })

    if (response.ok) {
      await fetchImagenes()
      showSuccess('Eliminado', 'Imagen eliminada')
    } else {
      showError('Error', 'No se pudo eliminar')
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header con botón de tema */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors duration-300">Gestión de Imágenes</h1>
              <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">Administra tu galería de obras maestras</p>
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
                onClick={() => setIsModalOpen(true)} 
                className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors duration-300"
              >
                Nueva Imagen
              </button>
            </div>
          </div>
        </div>

        {isModalOpen && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white transition-colors duration-300">
                {editingImagen ? 'Editar' : 'Crear'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">

                <input
                  type="text"
                  placeholder="Nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 rounded-lg transition-colors duration-300"
                  required
                />

                <textarea
                  placeholder="Descripción"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
                  className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 rounded-lg transition-colors duration-300"
                  rows={3}
                />

                <FileUpload
                  onFileSelect={setSelectedFile}
                  onUrlChange={(url) => setFormData({...formData, url_imagen: url})}
                  currentUrl={formData.url_imagen}
                />

                <input
                  type="number"
                  placeholder="Precio"
                  value={formData.precio}
                  onChange={(e) => setFormData({...formData, precio: e.target.value})}
                  className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white p-2 rounded-lg transition-colors duration-300"
                />

                <div className="flex gap-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 p-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors duration-300">
                    Cancelar
                  </button>
                  <button type="submit" className="flex-1 bg-blue-600 dark:bg-blue-700 text-white p-2 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors duration-300">
                    {editingImagen ? 'Actualizar' : 'Crear'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        {/* Grid de Imágenes Existentes */}
        {!loading && imagenes.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 transition-colors duration-300">
              Imágenes en Galería ({imagenes.length})
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {imagenes.map((imagen) => (
                <div key={imagen.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="relative aspect-square">
                    <img
                      src={imagen.url_imagen}
                      alt={imagen.nombre}
                      className="w-full h-full object-cover"
                    />
                    {imagen.categoria && (
                      <div className="absolute top-2 left-2 px-2 py-1 bg-purple-600/80 backdrop-blur-sm rounded-full">
                        <span className="text-xs text-white font-medium">
                          {imagen.categoria}
                        </span>
                      </div>
                    )}
                    {imagen.precio && (
                      <div className="absolute top-2 right-2 px-2 py-1 bg-green-600/80 backdrop-blur-sm rounded-full">
                        <span className="text-xs text-white font-bold">
                          ${imagen.precio}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                      {imagen.nombre}
                    </h3>
                    {imagen.descripcion && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 transition-colors duration-300">
                        {imagen.descripcion}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500 dark:text-gray-500 transition-colors duration-300">
                        {new Date(imagen.createdAt).toLocaleDateString('es-ES')}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(imagen)}
                          className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-lg transition-colors duration-300"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(imagen.id)}
                          className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Mensaje si no hay imágenes */}
        {!loading && imagenes.length === 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-12 border border-gray-200 dark:border-gray-700 transition-colors duration-300 text-center">
            <ImageIcon className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600 transition-colors duration-300" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2 transition-colors duration-300">
              No hay imágenes en la galería
            </h3>
            <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
              Agrega tu primera imagen usando el botón "Nueva Imagen"
            </p>
          </div>
        )}

      </div>
    </div>
  )
}