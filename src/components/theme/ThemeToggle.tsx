'use client'

import { Moon, Sun, Monitor } from 'lucide-react'
import { motion } from 'framer-motion'
import { useDarkMode, useThemeTransition } from '@/hooks/useDarkMode'

type Theme = 'light' | 'dark' | 'system'

interface ThemeToggleProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'button' | 'switch' | 'dropdown'
}

export function ThemeToggle({ 
  className = '', 
  size = 'md', 
  variant = 'button' 
}: ThemeToggleProps) {
  const { theme, isDark, setTheme, toggleTheme } = useDarkMode()
  const { startTransition } = useThemeTransition()

  const handleThemeChange = (newTheme: Theme) => {
    startTransition()
    setTheme(newTheme)
  }

  const handleToggle = () => {
    startTransition()
    toggleTheme()
  }

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  }

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  if (variant === 'switch') {
    return (
      <div className={`relative ${className}`}>
        <button
          onClick={handleToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            isDark ? 'bg-purple-600' : 'bg-gray-200'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              isDark ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
        <span className="sr-only">Cambiar tema</span>
      </div>
    )
  }

  if (variant === 'dropdown') {
    return (
      <div className={`relative ${className}`}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleToggle}
          className={`${sizeClasses[size]} rounded-lg flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600`}
        >
          {isDark ? (
            <Moon className={iconSizes[size]} />
          ) : (
            <Sun className={iconSizes[size]} />
          )}
        </motion.button>

        {/* Dropdown menu */}
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
          <button
            onClick={() => handleThemeChange('light')}
            className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 ${
              theme === 'light' ? 'text-purple-600' : 'text-gray-700 dark:text-gray-300'
            }`}
          >
            <Sun className="w-4 h-4" />
            Claro
          </button>
          <button
            onClick={() => handleThemeChange('dark')}
            className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 ${
              theme === 'dark' ? 'text-purple-600' : 'text-gray-700 dark:text-gray-300'
            }`}
          >
            <Moon className="w-4 h-4" />
            Oscuro
          </button>
          <button
            onClick={() => handleThemeChange('system')}
            className={`w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2 ${
              theme === 'system' ? 'text-purple-600' : 'text-gray-700 dark:text-gray-300'
            }`}
          >
            <Monitor className="w-4 h-4" />
            Sistema
          </button>
        </div>
      </div>
    )
  }

  // Default button variant
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleToggle}
      className={`${sizeClasses[size]} rounded-lg flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 ${className}`}
      title={`Tema actual: ${theme === 'system' ? `Sistema (${isDark ? 'oscuro' : 'claro'})` : theme === 'dark' ? 'oscuro' : 'claro'}`}
    >
      <motion.div
        initial={{ rotate: 0 }}
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <Moon className={iconSizes[size]} />
        ) : (
          <Sun className={iconSizes[size]} />
        )}
      </motion.div>
    </motion.button>
  )
}

// Componente para selector de tema avanzado
export function ThemeSelector({ className = '' }: { className?: string }) {
  const { theme, isDark, setTheme } = useDarkMode()
  const { startTransition } = useThemeTransition()

  const themes: Array<{ value: Theme; label: string; icon: React.ReactNode }> = [
    {
      value: 'light',
      label: 'Claro',
      icon: <Sun className="w-4 h-4" />
    },
    {
      value: 'dark',
      label: 'Oscuro',
      icon: <Moon className="w-4 h-4" />
    },
    {
      value: 'system',
      label: 'Sistema',
      icon: <Monitor className="w-4 h-4" />
    }
  ]

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg p-4 ${className}`}>
      <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
        Tema de la aplicación
      </h3>
      <div className="space-y-2">
        {themes.map(({ value, label, icon }) => (
          <button
            key={value}
            onClick={() => {
              startTransition()
              setTheme(value)
            }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              theme === value
                ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            {icon}
            <span className="text-sm">{label}</span>
            {theme === value && (
              <div className="w-2 h-2 bg-purple-600 rounded-full ml-auto" />
            )}
          </button>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Estado actual: {isDark ? 'Oscuro' : 'Claro'}
        </p>
      </div>
    </div>
  )
}
