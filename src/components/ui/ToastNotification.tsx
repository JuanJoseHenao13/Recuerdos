'use client'

import { useState, useEffect, createContext, useContext, ReactNode } from 'react'
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react'

// Tipos de notificación
export type NotificationType = 'success' | 'error' | 'warning' | 'info'

export interface Notification {
  id: string
  type: NotificationType
  title: string
  message?: string
  duration?: number
  persistent?: boolean
}

interface ToastContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
  clearAll: () => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

// Componente individual de Toast
function ToastItem({ notification, onRemove }: { 
  notification: Notification
  onRemove: (id: string) => void 
}) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  useEffect(() => {
    // Animación de entrada
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (notification.persistent) return

    // Auto-remover después de la duración
    const timer = setTimeout(() => {
      setIsLeaving(true)
      setTimeout(() => onRemove(notification.id), 300)
    }, notification.duration || 5000)

    return () => clearTimeout(timer)
  }, [notification.id, notification.duration, onRemove])

  const getIcon = () => {
    const iconClass = "w-5 h-5 flex-shrink-0"
    switch (notification.type) {
      case 'success':
        return <CheckCircle className={`${iconClass} text-green-500`} />
      case 'error':
        return <AlertCircle className={`${iconClass} text-red-500`} />
      case 'warning':
        return <AlertTriangle className={`${iconClass} text-yellow-500`} />
      case 'info':
        return <Info className={`${iconClass} text-blue-500`} />
      default:
        return <Info className={`${iconClass} text-gray-500`} />
    }
  }

  const getStyles = () => {
    const baseClass = "relative max-w-sm w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 pointer-events-auto"
    const animationClass = `
      transform transition-all duration-300 ease-out
      ${isVisible && !isLeaving ? 'translate-x-0 opacity-100 scale-100' : ''}
      ${!isVisible && !isLeaving ? 'translate-x-full opacity-0 scale-95' : ''}
      ${isLeaving ? 'translate-x-full opacity-0 scale-95' : ''}
    `
    
    return `${baseClass} ${animationClass}`
  }

  const getProgressBar = () => {
    if (notification.persistent) return null
    
    return (
      <div 
        className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-b-lg"
        style={{
          animation: `shrink ${notification.duration || 5000}ms linear forwards`
        }}
      />
    )
  }

  return (
    <div 
      className={getStyles()}
      role="alert"
      aria-live="polite"
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Icono */}
          <div className="flex-shrink-0 pt-0.5">
            {getIcon()}
          </div>
          
          {/* Contenido */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                {notification.title}
              </h4>
              
              {/* Botón cerrar */}
              {!notification.persistent && (
                <button
                  onClick={() => {
                    setIsLeaving(true)
                    setTimeout(() => onRemove(notification.id), 300)
                  }}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
                  aria-label="Cerrar notificación"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            {notification.message && (
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {notification.message}
              </p>
            )}
          </div>
        </div>
      </div>
      
      {/* Barra de progreso */}
      {getProgressBar()}
    </div>
  )
}

// Contenedor principal de Toasts
export function ToastContainer() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const addNotification = (notification: Omit<Notification, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newNotification: Notification = {
      ...notification,
      id
    }
    
    setNotifications(prev => [...prev, newNotification])
    
    // Auto-remover si es persistente
    if (!notification.persistent) {
      setTimeout(() => {
        removeNotification(id)
      }, notification.duration || 5000)
    }
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  const clearAll = () => {
    setNotifications([])
  }

  // Limitar a 5 notificaciones simultáneas
  const visibleNotifications = notifications.slice(-5)

  if (!mounted) return null

  return (
    <ToastContext.Provider value={{ 
      notifications: visibleNotifications, 
      addNotification, 
      removeNotification, 
      clearAll 
    }}>
      {/* Portal para renderizar fuera del DOM normal */}
      <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
        {visibleNotifications.map((notification) => (
          <ToastItem
            key={notification.id}
            notification={notification}
            onRemove={removeNotification}
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// Hook personalizado para notificaciones
export function useNotifications() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useNotifications must be used within a ToastProvider')
  }
  
  const showSuccess = (title: string, message?: string, options?: Partial<Notification>) => {
    context.addNotification({ 
      type: 'success', 
      title, 
      message, 
      ...options 
    })
  }
  
  const showError = (title: string, message?: string, options?: Partial<Notification>) => {
    context.addNotification({ 
      type: 'error', 
      title, 
      message, 
      duration: 8000, // Más tiempo para errores
      ...options 
    })
  }
  
  const showWarning = (title: string, message?: string, options?: Partial<Notification>) => {
    context.addNotification({ 
      type: 'warning', 
      title, 
      message, 
      ...options 
    })
  }
  
  const showInfo = (title: string, message?: string, options?: Partial<Notification>) => {
    context.addNotification({ 
      type: 'info', 
      title, 
      message, 
      ...options 
    })
  }

  return {
    showSuccess,
    showError,
    showWarning,
    showInfo,
    notifications: context.notifications,
    removeNotification: context.removeNotification,
    clearAll: context.clearAll
  }
}
