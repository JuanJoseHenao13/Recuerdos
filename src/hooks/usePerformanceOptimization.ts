'use client'

import { useEffect, useState, useCallback, useRef } from 'react'

// Hook para debounce
export function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const timeoutRef = useRef<NodeJS.Timeout>()
  
  const debouncedCallback = useCallback(
    (...args: Parameters<T>) => {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => callback(...args), delay)
    },
    [callback, delay]
  ) as T

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  return debouncedCallback
}

// Hook para throttle
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T {
  const lastCall = useRef<number>(0)
  
  const throttledCallback = useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now()
      if (now - lastCall.current >= delay) {
        lastCall.current = now
        callback(...args)
      }
    },
    [callback, delay]
  ) as T

  return throttledCallback
}

// Hook para lazy loading de componentes
export function useLazyLoad(
  threshold: number = 0.1
) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)
  const elementRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element || hasLoaded) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true)
          setHasLoaded(true)
          observer.disconnect()
        }
      },
      { threshold }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [threshold, hasLoaded])

  return { elementRef, isIntersecting, hasLoaded }
}

// Hook para prefetching de rutas
export function usePrefetch() {
  const prefetch = useCallback((href: string) => {
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      requestIdleCallback(() => {
        const link = document.createElement('link')
        link.rel = 'prefetch'
        link.href = href
        document.head.appendChild(link)
      })
    }
  }, [])

  return prefetch
}

// Hook para medir rendimiento
export function usePerformanceMonitor() {
  const [metrics, setMetrics] = useState({
    fcp: 0, // First Contentful Paint
    lcp: 0, // Largest Contentful Paint
    fid: 0, // First Input Delay
    cls: 0, // Cumulative Layout Shift
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !('performance' in window)) return

    // Medir First Contentful Paint
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.name === 'first-contentful-paint') {
          setMetrics(prev => ({ ...prev, fcp: entry.startTime }))
        }
      }
    })
    observer.observe({ entryTypes: ['paint'] })

    // Medir Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries()
      const lastEntry = entries[entries.length - 1]
      setMetrics(prev => ({ ...prev, lcp: lastEntry.startTime }))
    })
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] })

    // Medir Cumulative Layout Shift
    let clsValue = 0
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          clsValue += (entry as any).value
        }
      }
      setMetrics(prev => ({ ...prev, cls: clsValue }))
    })
    clsObserver.observe({ entryTypes: ['layout-shift'] })

    return () => {
      observer.disconnect()
      lcpObserver.disconnect()
      clsObserver.disconnect()
    }
  }, [])

  return metrics
}

// Hook para manejar estado de carga
export function useLoadingState<T>(
  asyncFunction: () => Promise<T>
) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const execute = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await asyncFunction()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }, [asyncFunction])

  return { data, loading, error, execute, reset: () => setData(null) }
}

// Hook para virtual scrolling
export function useVirtualScroll<T>({
  items,
  itemHeight,
  containerHeight,
  overscan = 5,
}: {
  items: T[]
  itemHeight: number
  containerHeight: number
  overscan?: number
}) {
  const [scrollTop, setScrollTop] = useState(0)

  const visibleStart = Math.floor(scrollTop / itemHeight)
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight),
    items.length - 1
  )

  const startIndex = Math.max(0, visibleStart - overscan)
  const endIndex = Math.min(items.length - 1, visibleEnd + overscan)

  const visibleItems = items.slice(startIndex, endIndex + 1)

  const totalHeight = items.length * itemHeight
  const offsetY = startIndex * itemHeight

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop)
  }, [])

  return {
    visibleItems,
    totalHeight,
    offsetY,
    handleScroll,
    startIndex,
    endIndex,
  }
}

// Hook para caché en memoria
export function useCache<T>(ttl: number = 5 * 60 * 1000) { // 5 minutos por defecto
  const cache = useRef<Map<string, { data: T; timestamp: number }>>(new Map())

  const get = useCallback((key: string): T | null => {
    const cached = cache.current.get(key)
    if (!cached) return null

    const now = Date.now()
    if (now - cached.timestamp > ttl) {
      cache.current.delete(key)
      return null
    }

    return cached.data
  }, [ttl])

  const set = useCallback((key: string, data: T): void => {
    cache.current.set(key, {
      data,
      timestamp: Date.now(),
    })
  }, [])

  const clear = useCallback((): void => {
    cache.current.clear()
  }, [])

  return { get, set, clear }
}

// Hook para detectar conexión y optimizar carga
export function useNetworkOptimization() {
  const [isOnline, setIsOnline] = useState(true)
  const [connectionType, setConnectionType] = useState<string>('unknown')

  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine)
    const updateConnectionType = () => {
      const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection
      if (connection) {
        setConnectionType(connection.effectiveType || 'unknown')
      }
    }

    updateOnlineStatus()
    updateConnectionType()

    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)
    
    const connection = (navigator as any).connection
    if (connection) {
      connection.addEventListener('change', updateConnectionType)
    }

    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
      if (connection) {
        connection.removeEventListener('change', updateConnectionType)
      }
    }
  }, [])

  const shouldUseLowQuality = useCallback(() => {
    return !isOnline || ['slow-2g', '2g', '3g'].includes(connectionType)
  }, [isOnline, connectionType])

  return { isOnline, connectionType, shouldUseLowQuality }
}

// Hook para manejar errores de forma centralizada
export function useErrorHandler() {
  const handleError = useCallback((error: Error, errorInfo?: any) => {
    console.error('Error capturado:', error, errorInfo)
    
    // Aquí podrías enviar el error a un servicio de monitoreo
    if (typeof window !== 'undefined' && 'gtag' in window) {
      (window as any).gtag('event', 'exception', {
        description: error.message,
        fatal: false,
      })
    }
  }, [])

  const reportError = useCallback((message: string, error?: any) => {
    const errorObj = new Error(message)
    handleError(errorObj, error)
  }, [handleError])

  return { handleError, reportError }
}
