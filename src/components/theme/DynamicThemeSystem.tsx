'use client'

import { useState, useEffect, createContext, useContext } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PREMIUM_COLORS, DYNAMIC_THEMES } from '@/styles/palette'

// 🎨 CONTEXTO DE TEMA DINÁMICO
interface DynamicTheme {
  name: string
  primary: string
  secondary: string
  accent: string
  background: string
  text: string
  shadow: string
  gradient: string
  neon: string
  glass: string
}

interface ThemeContextType {
  currentTheme: DynamicTheme
  setTheme: (theme: DynamicTheme) => void
  availableThemes: DynamicTheme[]
  isTransitioning: boolean
  customColors: {
    primary: string
    secondary: string
    accent: string
  }
  updateCustomColors: (colors: Partial<{ primary: string; secondary: string; accent: string }>) => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function useDynamicTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useDynamicTheme must be used within DynamicThemeProvider')
  }
  return context
}

// 🎭 PROVIDER DE TEMA DINÁMICO
interface DynamicThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: string
}

export function DynamicThemeProvider({ children, defaultTheme = 'neon' }: DynamicThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<DynamicTheme>(DYNAMIC_THEMES.neon)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [customColors, setCustomColors] = useState({
    primary: PREMIUM_COLORS.solids.primary.electricBlue,
    secondary: PREMIUM_COLORS.solids.primary.hotPink,
    accent: PREMIUM_COLORS.solids.primary.vibrantPurple
  })

  // Temas predefinidos
  const availableThemes: DynamicTheme[] = [
    {
      name: 'neon',
      primary: PREMIUM_COLORS.solids.primary.electricBlue,
      secondary: PREMIUM_COLORS.solids.secondary.midnightBlue,
      accent: PREMIUM_COLORS.solids.neon.neonCyan,
      background: '#0a0a0a',
      text: '#ffffff',
      shadow: PREMIUM_COLORS.effects.shadows.neon,
      gradient: PREMIUM_COLORS.gradients.primary.neon,
      neon: PREMIUM_COLORS.solids.neon.neonCyan,
      glass: 'rgba(0, 210, 255, 0.1)'
    },
    {
      name: 'sunset',
      primary: PREMIUM_COLORS.solids.primary.sunsetOrange,
      secondary: PREMIUM_COLORS.solids.secondary.platinum,
      accent: PREMIUM_COLORS.solids.primary.electricYellow,
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      text: '#ffffff',
      shadow: PREMIUM_COLORS.effects.shadows.glow,
      gradient: PREMIUM_COLORS.gradients.primary.sunset,
      neon: PREMIUM_COLORS.solids.primary.sunsetOrange,
      glass: 'rgba(255, 179, 71, 0.1)'
    },
    {
      name: 'aurora',
      primary: PREMIUM_COLORS.solids.primary.electricBlue,
      secondary: PREMIUM_COLORS.solids.primary.vibrantPurple,
      accent: PREMIUM_COLORS.solids.primary.cosmicPink,
      background: PREMIUM_COLORS.backgrounds.animated.particles,
      text: '#ffffff',
      shadow: PREMIUM_COLORS.effects.shadows.colored,
      gradient: PREMIUM_COLORS.gradients.primary.aurora,
      neon: PREMIUM_COLORS.solids.primary.electricBlue,
      glass: 'rgba(196, 113, 245, 0.1)'
    },
    {
      name: 'candy',
      primary: PREMIUM_COLORS.solids.primary.cosmicPink,
      secondary: PREMIUM_COLORS.solids.primary.electricYellow,
      accent: PREMIUM_COLORS.solids.primary.hotPink,
      background: 'linear-gradient(135deg, #ff6ec7 0%, #c73e1d 100%)',
      text: '#ffffff',
      shadow: PREMIUM_COLORS.effects.shadows.glow,
      gradient: PREMIUM_COLORS.gradients.primary.candy,
      neon: PREMIUM_COLORS.solids.primary.cosmicPink,
      glass: 'rgba(255, 110, 199, 0.1)'
    },
    {
      name: 'ocean',
      primary: PREMIUM_COLORS.solids.primary.electricBlue,
      secondary: PREMIUM_COLORS.solids.primary.deepViolet,
      accent: PREMIUM_COLORS.solids.neon.neonCyan,
      background: PREMIUM_COLORS.gradients.primary.ocean,
      text: '#ffffff',
      shadow: PREMIUM_COLORS.effects.shadows.neon,
      gradient: PREMIUM_COLORS.gradients.primary.ocean,
      neon: PREMIUM_COLORS.solids.primary.electricBlue,
      glass: 'rgba(0, 210, 255, 0.1)'
    },
    {
      name: 'forest',
      primary: '#71b280',
      secondary: '#134e5e',
      accent: '#90ee90',
      background: PREMIUM_COLORS.gradients.primary.forest,
      text: '#ffffff',
      shadow: '0 8px 32px rgba(113, 178, 128, 0.3)',
      gradient: PREMIUM_COLORS.gradients.primary.forest,
      neon: '#71b280',
      glass: 'rgba(113, 178, 128, 0.1)'
    },
    {
      name: 'galaxy',
      primary: PREMIUM_COLORS.solids.primary.vibrantPurple,
      secondary: PREMIUM_COLORS.solids.primary.deepViolet,
      accent: PREMIUM_COLORS.solids.primary.cosmicPink,
      background: PREMIUM_COLORS.gradients.primary.galaxy,
      text: '#ffffff',
      shadow: PREMIUM_COLORS.effects.shadows.colored,
      gradient: PREMIUM_COLORS.gradients.primary.galaxy,
      neon: PREMIUM_COLORS.solids.primary.vibrantPurple,
      glass: 'rgba(196, 113, 245, 0.1)'
    },
    {
      name: 'fire',
      primary: PREMIUM_COLORS.solids.primary.hotPink,
      secondary: PREMIUM_COLORS.solids.primary.sunsetOrange,
      accent: PREMIUM_COLORS.solids.primary.electricYellow,
      background: PREMIUM_COLORS.gradients.primary.fire,
      text: '#ffffff',
      shadow: PREMIUM_COLORS.effects.shadows.glow,
      gradient: PREMIUM_COLORS.gradients.primary.fire,
      neon: PREMIUM_COLORS.solids.primary.hotPink,
      glass: 'rgba(255, 8, 68, 0.1)'
    }
  ]

  // Aplicar tema al DOM
  useEffect(() => {
    const root = document.documentElement
    
    // Aplicar variables CSS
    root.style.setProperty('--theme-primary', currentTheme.primary)
    root.style.setProperty('--theme-secondary', currentTheme.secondary)
    root.style.setProperty('--theme-accent', currentTheme.accent)
    root.style.setProperty('--theme-background', currentTheme.background)
    root.style.setProperty('--theme-text', currentTheme.text)
    root.style.setProperty('--theme-shadow', currentTheme.shadow)
    root.style.setProperty('--theme-gradient', currentTheme.gradient)
    root.style.setProperty('--theme-neon', currentTheme.neon)
    root.style.setProperty('--theme-glass', currentTheme.glass)
    
    // Aplicar clase de tema
    root.className = root.className.replace(/theme-\w+/g, '') + ` theme-${currentTheme.name}`
    
    // Meta tag para tema del navegador
    const metaThemeColor = document.querySelector('meta[name="theme-color"]')
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', currentTheme.primary)
    }
  }, [currentTheme])

  const setTheme = (theme: DynamicTheme) => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentTheme(theme)
      setIsTransitioning(false)
    }, 300)
  }

  const updateCustomColors = (colors: Partial<{ primary: string; secondary: string; accent: string }>) => {
    const newColors = { ...customColors, ...colors }
    setCustomColors(newColors)
    
    // Crear tema personalizado
    const customTheme: DynamicTheme = {
      name: 'custom',
      primary: newColors.primary,
      secondary: newColors.secondary,
      accent: newColors.accent,
      background: `linear-gradient(135deg, ${newColors.primary}20, ${newColors.secondary}20, ${newColors.accent}20)`,
      text: '#ffffff',
      shadow: `0 8px 32px ${newColors.primary}40`,
      gradient: `linear-gradient(135deg, ${newColors.primary}, ${newColors.secondary}, ${newColors.accent})`,
      neon: newColors.primary,
      glass: `${newColors.primary}20`
    }
    
    setTheme(customTheme)
  }

  return (
    <ThemeContext.Provider value={{
      currentTheme,
      setTheme,
      availableThemes,
      isTransitioning,
      customColors,
      updateCustomColors
    }}>
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className="fixed inset-0 z-50 pointer-events-none"
            style={{ background: currentTheme.primary }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>
      {children}
    </ThemeContext.Provider>
  )
}

// 🎨 SELECTOR DE TEMA ESPECTACULAR
interface ThemeSelectorProps {
  className?: string
  showCustomColors?: boolean
  animated?: boolean
}

export function ThemeSelector({ className = '', showCustomColors = true, animated = true }: ThemeSelectorProps) {
  const { currentTheme, setTheme, availableThemes, customColors, updateCustomColors } = useDynamicTheme()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={`relative ${className}`}>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 rounded-lg border-2"
        style={{
          background: 'var(--theme-glass)',
          borderColor: 'var(--theme-primary)',
          color: 'var(--theme-text)',
          backdropFilter: 'blur(10px)'
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div
          className="w-6 h-6 rounded-full"
          style={{ background: currentTheme.gradient }}
        />
        <span className="font-medium">{currentTheme.name}</span>
        <motion.svg
          className="w-4 h-4"
          animate={{ rotate: isOpen ? 180 : 0 }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </motion.svg>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            className="absolute top-full mt-2 right-0 w-80 rounded-2xl shadow-2xl overflow-hidden z-50"
            style={{
              background: 'var(--theme-background)',
              border: '1px solid var(--theme-primary)',
              backdropFilter: 'blur(20px)'
            }}
          >
            {/* Temas predefinidos */}
            <div className="p-4">
              <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--theme-text)' }}>
                Temas Predefinidos
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {availableThemes.map((theme) => (
                  <motion.button
                    key={theme.name}
                    onClick={() => {
                      setTheme(theme)
                      setIsOpen(false)
                    }}
                    className="relative p-3 rounded-lg border-2"
                    style={{
                      background: theme.gradient,
                      borderColor: currentTheme.name === theme.name ? 'var(--theme-accent)' : 'transparent',
                      transform: currentTheme.name === theme.name ? 'scale(1.1)' : 'scale(1)'
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-xs font-bold text-white drop-shadow-lg">
                      {theme.name}
                    </span>
                    {currentTheme.name === theme.name && (
                      <motion.div
                        className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                        style={{ background: 'var(--theme-accent)' }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Colores personalizados */}
            {showCustomColors && (
              <div className="p-4 border-t" style={{ borderColor: 'var(--theme-primary)' }}>
                <h3 className="text-lg font-bold mb-3" style={{ color: 'var(--theme-text)' }}>
                  Colores Personalizados
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium" style={{ color: 'var(--theme-text)' }}>
                      Primary:
                    </label>
                    <input
                      type="color"
                      value={customColors.primary}
                      onChange={(e) => updateCustomColors({ primary: e.target.value })}
                      className="w-12 h-8 rounded cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium" style={{ color: 'var(--theme-text)' }}>
                      Secondary:
                    </label>
                    <input
                      type="color"
                      value={customColors.secondary}
                      onChange={(e) => updateCustomColors({ secondary: e.target.value })}
                      className="w-12 h-8 rounded cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium" style={{ color: 'var(--theme-text)' }}>
                      Accent:
                    </label>
                    <input
                      type="color"
                      value={customColors.accent}
                      onChange={(e) => updateCustomColors({ accent: e.target.value })}
                      className="w-12 h-8 rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// 🎪 COMPONENTE DE TRANSICIÓN DE TEMA
interface ThemeTransitionProps {
  theme: DynamicTheme
  children: React.ReactNode
}

export function ThemeTransition({ theme, children }: ThemeTransitionProps) {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    setIsVisible(false)
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [theme])

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key={theme.name}
          initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
          transition={{
            duration: 0.5,
            ease: "easeInOut"
          }}
          style={{
            background: theme.background,
            color: theme.text
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// 🌟 COMPONENTE DE INDICADOR DE TEMA
interface ThemeIndicatorProps {
  className?: string
  showName?: boolean
  animated?: boolean
}

export function ThemeIndicator({ className = '', showName = true, animated = true }: ThemeIndicatorProps) {
  const { currentTheme } = useDynamicTheme()

  return (
    <motion.div
      className={`flex items-center gap-2 ${className}`}
      animate={animated ? {
        scale: [1, 1.05, 1],
        opacity: [0.8, 1, 0.8]
      } : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <div
        className="w-3 h-3 rounded-full"
        style={{ background: currentTheme.primary }}
      />
      <div
        className="w-3 h-3 rounded-full"
        style={{ background: currentTheme.secondary }}
      />
      <div
        className="w-3 h-3 rounded-full"
        style={{ background: currentTheme.accent }}
      />
      {showName && (
        <span className="text-sm font-medium" style={{ color: 'var(--theme-text)' }}>
          {currentTheme.name}
        </span>
      )}
    </motion.div>
  )
}
