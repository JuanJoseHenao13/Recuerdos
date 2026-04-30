'use client'

import { useState, useEffect, useCallback } from 'react'

type Theme = 'light' | 'dark' | 'system'

interface UseDarkModeReturn {
  theme: Theme
  isDark: boolean
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  systemTheme: 'light' | 'dark'
}

export function useDarkMode(): UseDarkModeReturn {
  const [theme, setThemeState] = useState<Theme>('system')
  const [systemTheme, setSystemTheme] = useState<'light' | 'dark'>('light')

  // Detectar tema del sistema
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    
    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light')
    }

    // Establecer tema inicial del sistema
    setSystemTheme(mediaQuery.matches ? 'dark' : 'light')

    // Escuchar cambios
    mediaQuery.addEventListener('change', handleChange)
    
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Cargar tema desde localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('theme') as Theme
      if (stored && ['light', 'dark', 'system'].includes(stored)) {
        setThemeState(stored)
      }
    } catch (error) {
      console.error('Error loading theme:', error)
    }
  }, [])

  // Guardar tema en localStorage
  useEffect(() => {
    try {
      localStorage.setItem('theme', theme)
    } catch (error) {
      console.error('Error saving theme:', error)
    }
  }, [theme])

  // Aplicar tema al DOM
  useEffect(() => {
    const root = document.documentElement
    
    if (theme === 'system') {
      root.classList.remove('light', 'dark')
      root.classList.add(systemTheme)
    } else {
      root.classList.remove('light', 'dark', systemTheme)
      root.classList.add(theme)
    }

    // Meta tag para tema del navegador
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' || (theme === 'system' && systemTheme === 'dark') ? '#1f2937' : '#ffffff')
    }
  }, [theme, systemTheme])

  // Determinar si está en modo oscuro
  const isDark = theme === 'dark' || (theme === 'system' && systemTheme === 'dark')

  // Cambiar tema
  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme)
  }, [])

  // Toggle entre light/dark
  const toggleTheme = useCallback(() => {
    if (theme === 'system') {
      setTheme(systemTheme === 'dark' ? 'light' : 'dark')
    } else {
      setTheme(theme === 'dark' ? 'light' : 'dark')
    }
  }, [theme, systemTheme])

  return {
    theme,
    isDark,
    setTheme,
    toggleTheme,
    systemTheme
  }
}

// Hook para transiciones de tema
export function useThemeTransition() {
  const [isTransitioning, setIsTransitioning] = useState(false)

  const startTransition = useCallback(() => {
    setIsTransitioning(true)
    
    // Agregar clase de transición
    document.documentElement.classList.add('theme-transitioning')
    
    // Remover clase después de la transición
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning')
      setIsTransitioning(false)
    }, 300)
  }, [])

  return { isTransitioning, startTransition }
}
