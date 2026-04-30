'use client'

import { useState, useEffect } from 'react'
import { User, Bell, Shield, Palette, Database, Globe, Moon, Sun, Save, RefreshCw } from 'lucide-react'
import { useAppNotifications } from '@/hooks/useNotifications'

export default function SettingsPage() {
  const { showSuccess, showError } = useAppNotifications()
  const [activeTab, setActiveTab] = useState('general')
  const [loading, setLoading] = useState(false)
  
  // Estado de la configuración
  const [settings, setSettings] = useState({
    siteName: 'Tus Recuerdos',
    siteDescription: 'Restauración de Cerámica Premium',
    contactEmail: 'info@tusrecuerdos.com',
    contactPhone: '+1 234 567 890',
    maintenanceMode: false,
    enableNotifications: true,
    darkMode: 'system', // 'light', 'dark', 'system'
    language: 'es',
    timezone: 'America/Mexico_City',
    backupFrequency: 'daily', // 'hourly', 'daily', 'weekly'
    maxFileSize: 10, // MB
    allowRegistration: true,
    requireEmailVerification: true,
    sessionTimeout: 30, // minutes
    enableAnalytics: true,
    enableLogging: true
  })

  const tabs = [
    { id: 'general', label: 'General', icon: <Globe className="w-4 h-4" /> },
    { id: 'appearance', label: 'Apariencia', icon: <Palette className="w-4 h-4" /> },
    { id: 'security', label: 'Seguridad', icon: <Shield className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notificaciones', icon: <Bell className="w-4 h-4" /> },
    { id: 'users', label: 'Usuarios', icon: <User className="w-4 h-4" /> },
    { id: 'system', label: 'Sistema', icon: <Database className="w-4 h-4" /> }
  ]

  const handleSave = async () => {
    setLoading(true)
    try {
      // Simular guardado de configuración
      await new Promise(resolve => setTimeout(resolve, 1500))
      showSuccess('Configuración Guardada', 'Los cambios han sido guardados exitosamente')
    } catch (error) {
      showError('Error al Guardar', 'No se pudo guardar la configuración')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = async () => {
    if (!confirm('¿Estás seguro de restablecer la configuración a los valores predeterminados?')) return
    
    setLoading(true)
    try {
      // Simular restablecimiento
      await new Promise(resolve => setTimeout(resolve, 1000))
      showSuccess('Configuración Restablecida', 'Se han restablecido los valores predeterminados')
    } catch (error) {
      showError('Error al Restablecer', 'No se pudo restablecer la configuración')
    } finally {
      setLoading(false)
    }
  }

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Nombre del Sitio
        </label>
        <input
          type="text"
          value={settings.siteName}
          onChange={(e) => setSettings({...settings, siteName: e.target.value})}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Descripción del Sitio
        </label>
        <textarea
          rows={3}
          value={settings.siteDescription}
          onChange={(e) => setSettings({...settings, siteDescription: e.target.value})}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email de Contacto
          </label>
          <input
            type="email"
            value={settings.contactEmail}
            onChange={(e) => setSettings({...settings, contactEmail: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Teléfono de Contacto
          </label>
          <input
            type="tel"
            value={settings.contactPhone}
            onChange={(e) => setSettings({...settings, contactPhone: e.target.value})}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={settings.maintenanceMode}
            onChange={(e) => setSettings({...settings, maintenanceMode: e.target.checked})}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Modo de Mantenimiento
          </span>
        </label>
        <span className={`px-2 py-1 text-xs rounded-full ${
          settings.maintenanceMode 
            ? 'bg-red-100 text-red-800' 
            : 'bg-green-100 text-green-800'
        }`}>
          {settings.maintenanceMode ? 'Activo' : 'Inactivo'}
        </span>
      </div>
    </div>
  )

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Modo de Color
        </label>
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: 'light', label: 'Claro', icon: <Sun className="w-4 h-4" /> },
            { value: 'dark', label: 'Oscuro', icon: <Moon className="w-4 h-4" /> },
            { value: 'system', label: 'Sistema', icon: <RefreshCw className="w-4 h-4" /> }
          ].map((mode) => (
            <button
              key={mode.value}
              onClick={() => setSettings({...settings, darkMode: mode.value})}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${
                settings.darkMode === mode.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
              }`}
            >
              {mode.icon}
              <span className="font-medium">{mode.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Idioma
        </label>
        <select
          value={settings.language}
          onChange={(e) => setSettings({...settings, language: e.target.value})}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
          <option value="es">Español</option>
          <option value="en">English</option>
          <option value="pt">Português</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Zona Horaria
        </label>
        <select
          value={settings.timezone}
          onChange={(e) => setSettings({...settings, timezone: e.target.value})}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
          <option value="America/Mexico_City">Ciudad de México</option>
          <option value="America/New_York">Nueva York</option>
          <option value="Europe/Madrid">Madrid</option>
          <option value="Asia/Tokyo">Tokio</option>
        </select>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={settings.allowRegistration}
            onChange={(e) => setSettings({...settings, allowRegistration: e.target.checked})}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Permitir Registro de Usuarios
          </span>
        </label>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={settings.requireEmailVerification}
            onChange={(e) => setSettings({...settings, requireEmailVerification: e.target.checked})}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Requerir Verificación de Email
          </span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tiempo de Espera de Sesión (minutos)
        </label>
        <input
          type="number"
          min="5"
          max="120"
          value={settings.sessionTimeout}
          onChange={(e) => setSettings({...settings, sessionTimeout: parseInt(e.target.value)})}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        />
      </div>
    </div>
  )

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Frecuencia de Respaldo
        </label>
        <select
          value={settings.backupFrequency}
          onChange={(e) => setSettings({...settings, backupFrequency: e.target.value})}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        >
          <option value="hourly">Cada hora</option>
          <option value="daily">Diario</option>
          <option value="weekly">Semanal</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tamaño Máximo de Archivo (MB)
        </label>
        <input
          type="number"
          min="1"
          max="100"
          value={settings.maxFileSize}
          onChange={(e) => setSettings({...settings, maxFileSize: parseInt(e.target.value)})}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={settings.enableAnalytics}
            onChange={(e) => setSettings({...settings, enableAnalytics: e.target.checked})}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Habilitar Analíticas
          </span>
        </label>
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={settings.enableLogging}
            onChange={(e) => setSettings({...settings, enableLogging: e.target.checked})}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
            Habilitar Registro de Logs
          </span>
        </label>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings()
      case 'appearance':
        return renderAppearanceSettings()
      case 'security':
        return renderSecuritySettings()
      case 'system':
        return renderSystemSettings()
      default:
        return (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              Configuración de {tabs.find(t => t.id === activeTab)?.label} en desarrollo
            </p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Configuración</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Administra la configuración del sistema
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
              >
                <RefreshCw className="w-4 h-4" />
                Restablecer
              </button>
              <button
                onClick={handleSave}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {loading ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
          {/* Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {tab.icon}
                    {tab.label}
                  </div>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  )
}
