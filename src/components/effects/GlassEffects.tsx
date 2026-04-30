'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { PREMIUM_COLORS } from '@/styles/palette'

// 🌟 COMPONENTE GLASSMORPHISM AVANZADO
interface GlassCardProps {
  children: React.ReactNode
  className?: string
  blur?: number
  opacity?: number
  borderOpacity?: number
  shadowIntensity?: number
  animated?: boolean
  gradient?: string
}

export function GlassCard({
  children,
  className = '',
  blur = 16,
  opacity = 0.1,
  borderOpacity = 0.2,
  shadowIntensity = 0.3,
  animated = true,
  gradient = PREMIUM_COLORS.gradients.primary.galaxy
}: GlassCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={`relative ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      animate={{
        scale: animated && isHovered ? 1.02 : 1,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 20
      }}
    >
      {/* Fondo glassmorphism */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `rgba(255, 255, 255, ${opacity})`,
          backdropFilter: `blur(${blur}px)`,
          WebkitBackdropFilter: `blur(${blur}px)`,
          border: `1px solid rgba(255, 255, 255, ${borderOpacity})`,
          boxShadow: `0 8px 32px rgba(0, 0, 0, ${shadowIntensity})`,
        }}
      />

      {/* Gradiente overlay */}
      <div
        className="absolute inset-0 rounded-2xl opacity-30"
        style={{
          background: gradient,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Efecto de brillo en hover */}
      {animated && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgba(255, 255, 255, ${isHovered ? 0.3 : 0.1}), transparent 70%)`,
            mixBlendMode: 'overlay'
          }}
          animate={{
            opacity: isHovered ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Contenido */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}

// 💎 COMPONENTE NEUMORPHISM AVANZADO
interface NeumorphicCardProps {
  children: React.ReactNode
  className?: string
  variant?: 'flat' | 'pressed' | 'convex' | 'concave'
  size?: 'sm' | 'md' | 'lg'
  color?: string
  intensity?: number
  animated?: boolean
}

export function NeumorphicCard({
  children,
  className = '',
  variant = 'flat',
  size = 'md',
  color = '#f0f0f0',
  intensity = 1,
  animated = true
}: NeumorphicCardProps) {
  const [isPressed, setIsPressed] = useState(false)

  const sizes = {
    sm: { padding: '12px', borderRadius: '8px' },
    md: { padding: '20px', borderRadius: '16px' },
    lg: { padding: '32px', borderRadius: '24px' }
  }

  const getShadows = () => {
    const baseShadow = `${intensity * 8}px ${intensity * 8}px ${intensity * 16}px rgba(0, 0, 0, 0.1)`
    const highlightShadow = `${intensity * -8}px ${intensity * -8}px ${intensity * 16}px rgba(255, 255, 255, 0.9)`

    switch (variant) {
      case 'flat':
        return {
          boxShadow: `${baseShadow}, ${highlightShadow}`,
          background: color
        }
      case 'pressed':
        return {
          boxShadow: `inset ${intensity * 8}px ${intensity * 8}px ${intensity * 16}px rgba(0, 0, 0, 0.1), inset ${intensity * -8}px ${intensity * -8}px ${intensity * 16}px rgba(255, 255, 255, 0.9)`,
          background: color
        }
      case 'convex':
        return {
          boxShadow: `${baseShadow}, ${highlightShadow}`,
          background: `linear-gradient(145deg, ${color}, ${adjustColor(color, -20)})`
        }
      case 'concave':
        return {
          boxShadow: `inset ${baseShadow}, inset ${highlightShadow}`,
          background: `linear-gradient(145deg, ${adjustColor(color, -20)}, ${color})`
        }
      default:
        return { boxShadow: baseShadow, background: color }
    }
  }

  const adjustColor = (color: string, amount: number) => {
    const num = parseInt(color.replace('#', ''), 16)
    const r = Math.min(255, Math.max(0, (num >> 16) + amount))
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount))
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount))
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
  }

  return (
    <motion.div
      className={`relative ${className}`}
      style={{
        ...sizes[size],
        ...getShadows(),
        transition: 'all 0.3s ease'
      }}
      whileTap={animated ? { scale: 0.98 } : {}}
      onTapStart={() => setIsPressed(true)}
      onTap={() => setIsPressed(false)}
      animate={{
        boxShadow: variant === 'flat' && isPressed
          ? `inset ${intensity * 4}px ${intensity * 4}px ${intensity * 8}px rgba(0, 0, 0, 0.1), inset ${intensity * -4}px ${intensity * -4}px ${intensity * 8}px rgba(255, 255, 255, 0.9)`
          : getShadows().boxShadow
      }}
    >
      {children}
    </motion.div>
  )
}

// ✨ COMPONENTE BOTÓN GLASSMORPHISM CON EFECTOS ESPECTACULARES
interface GlassButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  variant?: 'primary' | 'secondary' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
  glowEffect?: boolean
  gradient?: string
}

export function GlassButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  animated = true,
  glowEffect = true,
  gradient = PREMIUM_COLORS.gradients.primary.neon
}: GlassButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  const variants = {
    primary: {
      background: `rgba(99, 102, 241, 0.1)`,
      border: 'rgba(99, 102, 241, 0.3)',
      glow: 'rgba(99, 102, 241, 0.5)'
    },
    secondary: {
      background: `rgba(236, 72, 153, 0.1)`,
      border: 'rgba(236, 72, 153, 0.3)',
      glow: 'rgba(236, 72, 153, 0.5)'
    },
    accent: {
      background: `rgba(34, 197, 94, 0.1)`,
      border: 'rgba(34, 197, 94, 0.3)',
      glow: 'rgba(34, 197, 94, 0.5)'
    }
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const currentVariant = variants[variant]

  return (
    <motion.button
      className={`relative overflow-hidden ${sizes[size]} ${className}`}
      onClick={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={animated ? { scale: 1.05 } : {}}
      whileTap={animated ? { scale: 0.95 } : {}}
      style={{
        background: currentVariant.background,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `1px solid ${currentVariant.border}`,
        borderRadius: '12px',
        color: '#ffffff',
        fontWeight: 500,
        transition: 'all 0.3s ease'
      }}
    >
      {/* Gradiente animado */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: gradient,
          opacity: isHovered ? 0.3 : 0.1,
          transition: 'opacity 0.3s ease'
        }}
      />

      {/* Efecto de brillo */}
      {glowEffect && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${currentVariant.glow}40, transparent 70%)`,
            filter: 'blur(20px)'
          }}
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1.2 : 1
          }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Efecto de onda */}
      {animated && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)'
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: isHovered ? 1.5 : 0, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.5 }}
        />
      )}

      {/* Contenido */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}

// 🌊 COMPONENTE CONTAINER GLASSMORPHISM CON EFECTOS DE ONDA
interface GlassContainerProps {
  children: React.ReactNode
  className?: string
  waveEffect?: boolean
  particleEffect?: boolean
  gradient?: string
}

export function GlassContainer({
  children,
  className = '',
  waveEffect = true,
  particleEffect = true,
  gradient = PREMIUM_COLORS.gradients.primary.aurora
}: GlassContainerProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Fondo principal */}
      <div
        className="absolute inset-0 rounded-3xl"
        style={{
          background: `rgba(255, 255, 255, 0.05)`,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}
      />

      {/* Gradiente overlay */}
      <div
        className="absolute inset-0 rounded-3xl opacity-20"
        style={{
          background: gradient,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Efecto de onda */}
      {waveEffect && (
        <motion.div
          className="absolute inset-0 rounded-3xl overflow-hidden"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}

      {/* Partículas flotantes */}
      {particleEffect && (
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.6
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() * 10 - 5, 0],
                opacity: [0.6, 1, 0.6]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      )}

      {/* Contenido */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

// 🎨 COMPONENTE TARJETA HOLOGRÁFICA
interface HolographicCardProps {
  children: React.ReactNode
  className?: string
  intensity?: number
  animated?: boolean
}

export function HolographicCard({
  children,
  className = '',
  intensity = 0.7,
  animated = true
}: HolographicCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className={`relative ${className}`}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      animate={{
        rotateY: animated && isHovered ? 5 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20
      }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {/* Efecto holográfico base */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `linear-gradient(135deg, 
            rgba(0, 210, 255, ${intensity * 0.3}) 0%, 
            rgba(196, 113, 245, ${intensity * 0.3}) 25%, 
            rgba(255, 8, 68, ${intensity * 0.3}) 50%, 
            rgba(255, 179, 71, ${intensity * 0.3}) 75%, 
            rgba(0, 210, 255, ${intensity * 0.3}) 100%)`,
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
        }}
      />

      {/* Efecto de brillo animado */}
      {animated && (
        <motion.div
          className="absolute inset-0 rounded-2xl"
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.5) 50%, transparent 70%)',
            transform: 'translateX(-100%)'
          }}
          animate={{
            transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)'
          }}
          transition={{
            duration: 0.6,
            ease: "easeInOut"
          }}
        />
      )}

      {/* Efecto de profundidad */}
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background: `radial-gradient(circle at 50% 50%, rgba(255, 255, 255, ${isHovered ? 0.2 : 0.1}) 0%, transparent 70%)`,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Contenido */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}
