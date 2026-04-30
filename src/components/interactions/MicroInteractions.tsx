'use client'

import { motion, useSpring, useMotionValue, useTransform, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { PREMIUM_COLORS } from '@/styles/palette'

// 🎯 BOTÓN CON FÍSICA DE RESORTE AVANZADA
interface SpringButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
  variant?: 'bounce' | 'elastic' | 'wobble' | 'pulse' | 'glow'
  intensity?: number
  color?: string
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

export function SpringButton({
  children,
  onClick,
  className = '',
  variant = 'bounce',
  intensity = 1,
  color = PREMIUM_COLORS.solids.primary.electricBlue,
  size = 'md',
  disabled = false
}: SpringButtonProps) {
  const [isPressed, setIsPressed] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const sizes = {
    sm: { padding: '8px 16px', fontSize: '14px' },
    md: { padding: '12px 24px', fontSize: '16px' },
    lg: { padding: '16px 32px', fontSize: '18px' }
  }

  const variants = {
    bounce: {
      whileHover: { scale: 1.05, rotate: [-1, 1, -1] },
      whileTap: { scale: 0.95, rotate: [0, -10, 10, -10, 0] },
      transition: { type: 'spring', stiffness: 400, damping: 10 }
    },
    elastic: {
      whileHover: { scale: 1.1, skewX: [-5, 5, -5] },
      whileTap: { scale: 0.9, skewX: [0, 15, -15, 15, 0] },
      transition: { type: 'spring', stiffness: 300, damping: 15 }
    },
    wobble: {
      whileHover: { rotate: [0, -5, 5, -5, 0] },
      whileTap: { rotate: [0, -15, 15, -15, 0], scale: 0.95 },
      transition: { type: 'spring', stiffness: 200, damping: 8 }
    },
    pulse: {
      whileHover: { scale: [1, 1.1, 1] },
      whileTap: { scale: 0.9 },
      transition: { type: 'spring', stiffness: 500, damping: 20 }
    },
    glow: {
      whileHover: { 
        scale: 1.05,
        boxShadow: `0 0 30px ${color}80, 0 0 60px ${color}40`
      },
      whileTap: { scale: 0.95 },
      transition: { type: 'spring', stiffness: 400, damping: 15 }
    }
  }

  return (
    <motion.button
      className={`relative overflow-hidden ${className}`}
      style={{
        ...sizes[size],
        background: `linear-gradient(135deg, ${color}, ${adjustColor(color, -20)})`,
        border: 'none',
        borderRadius: '12px',
        color: 'white',
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transformOrigin: 'center'
      }}
      {...variants[variant]}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onTapStart={() => setIsPressed(true)}
      onTap={() => setIsPressed(false)}
      onClick={onClick}
      disabled={disabled}
    >
      {/* Efecto de onda */}
      <AnimatePresence>
        {isPressed && (
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%)'
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>

      {/* Efecto de brillo */}
      {variant === 'glow' && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)`,
            transform: 'translateX(-100%)'
          }}
          animate={{
            transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)'
          }}
          transition={{ duration: 0.6 }}
        />
      )}

      {/* Contenido */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}

// 🎨 INPUT CON EFECTOS LÍQUIDOS
interface LiquidInputProps {
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
  type?: 'text' | 'email' | 'password'
  color?: string
  animated?: boolean
}

export function LiquidInput({
  value,
  onChange,
  placeholder = '',
  className = '',
  type = 'text',
  color = PREMIUM_COLORS.solids.primary.electricBlue,
  animated = true
}: LiquidInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className={`relative ${className}`}>
      <motion.input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-full px-4 py-3 bg-transparent border-2 rounded-lg text-white placeholder-gray-400 focus:outline-none"
        style={{
          borderColor: isFocused ? color : 'rgba(255, 255, 255, 0.2)',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)'
        }}
        animate={{
          scale: isHovered ? 1.02 : 1,
          boxShadow: isFocused ? `0 0 20px ${color}60` : 'none'
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      />

      {/* Efecto líquido */}
      {animated && (
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${color}40, transparent)`,
            opacity: isFocused ? 1 : 0,
            transform: 'scale(1.1)',
            filter: 'blur(20px)'
          }}
          animate={{
            opacity: isFocused ? [0.5, 1, 0.5] : 0,
            scale: isFocused ? [1, 1.2, 1] : 1
          }}
          transition={{
            duration: 2,
            repeat: isFocused ? Infinity : 0,
            ease: "easeInOut"
          }}
        />
      )}
    </div>
  )
}

// 🎯 TARJETA CON EFECTO MAGNÉTICO
interface MagneticCardProps {
  children: React.ReactNode
  className?: string
  strength?: number
  radius?: number
}

export function MagneticCard({
  children,
  className = '',
  strength = 0.3,
  radius = 200
}: MagneticCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distance = Math.sqrt(
      Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
    )

    if (distance < radius) {
      const force = (radius - distance) / radius
      const x = (e.clientX - centerX) * force * strength
      const y = (e.clientY - centerY) * force * strength

      setMousePosition({ x, y })
    } else {
      setMousePosition({ x: 0, y: 0 })
    }
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
  }

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: mousePosition.x,
        y: mousePosition.y,
        rotateX: -mousePosition.y * 0.1,
        rotateY: mousePosition.x * 0.1,
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        mass: 1
      }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {children}
    </motion.div>
  )
}

// 🌊 CONTADOR CON ANIMACIÓN FLUIDA
interface FluidCounterProps {
  value: number
  maxValue?: number
  className?: string
  color?: string
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
}

export function FluidCounter({
  value,
  maxValue = 100,
  className = '',
  color = PREMIUM_COLORS.solids.primary.electricBlue,
  size = 'md',
  animated = true
}: FluidCounterProps) {
  const displayValue = useMotionValue(value)
  const rounded = useTransform(displayValue, latest => Math.round(latest))
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    if (animated) {
      setIsAnimating(true)
      displayValue.set(value)
      setTimeout(() => setIsAnimating(false), 500)
    }
  }, [value, animated, displayValue])

  const sizes = {
    sm: { fontSize: '24px', padding: '8px 16px' },
    md: { fontSize: '32px', padding: '12px 24px' },
    lg: { fontSize: '48px', padding: '16px 32px' }
  }

  const percentage = (value / maxValue) * 100

  return (
    <motion.div
      className={`relative ${className}`}
      style={{
        ...sizes[size],
        background: `conic-gradient(from 0deg, ${color} ${percentage * 3.6}deg, rgba(255,255,255,0.1) ${percentage * 3.6}deg)`,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
        position: 'relative'
      }}
      animate={{
        scale: isAnimating ? [1, 1.2, 1] : 1,
        rotate: isAnimating ? [0, 360] : 0
      }}
      transition={{
        duration: 0.5,
        ease: "easeInOut"
      }}
    >
      {/* Círculo interior */}
      <div
        style={{
          position: 'absolute',
          inset: '4px',
          background: 'rgba(0, 0, 0, 0.8)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <motion.span
          style={{ fontSize: sizes[size].fontSize }}
          animate={{
            scale: isAnimating ? [1, 1.3, 1] : 1
          }}
          transition={{ duration: 0.3 }}
        >
          {rounded}
        </motion.span>
      </div>

      {/* Efecto de pulso */}
      {animated && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            border: `2px solid ${color}`,
            opacity: 0.6
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 0, 0.6]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
    </motion.div>
  )
}

// 🎯 SLIDER CON EFECTO ELÁSTICO
interface ElasticSliderProps {
  value: number
  onChange?: (value: number) => void
  min?: number
  max?: number
  className?: string
  color?: string
  showValue?: boolean
}

export function ElasticSlider({
  value,
  onChange,
  min = 0,
  max = 100,
  className = '',
  color = PREMIUM_COLORS.solids.primary.electricBlue,
  showValue = true
}: ElasticSliderProps) {
  const [isDragging, setIsDragging] = useState(false)
  const percentage = ((value - min) / (max - min)) * 100

  return (
    <div className={`relative ${className}`}>
      {/* Track */}
      <div
        className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full"
        style={{
          background: `linear-gradient(to right, ${color} ${percentage}%, rgba(0,0,0,0.1) ${percentage}%)`
        }}
      />

      {/* Thumb */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full cursor-grab"
        style={{
          left: `${percentage}%`,
          transform: 'translateX(-50%)',
          background: color,
          boxShadow: `0 0 20px ${color}80`
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        whileDrag={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          scale: isDragging ? 1.2 : 1
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      />

      {/* Valor */}
      {showValue && (
        <motion.div
          className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded text-sm font-medium"
          style={{
            background: color,
            color: 'white'
          }}
          animate={{
            scale: isDragging ? 1.1 : 1,
            opacity: isDragging ? 1 : 0.8
          }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          {value}
        </motion.div>
      )}
    </div>
  )
}

// 🎨 SWITCH CON EFECTO 3D
interface Switch3DProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  className?: string
  color?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Switch3D({
  checked = false,
  onChange,
  className = '',
  color = PREMIUM_COLORS.solids.primary.electricBlue,
  size = 'md'
}: Switch3DProps) {
  const [isChecked, setIsChecked] = useState(checked)

  const sizes = {
    sm: { width: '40px', height: '20px', thumb: '12px' },
    md: { width: '60px', height: '30px', thumb: '18px' },
    lg: { width: '80px', height: '40px', thumb: '24px' }
  }

  const currentSize = sizes[size]

  const handleToggle = () => {
    const newState = !isChecked
    setIsChecked(newState)
    onChange?.(newState)
  }

  return (
    <motion.button
      className={`relative rounded-full cursor-pointer ${className}`}
      style={{
        ...currentSize,
        background: isChecked ? color : 'rgba(0, 0, 0, 0.3)',
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
      onClick={handleToggle}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {/* Thumb */}
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow-lg"
        style={{
          width: currentSize.thumb,
          height: currentSize.thumb,
          left: isChecked ? `calc(100% - ${currentSize.thumb}px - 2px)` : '2px',
          transform: 'translateZ(20px)',
          boxShadow: isChecked ? `0 0 20px ${color}80` : '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}
        animate={{
          rotateY: isChecked ? 180 : 0,
          scale: isChecked ? 1.1 : 1
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      />

      {/* Efecto de brillo */}
      {isChecked && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, ${color}40, transparent 70%)`,
            filter: 'blur(10px)'
          }}
          animate={{
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}
    </motion.button>
  )
}

// 🎯 UTILIDAD PARA AJUSTAR COLORES
function adjustColor(color: string, amount: number): string {
  const num = parseInt(color.replace('#', ''), 16)
  const r = Math.min(255, Math.max(0, (num >> 16) + amount))
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount))
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
