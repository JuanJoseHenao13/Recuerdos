'use client'

import { useState, useEffect } from 'react'
import { Plus, Search, Edit, Trash2, Eye, Calendar, Clock, CheckCircle, AlertCircle, X } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from '@/contexts/ThemeContext'
import { useAppNotifications } from '@/hooks/useNotifications'

interface Foto {
  id: number
  orden_id: number
  url_foto: string
  tipo_foto: 'antes' | 'proceso' | 'despues'
  descripcion?: string
  createdAt: string
}

interface Orden {
  id: number
  usuario_id: number
  usuario: string
  servicio: string
  descripcion: string
  precio: number
  estado: 'ingresado' | 'en_diagnostico' | 'presupuesto_enviado' | 'en_reparacion' | 'en_pintura' | 'en_horneado' | 'listo_para_retiro' | 'entregado'
  fecha_ingreso: string
  fecha_entrega?: string
  fotos: Foto[]
}

export default function OrdenesPage() {
  const { theme } = useTheme()
  const { showSuccess, showError, showWarning } = useAppNotifications()
  const [ordenes, setOrdenes] = useState<Orden[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredOrdenes, setFilteredOrdenes] = useState<Orden[]>([])
  const [selectedOrden, setSelectedOrden] = useState<Orden | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  // Cargar órdenes desde la base de datos
  useEffect(() => {
    fetchOrdenes()
  }, [])

  const fetchOrdenes = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/ordenes')
      const data = await response.json()
      
      if (data.success) {
        setOrdenes(data.data)
        setFilteredOrdenes(data.data)
      } else {
        showError('Error', 'No se pudieron cargar las órdenes')
      }
    } catch (error) {
      console.error('Error al cargar órdenes:', error)
      showError('Error', 'Error al cargar las órdenes')
    } finally {
      setLoading(false)
    }
  }

  // Filtrar órdenes
  useEffect(() => {
    const filtered = ordenes.filter(orden =>
      orden.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orden.servicio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orden.descripcion.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredOrdenes(filtered)
  }, [ordenes, searchTerm])

  const handleDelete = async (id: number) => {
    showWarning(
      'Confirmar Eliminación',
      '¿Estás seguro de que quieres eliminar esta orden?',
      10000
    )
    
    setTimeout(async () => {
      try {
        const response = await fetch(`/api/ordenes/${id}`, {
          method: 'DELETE'
        })
        
        if (response.ok) {
          setOrdenes(ordenes.filter(orden => orden.id !== id))
          setFilteredOrdenes(filteredOrdenes.filter(orden => orden.id !== id))
          showSuccess('Orden Eliminada', 'La orden ha sido eliminada exitosamente')
        } else {
          showError('Error', 'No se pudo eliminar la orden')
        }
      } catch (error) {
        console.error('Error al eliminar orden:', error)
        showError('Error', 'Error al eliminar la orden')
      }
    }, 2000)
  }

  const handleEdit = (orden: Orden) => {
    setSelectedOrden(orden)
    setIsEditing(true)
    setIsModalOpen(true)
  }

  const handleView = (orden: Orden) => {
    setSelectedOrden(orden)
    setIsPhotoModalOpen(true)
  }

  const handleAdd = () => {
    setSelectedOrden(null)
    setIsEditing(false)
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsModalOpen(false)
    
    // Aquí iría la lógica de guardar en la base de datos
    showSuccess('Orden Actualizada', 'La orden ha sido actualizada exitosamente')
  }

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'ingresado': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
      case 'en_diagnostico': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'presupuesto_enviado': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'en_reparacion': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'en_pintura': return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200'
      case 'en_horneado': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
      case 'listo_para_retiro': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'entregado': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getEstadoTexto = (estado: string) => {
    switch (estado) {
      case 'ingresado': return 'Ingresado'
      case 'en_diagnostico': return 'En Diagnóstico'
      case 'presupuesto_enviado': return 'Presupuesto Enviado'
      case 'en_reparacion': return 'En Reparación'
      case 'en_pintura': return 'En Pintura'
      case 'en_horneado': return 'En Horneado'
      case 'listo_para_retiro': return 'Listo para Retiro'
      case 'entregado': return 'Entregado'
      default: return estado
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Órdenes</h1>
              <p className="text-gray-600 dark:text-gray-400">Gestiona las órdenes de restauración</p>
            </div>
            <button
              onClick={handleAdd}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Nueva Orden
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Buscar órdenes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Filtrar por Fecha
              </button>
              <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Estados
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Órdenes</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-200">{ordenes.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <AlertCircle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pendientes</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-200">{ordenes.filter(o => o.estado === 'ingresado' || o.estado === 'en_diagnostico' || o.estado === 'presupuesto_enviado').length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">En Proceso</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-200">{ordenes.filter(o => o.estado === 'en_reparacion' || o.estado === 'en_pintura' || o.estado === 'en_horneado').length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completadas</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-200">{ordenes.filter(o => o.estado === 'entregado').length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : (
          /* Orders Table */
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Cliente</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Servicio</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Precio</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredOrdenes.map((orden) => (
                    <tr key={orden.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">#{orden.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{orden.usuario}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">ID: {orden.usuario_id}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{orden.servicio}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{orden.descripcion}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                          ${orden.precio.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoColor(orden.estado)}`}>
                          {getEstadoTexto(orden.estado)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(orden)}
                            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 p-1 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleView(orden)}
                            className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 p-1 hover:bg-green-50 dark:hover:bg-green-900/20 rounded transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(orden.id)}
                            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredOrdenes.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">No se encontraron órdenes</p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {isEditing ? 'Editar Orden' : 'Nueva Orden'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cliente ID
                </label>
                <input
                  type="number"
                  defaultValue={selectedOrden?.usuario_id || ''}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Servicio
                </label>
                <input
                  type="text"
                  defaultValue={selectedOrden?.servicio || ''}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Descripción
                </label>
                <textarea
                  defaultValue={selectedOrden?.descripcion || ''}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Precio
                </label>
                <input
                  type="number"
                  defaultValue={selectedOrden?.precio || ''}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  {isEditing ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Photos Modal */}
      {isPhotoModalOpen && selectedOrden && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Fotos de la Orden #{selectedOrden.id}
              </h2>
              <button
                onClick={() => setIsPhotoModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedOrden.fotos.map((foto) => (
                <div key={foto.id} className="relative group">
                  <img
                    src={foto.url_foto}
                    alt={foto.descripcion || `Foto ${foto.tipo_foto}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-black bg-opacity-50 rounded">
                    <span className="text-white text-xs font-medium">
                      {foto.tipo_foto}
                    </span>
                  </div>
                  {foto.descripcion && (
                    <div className="absolute bottom-2 left-2 right-2 bg-black bg-opacity-75 text-white text-xs p-1 rounded">
                      {foto.descripcion}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {selectedOrden.fotos.length === 0 && (
              <div className="text-center py-12">
                <Eye className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">No hay fotos para esta orden</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
