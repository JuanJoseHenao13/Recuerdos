'use client'

import { useState, useEffect } from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { useAppNotifications } from '@/hooks/useNotifications'
import { Users, Package, Image as ImageIcon, TrendingUp, AlertCircle, CheckCircle, Clock, Moon, Sun, Edit3, Plus, Trash2, Calendar, User, Heart, MessageCircle, X, Upload, Save, Edit } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface DashboardStats {
  usuarios: {
    total: number
    activos: number
    inactivos: number
  }
  ordenes: {
    total: number
    enProceso: number
    completadas: number
    pendientes: number
    tasaCompletacion: string
    recientes: Array<{
      id: number
      cliente: string
      descripcion: string
      estado: string
      fecha: string
    }>
  }
  imagenes: {
    total: number
  }
  resumen: {
    totalActividades: number
    crecimientoUsuarios: boolean
    sistemaSaludable: boolean
  }
}

interface BlogPost {
  id: string
  title: string
  excerpt: string
  imageUrl?: string
  author: {
    name: string
  }
  category: string
  publishedAt: string
  likes: number
  comments: number
  featured?: boolean
}

export default function DashboardPage() {
  const { theme, toggleTheme } = useTheme()
  const { showSuccess, showError, showInfo } = useAppNotifications()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [error, setError] = useState('')
  const [showBlogForm, setShowBlogForm] = useState(false)
  const [editingBlogPost, setEditingBlogPost] = useState<BlogPost | null>(null)
  const [blogFormData, setBlogFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    imageUrl: '',
    authorName: '',
    category: 'Técnicas',
    tags: '',
    featured: false
  })
  const [uploadingBlogImage, setUploadingBlogImage] = useState(false)

  useEffect(() => {
    fetchDashboardStats()
    fetchBlogPosts()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/dashboard/stats')
      const data = await response.json()

      if (response.ok) {
        setStats(data)
        setError('')
      } else {
        setError(data.error || 'Error al cargar estadísticas')
      }
    } catch (error) {
      console.error('Error al cargar dashboard:', error)
      setError('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  const fetchBlogPosts = async () => {
    try {
      const response = await fetch('/api/blog')
      const data = await response.json()
      if (data.success && data.data && Array.isArray(data.data)) {
        // Obtener solo los últimos 3 posts para el dashboard
        setBlogPosts(data.data.slice(0, 3))
      } else {
        setBlogPosts([])
      }
    } catch (error) {
      console.error('Error fetching blog posts:', error)
      setBlogPosts([])
    }
  }

  const handleDeleteBlogPost = async (id: string) => {
    if (!confirm('¿Eliminar este post del blog?')) return

    try {
      const response = await fetch(`/api/blog/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        await fetchBlogPosts()
        showSuccess('Post Eliminado', 'El post del blog ha sido eliminado exitosamente')
      } else {
        showError('Error', 'No se pudo eliminar el post del blog')
      }
    } catch (error) {
      console.error('Error deleting blog post:', error)
      showError('Error', 'Error de conexión al eliminar el post')
    }
  }

  const handleBlogImageUpload = async (file: File) => {
    try {
      setUploadingBlogImage(true)
      const formDataUpload = new FormData()
      formDataUpload.append('file', file)

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formDataUpload
      })

      if (uploadResponse.ok) {
        const uploadData = await uploadResponse.json()
        setBlogFormData(prev => ({ ...prev, imageUrl: uploadData.url }))
      }
    } catch (error) {
      console.error('Error uploading blog image:', error)
    } finally {
      setUploadingBlogImage(false)
    }
  }

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const url = editingBlogPost 
        ? `/api/blog/${editingBlogPost.id}`
        : '/api/blog'

      const method = editingBlogPost ? 'PUT' : 'POST'

      const postData = {
        title: blogFormData.title,
        excerpt: blogFormData.excerpt,
        content: blogFormData.content || blogFormData.excerpt, // Usar extracto como contenido si no hay content
        imageUrl: blogFormData.imageUrl,
        author: {
          name: blogFormData.authorName
        },
        category: blogFormData.category,
        tags: blogFormData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        featured: blogFormData.featured,
        publishedAt: new Date().toISOString()
      }

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
      })

      if (response.ok) {
        await fetchBlogPosts()
        setShowBlogForm(false)
        resetBlogForm()
        
        if (editingBlogPost) {
          showSuccess('Post Actualizado', 'El post del blog ha sido actualizado exitosamente')
        } else {
          showSuccess('Post Creado', '¡Post creado exitosamente! Ya está disponible en el blog')
        }
      } else {
        showError('Error', 'No se pudo guardar el post del blog')
      }
    } catch (error) {
      console.error('Error saving blog post:', error)
      showError('Error', 'Error de conexión al guardar el post')
    }
  }

  const handleEditBlogPost = (post: BlogPost) => {
    setEditingBlogPost(post)
    setBlogFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: '', // No tenemos el content en el dashboard, se puede editar en blog-admin
      imageUrl: post.imageUrl || '',
      authorName: post.author.name,
      category: post.category,
      tags: '', // No tenemos los tags en el dashboard
      featured: post.featured || false
    })
    setShowBlogForm(true)
  }

  const resetBlogForm = () => {
    setBlogFormData({
      title: '',
      excerpt: '',
      content: '',
      imageUrl: '',
      authorName: '',
      category: 'Técnicas',
      tags: '',
      featured: false
    })
    setEditingBlogPost(null)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-600">Cargando dashboard...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchDashboardStats}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  if (!stats) return null

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors duration-300">Panel de Administración</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">
                <span>Conectado a base de datos</span>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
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
              
              <Link 
                href="/"
              >
                <button
                  className="px-6 py-2 font-semibold rounded-lg bg-blue-600 dark:bg-blue-700 text-white hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors duration-300"
                >
                  ← Volver al inicio
                </button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg transition-colors duration-300">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400 transition-colors duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors duration-300">Usuarios Totales</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{stats.usuarios.total}</p>
                <p className="text-xs text-green-600 dark:text-green-400 transition-colors duration-300">+{stats.usuarios.activos} activos</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg transition-colors duration-300">
                <Package className="w-6 h-6 text-purple-600 dark:text-purple-400 transition-colors duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors duration-300">Órdenes Totales</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{stats.ordenes.total}</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 transition-colors duration-300">{stats.ordenes.enProceso} en proceso</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900/20 rounded-lg transition-colors duration-300">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400 transition-colors duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors duration-300">Órdenes Completadas</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{stats.ordenes.completadas}</p>
                <p className="text-xs text-green-600 dark:text-green-400 transition-colors duration-300">Tasa: {stats.ordenes.tasaCompletacion}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/20 rounded-lg transition-colors duration-300">
                <ImageIcon className="w-6 h-6 text-orange-600 dark:text-orange-400 transition-colors duration-300" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors duration-300">Imágenes</p>
                <p className="text-3xl font-bold text-gray-900 dark:text-white transition-colors duration-300">{stats.imagenes.total}</p>
                <p className="text-xs text-orange-600 dark:text-orange-400 transition-colors duration-300">Galería completa</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tarjetas de información adicional */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">Estado del Sistema</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Salud del sistema</span>
                <span className={`text-sm font-medium transition-colors duration-300 ${
                  stats.resumen.sistemaSaludable 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-yellow-600 dark:text-yellow-400'
                }`}>
                  {stats.resumen.sistemaSaludable ? 'Saludable ?' : 'Saludable ?'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Crecimiento usuarios</span>
                <span className={`text-sm font-medium transition-colors duration-300 ${
                  stats.resumen.crecimientoUsuarios 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}>
                  {stats.resumen.crecimientoUsuarios ? 'Positivo ?' : 'Estable ?'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Total de actividades</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">
                  {stats.resumen.totalActividades}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">Acciones Rápidas</h3>
            <div className="space-y-3">
              <Link 
                href="/ordenes" 
                className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors duration-300"
              >
                <Package className="w-5 h-5 text-blue-600 dark:text-blue-400 transition-colors duration-300" />
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400 transition-colors duration-300">Gestionar Órdenes</span>
              </Link>
              <Link 
                href="/clientes" 
                className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors duration-300"
              >
                <Users className="w-5 h-5 text-green-600 dark:text-green-400 transition-colors duration-300" />
                <span className="text-sm font-medium text-green-600 dark:text-green-400 transition-colors duration-300">Administrar Clientes</span>
              </Link>
              <Link 
                href="/imagenes" 
                className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors duration-300"
              >
                <ImageIcon className="w-5 h-5 text-orange-600 dark:text-orange-400 transition-colors duration-300" />
                <span className="text-sm font-medium text-orange-600 dark:text-orange-400 transition-colors duration-300">Gestionar Imágenes</span>
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">Órdenes Recientes</h3>
            <div className="space-y-3">
              {stats.ordenes.recientes.length > 0 ? (
                stats.ordenes.recientes.map((orden) => (
                  <div key={orden.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg transition-colors duration-300">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">
                          {orden.cliente}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 transition-colors duration-300">
                          {orden.descripcion}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full transition-colors duration-300 ${
                          orden.estado === 'entregado' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' 
                            : orden.estado === 'en_reparacion' || orden.estado === 'en_pintura' || orden.estado === 'en_horneado'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
                        }`}>
                          {orden.estado.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4 transition-colors duration-300">
                  No hay órdenes recientes
                </p>
              )}
            </div>
          </div>

          {/* Sección de Blog - Gestión Completa */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white transition-colors duration-300">Gestión del Blog</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300">Administra posts sobre técnicas y consejos de cerámica</p>
              </div>
              <button
                onClick={() => setShowBlogForm(true)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 dark:bg-purple-700 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-800 transition-colors duration-300"
              >
                <Plus className="w-4 h-4" />
                Nuevo Post
              </button>
            </div>

            {/* Formulario de Blog */}
            {showBlogForm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
                <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white transition-colors duration-300">
                        {editingBlogPost ? 'Editar Post' : 'Nuevo Post'}
                      </h3>
                      <button
                        onClick={() => {
                          setShowBlogForm(false)
                          resetBlogForm()
                        }}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-300"
                      >
                        <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                    </div>

                    <form onSubmit={handleBlogSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300">
                            Título
                          </label>
                          <input
                            type="text"
                            value={blogFormData.title}
                            onChange={(e) => setBlogFormData(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm transition-colors duration-300"
                            placeholder="Título del post"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300">
                            Autor
                          </label>
                          <input
                            type="text"
                            value={blogFormData.authorName}
                            onChange={(e) => setBlogFormData(prev => ({ ...prev, authorName: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm transition-colors duration-300"
                            placeholder="Nombre del autor"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300">
                            Categoría
                          </label>
                          <select
                            value={blogFormData.category}
                            onChange={(e) => setBlogFormData(prev => ({ ...prev, category: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm transition-colors duration-300"
                          >
                            <option value="Técnicas">Técnicas</option>
                            <option value="Consejos">Consejos</option>
                            <option value="Historias">Historias</option>
                            <option value="Tendencias">Tendencias</option>
                            <option value="Proyectos">Proyectos</option>
                            <option value="Noticias">Noticias</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300">
                            Extracto
                          </label>
                          <textarea
                            value={blogFormData.excerpt}
                            onChange={(e) => setBlogFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white text-sm transition-colors duration-300"
                            rows={2}
                            placeholder="Breve descripción"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300">
                          Imagen del Post
                        </label>
                        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center transition-colors duration-300">
                          {blogFormData.imageUrl ? (
                            <div className="space-y-3">
                              <img
                                src={blogFormData.imageUrl}
                                alt="Vista previa"
                                className="w-full h-32 object-cover rounded-lg"
                              />
                              <button
                                type="button"
                                onClick={() => setBlogFormData(prev => ({ ...prev, imageUrl: '' }))}
                                className="text-red-600 hover:text-red-700 text-sm"
                              >
                                Eliminar imagen
                              </button>
                            </div>
                          ) : (
                            <div>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0]
                                  if (file) handleBlogImageUpload(file)
                                }}
                                className="hidden"
                                id="blog-image-upload-dashboard"
                              />
                              <label
                                htmlFor="blog-image-upload-dashboard"
                                className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm transition-colors duration-300"
                              >
                                <Upload className="w-4 h-4" />
                                {uploadingBlogImage ? 'Subiendo...' : 'Subir Imagen'}
                              </label>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          id="featured-dashboard"
                          checked={blogFormData.featured}
                          onChange={(e) => setBlogFormData(prev => ({ ...prev, featured: e.target.checked }))}
                          className="mr-2"
                        />
                        <label htmlFor="featured-dashboard" className="text-sm font-medium text-gray-700 dark:text-gray-300 transition-colors duration-300">
                          Post destacado
                        </label>
                      </div>

                      <div className="flex justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setShowBlogForm(false)
                            resetBlogForm()
                          }}
                          className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-sm transition-colors duration-300"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          disabled={uploadingBlogImage}
                          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 text-sm transition-colors duration-300"
                        >
                          <Save className="w-4 h-4" />
                          {uploadingBlogImage ? 'Guardando...' : 'Guardar'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            )}

            {/* Lista de Posts del Blog */}
            {blogPosts.length > 0 ? (
              <div className="space-y-4">
                {blogPosts.map((post) => (
                  <div key={post.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 transition-colors duration-300">
                    <div className="flex items-start gap-4">
                      {post.imageUrl && (
                        <div className="flex-shrink-0">
                          <img
                            src={post.imageUrl}
                            alt={post.title}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        </div>
                      )}
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white transition-colors duration-300">
                              {post.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 transition-colors duration-300">
                              {post.excerpt}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            {post.featured && (
                              <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 text-xs font-medium rounded transition-colors duration-300">
                                Destacado
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500 transition-colors duration-300">
                            <div className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              <span>{post.author.name}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                            </div>
                            <span className="px-2 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-xs font-medium rounded transition-colors duration-300">
                              {post.category}
                            </span>
                          </div>
                          
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditBlogPost(post)}
                              className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/20 rounded-lg transition-colors duration-300"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteBlogPost(post.id)}
                              className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-colors duration-300"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Edit3 className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600 transition-colors duration-300" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2 transition-colors duration-300">
                  No hay posts en el blog
                </h3>
                <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
                  Crea tu primer post para compartir técnicas y consejos
                </p>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 transition-colors duration-300">Navegación del Sistema</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <Link 
                href="/ordenes" 
                className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 text-center hover:shadow-md"
              >
                <Package className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2 transition-colors duration-300" />
                <span className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">Órdenes</span>
              </Link>
              <Link 
                href="/clientes" 
                className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 text-center hover:shadow-md"
              >
                <Users className="w-8 h-8 text-green-600 dark:text-green-400 mb-2 transition-colors duration-300" />
                <span className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">Clientes</span>
              </Link>
              <Link 
                href="/imagenes" 
                className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 text-center hover:shadow-md"
              >
                <ImageIcon className="w-8 h-8 text-orange-600 dark:text-orange-400 mb-2 transition-colors duration-300" />
                <span className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">Imágenes</span>
              </Link>
              <Link 
                href="/blog-admin" 
                className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 text-center hover:shadow-md"
              >
                <Edit3 className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-2 transition-colors duration-300" />
                <span className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">Blog</span>
              </Link>
              <Link 
                href="/settings" 
                className="flex flex-col items-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-all duration-300 text-center hover:shadow-md"
              >
                <TrendingUp className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-2 transition-colors duration-300" />
                <span className="text-sm font-medium text-gray-900 dark:text-white transition-colors duration-300">Configuración</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}