'use client'

import { useState, useEffect } from 'react'
import { Plus, Search, Edit, Trash2, Eye, Calendar, Clock, CheckCircle, AlertCircle, X } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from '@/contexts/ThemeContext'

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
  const [ordenes, setOrdenes] = useState<Orden[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredOrdenes, setFilteredOrdenes] = useState<Orden[]>([])
  const [selectedOrden, setSelectedOrden] = useState<Orden | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)

  // Datos de ejemplo con indicadores de errores
  useEffect(() => {
    const ordenesData: Orden[] = [
      {
        id: 1,
        usuario_id: 1,
        usuario: 'María González',
        servicio: 'Pintar desde 0',
        descripcion: 'Taza personalizada con foto familiar',
        precio: 95000,
        estado: 'en_pintura',
        fecha_ingreso: '2024-04-01',
        fotos: [
          {
            id: 1,
            orden_id: 1,
            url_foto: '/fotos/orden1-antes.jpg',
            tipo_foto: 'antes',
            descripcion: 'Estado inicial de la pieza',
            createdAt: '2024-04-01'
          }
        ]
      },
      {
        id: 2,
        usuario_id: 2,
        usuario: 'Carlos Rodríguez',
        servicio: 'Restauración',
        descripcion: 'Plato colonial antiguo',
        precio: 120000,
        estado: 'listo_para_retiro',
        fecha_ingreso: '2024-03-15',
        fecha_entrega: '2024-03-20',
        fotos: [
          {
            id: 1,
            orden_id: 2,
            url_foto: '/fotos/orden2-antes.jpg',
            tipo_foto: 'antes',
            descripcion: 'Plato dañado',
            createdAt: '2024-03-15'
          },
          {
            id: 2,
            orden_id: 2,
            url_foto: '/fotos/orden2-despues.jpg',
            tipo_foto: 'despues',
            descripcion: 'Plato restaurado',
            createdAt: '2024-03-18'
          }
        ]
      },
      {
        id: 3,
        usuario_id: 3,
        usuario: 'Laura Martínez',
        servicio: 'Arreglos de cerámica',
        descripcion: 'Jarrón con grietas',
        precio: 45000,
        estado: 'en_diagnostico',
        fecha_ingreso: '2024-04-10',
        fotos: [
          {
            id: 1,
            orden_id: 3,
            url_foto: '/fotos/orden3-antes.jpg',
            tipo_foto: 'antes',
            descripcion: 'Jarrón dañado',
            createdAt: '2024-04-10'
          }
        ]
      },
      {
        id: 4,
        usuario_id: 4,
        usuario: 'Roberto Silva',
        servicio: 'Reparación urgente',
        descripcion: 'Figura de cerámica rota',
        precio: 85000,
        estado: 'presupuesto_enviado',
        fecha_ingreso: '2024-04-05',
        fotos: []
      },
      {
        id: 5,
        usuario_id: 5,
        usuario: 'Ana López',
        servicio: 'Creación de pieza',
        descripcion: 'Vasija personalizada',
        precio: 150000,
        estado: 'ingresado',
        fecha_ingreso: '2024-04-12',
        fotos: []
      }
    ]
    
    setOrdenes(ordenesData)
    setFilteredOrdenes(ordenesData)
  }, [])

  // Filtrar órdenes
  useEffect(() => {
    const filtered = ordenes.filter(orden =>
      orden.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orden.servicio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      orden.estado.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredOrdenes(filtered)
  }, [ordenes, searchTerm])

  const handleDelete = (id: number) => {
    if (confirm('¿Estás seguro de que quieres eliminar esta orden?')) {
      setOrdenes(ordenes.filter(orden => orden.id !== id))
      setFilteredOrdenes(filteredOrdenes.filter(orden => orden.id !== id))
    }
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
    // Aquí iría la lógica para agregar nueva orden
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsModalOpen(false)
    // Aquí iría la lógica de guardar en la base de datos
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

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-200">Gestión de Órdenes</h1>
            <nav className="flex items-center gap-6">
              <Link href="/" className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-300 hover:scale-105 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <span className="relative z-10">← Volver al inicio</span>
              </Link>
              <Link href="/dashboard" className="text-purple-600 dark:text-purple-400 font-medium">Dashboard</Link>
              <Link href="/clientes" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 font-medium">Clientes</Link>
              <Link href="/ordenes" className="text-purple-600 dark:text-purple-400 font-medium">Órdenes</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <Calendar className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Órdenes</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-200">{ordenes.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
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
        </div>

        {/* Search and Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow mb-6">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                  <input
                    type="text"
                    placeholder="Buscar órdenes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent w-64 dark:bg-gray-700 dark:text-gray-200"
                  />
                </div>
                <button
                  onClick={handleAdd}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Nueva Orden
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Lista de Órdenes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Cliente</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Servicio</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Precio</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Fecha</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredOrdenes.map((orden) => (
                  <tr key={orden.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">#{orden.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-gray-200">{orden.usuario}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">ID: {orden.usuario_id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{orden.servicio}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">${orden.precio.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoColor(orden.estado)}`}>
                        {orden.estado.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{orden.fecha_ingreso}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleView(orden)}
                          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 p-1 hover:bg-blue-50 dark:hover:bg-blue-900 rounded transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(orden)}
                          className="text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300 p-1 hover:bg-purple-50 dark:hover:bg-purple-900 rounded transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(orden.id)}
                          className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 p-1 hover:bg-red-50 dark:hover:bg-red-900 rounded transition-colors"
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
        </div>
      </main>

      {/* Edit Modal */}
      {isModalOpen && selectedOrden && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-2xl mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-200">
                {isEditing ? 'Editar Orden' : 'Detalles de Orden'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Cliente
                </label>
                <input
                  type="text"
                  value={selectedOrden.usuario}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Servicio
                </label>
                <select
                  value={selectedOrden.servicio}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200"
                >
                  <option value="Pintar desde 0">Pintar desde 0</option>
                  <option value="Restauración">Restauración</option>
                  <option value="Arreglos de cerámica">Arreglos de cerámica</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Descripción
                </label>
                <textarea
                  value={selectedOrden.descripcion}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Precio
                </label>
                <input
                  type="number"
                  value={selectedOrden.precio}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Estado
                </label>
                <select
                  value={selectedOrden.estado}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-200"
                >
                  <option value="ingresado">Ingresado</option>
                  <option value="en_diagnostico">En Diagnóstico</option>
                  <option value="presupuesto_enviado">Presupuesto Enviado</option>
                  <option value="en_reparacion">En Reparación</option>
                  <option value="en_pintura">En Pintura</option>
                  <option value="en_horneado">En Horneado</option>
                  <option value="listo_para_retiro">Listo para Retiro</option>
                  <option value="entregado">Entregado</option>
                </select>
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
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-4xl mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-200">Fotos de Orden #{selectedOrden.id}</h2>
              <button
                onClick={() => setIsPhotoModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-400"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              {selectedOrden.fotos?.map((foto) => (
                <div key={foto.id} className="relative group">
                  <div className="aspect-square bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <img 
                      src={foto.url_foto} 
                      alt={foto.descripcion || 'Foto de orden'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center">
                      <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-200">{foto.tipo_foto.toUpperCase()}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{foto.descripcion}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">{foto.createdAt}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4 pt-4">
              <button
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Agregar Foto
              </button>
              <button
                onClick={() => setIsPhotoModalOpen(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
