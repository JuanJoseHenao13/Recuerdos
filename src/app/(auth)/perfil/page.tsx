'use client'

import { useState, useEffect } from 'react'
import { User, Phone, MapPin, Mail, Edit2, Save, X } from 'lucide-react'

interface ClienteData {
  id: number
  nombre_completo: string
  email: string
  telefono_whatsapp: string
  direccion_entrega?: string
  activo: boolean
  createdAt: string
}

export default function PerfilPage() {
  const [cliente, setCliente] = useState<ClienteData | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    nombre_completo: '',
    email: '',
    telefono_whatsapp: '',
    direccion_entrega: ''
  })

  useEffect(() => {
    // Datos de ejemplo del cliente actual
    const clienteData: ClienteData = {
      id: 1,
      nombre_completo: 'María González',
      email: 'maria.gonzalez@email.com',
      telefono_whatsapp: '+57 301 234 5678',
      direccion_entrega: 'Cra 26 #45-67, Pereira',
      activo: true,
      createdAt: '2024-01-15'
    }
    setCliente(clienteData)
    setFormData({
      nombre_completo: clienteData.nombre_completo,
      email: clienteData.email,
      telefono_whatsapp: clienteData.telefono_whatsapp,
      direccion_entrega: clienteData.direccion_entrega || ''
    })
  }, [])

  const handleEdit = () => {
    setIsEditing(true)
  }

  const handleCancel = () => {
    setIsEditing(false)
    if (cliente) {
      setFormData({
        nombre_completo: cliente.nombre_completo,
        email: cliente.email,
        telefono_whatsapp: cliente.telefono_whatsapp,
        direccion_entrega: cliente.direccion_entrega || ''
      })
    }
  }

  const handleSave = () => {
    // Aquí iría la lógica para guardar en la base de datos
    setIsEditing(false)
    if (cliente) {
      setCliente({
        ...cliente,
        ...formData
      })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!cliente) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando perfil...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Mi Perfil</h1>
              <p className="text-gray-600 mt-1">Gestiona tu información personal</p>
            </div>
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                <Edit2 className="w-4 h-4" />
                Editar Perfil
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Guardar
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center gap-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Información Personal */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Información Personal</h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="nombre_completo"
                    value={formData.nombre_completo}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{cliente.nombre_completo}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{cliente.email}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono WhatsApp</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="telefono_whatsapp"
                    value={formData.telefono_whatsapp}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                ) : (
                  <p className="text-gray-900">{cliente.telefono_whatsapp}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-6" />
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Dirección de Entrega</label>
                {isEditing ? (
                  <textarea
                    name="direccion_entrega"
                    value={formData.direccion_entrega}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Ingresa tu dirección de entrega"
                  />
                ) : (
                  <p className="text-gray-900">
                    {cliente.direccion_entrega || 'No especificada'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Información de la Cuenta */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Información de la Cuenta</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-gray-600">Estado de la Cuenta</span>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                cliente.activo 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {cliente.activo ? 'Activo' : 'Inactivo'}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-gray-600">Miembro desde</span>
              <span className="text-gray-900">
                {new Date(cliente.createdAt).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">ID de Cliente</span>
              <span className="text-gray-900">#{cliente.id}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
