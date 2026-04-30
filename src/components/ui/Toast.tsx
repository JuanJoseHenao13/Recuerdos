'use client'

import { useEffect, useState } from 'react'
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react'
import { useNotifications, type Notification, NotificationType } from '@/contexts/NotificationContext'

const getToastStyles = (type: NotificationType) => {
  switch (type) {
    case 'success':
      return {
        bg: 'bg-green-500',
        border: 'border-green-600',
        icon: 'text-white',
        title: 'text-white',
        message: 'text-green-100',
        iconComponent: CheckCircle
      }
    case 'error':
      return {
        bg: 'bg-red-500',
        border: 'border-red-600',
        icon: 'text-white',
        title: 'text-white',
        message: 'text-red-100',
        iconComponent: XCircle
      }
    case 'warning':
      return {
        bg: 'bg-yellow-500',
        border: 'border-yellow-600',
        icon: 'text-white',
        title: 'text-white',
        message: 'text-yellow-100',
        iconComponent: AlertCircle
      }
    case 'info':
      return {
        bg: 'bg-blue-500',
        border: 'border-blue-600',
        icon: 'text-white',
        title: 'text-white',
        message: 'text-blue-100',
        iconComponent: Info
      }
    default:
      return {
        bg: 'bg-gray-500',
        border: 'border-gray-600',
        icon: 'text-white',
        title: 'text-white',
        message: 'text-gray-100',
        iconComponent: Info
      }
  }
}

export default function Toast({ notification }: { notification: Notification }) {
  const { removeNotification } = useNotifications()
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  const styles = getToastStyles(notification.type)
  const IconComponent = styles.iconComponent

  useEffect(() => {
    // Trigger enter animation
    const timer = setTimeout(() => setIsVisible(true), 10)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsLeaving(true)
    setTimeout(() => {
      removeNotification(notification.id)
    }, 300)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div
        className={`
          transform transition-all duration-500 ease-in-out
          ${isVisible && !isLeaving 
            ? 'opacity-100 scale-100 translate-y-0' 
            : 'opacity-0 scale-95 translate-y-4'
          }
          ${isLeaving ? 'opacity-0 scale-95 translate-y-4' : ''}
        `}
      >
        <div
          className={`
            relative flex items-center gap-4 p-6 rounded-xl border-2 shadow-2xl
            backdrop-blur-sm
            min-w-[400px] max-w-[500px]
            ${styles.bg}
            ${styles.border}
            pointer-events-auto
          `}
        >
          {/* Icon */}
          <div className="flex-shrink-0">
            <IconComponent className={`w-8 h-8 ${styles.icon}`} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h4 className={`text-lg font-semibold ${styles.title}`}>
              {notification.title}
            </h4>
            {notification.message && (
              <p className={`text-sm mt-1 ${styles.message}`}>
                {notification.message}
              </p>
            )}
          </div>

          {/* Close button */}
          <button
            onClick={handleClose}
            className={`
              flex-shrink-0 p-2 rounded-md
              ${styles.icon}
              hover:bg-white/20
              transition-colors duration-200
            `}
            title="Cerrar notificación"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Progress bar */}
          <div
            className={`
              absolute bottom-0 left-0 h-1 rounded-b-xl
              bg-white/30
              animate-pulse
            `}
            style={{
              animation: `shrink ${notification.duration || 5000}ms linear`,
              width: '100%'
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes shrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  )
}

export function ToastContainer() {
  const { notifications } = useNotifications()

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {notifications.map((notification) => (
        <div key={notification.id} className="pointer-events-auto">
          <Toast notification={notification} />
        </div>
      ))}
    </div>
  )
}
