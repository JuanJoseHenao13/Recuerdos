'use client'

import { useState, useEffect } from 'react'
import { Package, Eye, Calendar, Clock, CheckCircle, AlertCircle, Search, Filter } from 'lucide-react'

interface Orden {
  id: number
  descripcion_pieza: string
  tipo_trabajo?: string
  estado: 'ingresado' | 'en_diagnostico' | 'presupuesto_enviado' | 'en_reparacion' | 'en_pintura' | 'en_horneado' | 'listo_para_retiro' | 'entregado'
  fecha_promesa_entrega?: string
  fecha_entrega_real?: string
  createdAt: string
  updatedAt: string
}

export default function MisOrdenesPage() {
  const [ordenes, setOrdenes] = useState<Orden[]>([])
  const [filteredOrdenes, setFilteredOrdenes] = useState<Orden[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedEstado, setSelectedEstado] = useState<string>('all')

  useEffect(() => {
    // Datos de ejemplo de órdenes del cliente
    const ordenesData: Orden[] = [
      {
        id: 1,
        descripcion_pieza: 'Taza personalizada con foto familiar',
        tipo_trabajo: 'Pintar desde 0',
        estado: 'en_pintura',
        fecha_promesa_entrega: '2024-04-20',
        createdAt: '2024-04-01',
        updatedAt: '2024-04-15'
      },
      {
        id: 2,
        descripcion_pieza: 'Plato colonial antiguo',
        tipo_trabajo: 'Restauración',
        estado: 'listo_para_retiro',
        fecha_promesa_entrega: '2024-03-20',
        fecha_entrega_real: '2024-03-18',
        createdAt: '2024-03-15',
        updatedAt: '2024-03-18'
      },
      {
        id: 3,
        descripcion_pieza: 'Jarrón con grietas',
        tipo_trabajo: 'Arreglos de cerámica',
        estado: 'en_diagnostico',
        fecha_promesa_entrega: '2024-04-25',
        createdAt: '2024-04-10',
        updatedAt: '2024-04-12'
      }
    ]
    setOrdenes(ordenesData)
    setFilteredOrdenes(ordenesData)
  }, [])

  useEffect(() => {
    let filtered = ordenes

    // Filtrar por término de búsqueda
    if (searchTerm) {
      filtered = filtered.filter(orden =>
        orden.descripcion_pieza.toLowerCase().includes(searchTerm.toLowerCase()) ||
        orden.tipo_trabajo?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filtrar por estado
    if (selectedEstado !== 'all') {
      filtered = filtered.filter(orden => orden.estado === selectedEstado)
    }

    setFilteredOrdenes(filtered)
  }, [ordenes, searchTerm, selectedEstado])

  const getEstadoColor = (estado: string) => {
    switch (estado) {
      case 'ingresado': return 'bg-gray-100 text-gray-800'
      case 'en_diagnostico': return 'bg-yellow-100 text-yellow-800'
      case 'presupuesto_enviado': return 'bg-blue-100 text-blue-800'
      case 'en_reparacion': return 'bg-purple-100 text-purple-800'
      case 'en_pintura': return 'bg-pink-100 text-pink-800'
      case 'en_horneado': return 'bg-orange-100 text-orange-800'
      case 'listo_para_retiro': return 'bg-green-100 text-green-800'
      case 'entregado': return 'bg-emerald-100 text-emerald-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getEstadoIcon = (estado: string) => {
    switch (estado) {
      case 'ingresado': return <AlertCircle className="w-4 h-4" />
      case 'en_diagnostico': return <AlertCircle className="w-4 h-4" />
      case 'presupuesto_enviado': return <Clock className="w-4 h-4" />
      case 'en_reparacion': return <Package className="w-4 h-4" />
      case 'en_pintura': return <Package className="w-4 h-4" />
      case 'en_horneado': return <Package className="w-4 h-4" />
      case 'listo_para_retiro': return <CheckCircle className="w-4 h-4" />
      case 'entregado': return <CheckCircle className="w-4 h-4" />
      default: return <Clock className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Mis Órdenes</h1>
          <p className="text-gray-600 mt-1">Revisa el estado de tus órdenes de trabajo</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-xl font-bold text-gray-900">{ordenes.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">En Proceso</p>
                <p className="text-xl font-bold text-gray-900">
                  {ordenes.filter(o => o.estado === 'en_diagnostico' || o.estado === 'en_reparacion' || o.estado === 'en_pintura' || o.estado === 'en_horneado').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Listas</p>
                <p className="text-xl font-bold text-gray-900">
                  {ordenes.filter(o => o.estado === 'listo_para_retiro').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Entregadas</p>
                <p className="text-xl font-bold text-gray-900">
                  {ordenes.filter(o => o.estado === 'entregado').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filtros */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar órdenes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent w-full"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedEstado}
                onChange={(e) => setSelectedEstado(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">Todos los estados</option>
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
          </div>
        </div>

        {/* Lista de Órdenes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Lista de Órdenes</h2>
            
            {filteredOrdenes.length === 0 ? (
              <div className="text-center py-8">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No se encontraron órdenes</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredOrdenes.map((orden) => (
                  <div key={orden.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-semibold text-gray-900">Orden #{orden.id}</span>
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${getEstadoColor(orden.estado)}`}>
                            {getEstadoIcon(orden.estado)}
                            {orden.estado.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        
                        <h3 className="font-medium text-gray-900 mb-1">{orden.descripcion_pieza}</h3>
                        {orden.tipo_trabajo && (
                          <p className="text-sm text-gray-600 mb-2">Tipo: {orden.tipo_trabajo}</p>
                        )}
                      </div>
                      
                      <button className="text-purple-600 hover:text-purple-800 p-2 hover:bg-purple-50 rounded-lg transition-colors">
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-600">
                      <div className="flex items-center gap-4 mb-2 sm:mb-0">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Creación: {new Date(orden.createdAt).toLocaleDateString('es-ES')}</span>
                        </div>
                        
                        {orden.fecha_promesa_entrega && (
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>Entrega estimada: {new Date(orden.fecha_promesa_entrega).toLocaleDateString('es-ES')}</span>
                          </div>
                        )}
                      </div>
                      
                      {orden.fecha_entrega_real && (
                        <div className="flex items-center gap-1 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          <span>Entregado: {new Date(orden.fecha_entrega_real).toLocaleDateString('es-ES')}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
