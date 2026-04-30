import { useNotifications } from '@/contexts/NotificationContext'

export function useAppNotifications() {
  const { addNotification } = useNotifications()

  const showSuccess = (title: string, message?: string, duration?: number) => {
    addNotification({
      type: 'success',
      title,
      message: message || '',
      duration
    })
  }

  const showError = (title: string, message?: string, duration?: number) => {
    addNotification({
      type: 'error',
      title,
      message: message || '',
      duration
    })
  }

  const showWarning = (title: string, message?: string, duration?: number) => {
    addNotification({
      type: 'warning',
      title,
      message: message || '',
      duration
    })
  }

  const showInfo = (title: string, message?: string, duration?: number) => {
    addNotification({
      type: 'info',
      title,
      message: message || '',
      duration
    })
  }

  return {
    showSuccess,
    showError,
    showWarning,
    showInfo
  }
}
