'use client'

import { motion, useScroll, useTransform, useSpring, MotionValue } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { PREMIUM_COLORS } from '@/styles/palette'

// 🎭 COMPONENTE 3D CARD CON EFECTOS ESPECTACULARES
interface AnimatedCard3DProps {
  children: React.ReactNode
  className?: string
  intensity?: number
  glowColor?: string
  enableParallax?: boolean
  enableTilt?: boolean
  enableGlow?: boolean
}

export function AnimatedCard3D({
  children,
  className = '',
  intensity = 15,
  glowColor = PREMIUM_COLORS.solids.primary.electricBlue,
  enableParallax = true,
  enableTilt = true,
  enableGlow = true
}: AnimatedCard3DProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    const x = (e.clientX - centerX) / (rect.width / 2)
    const y = (e.clientY - centerY) / (rect.height / 2)

    setMousePosition({ x, y })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
    setIsHovered(false)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  return (
    <motion.div
      ref={cardRef}
      className={`relative ${className}`}
      onMouseMove={enableTilt ? handleMouseMove : undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      <motion.div
        animate={{
          rotateX: enableTilt ? -mousePosition.y * intensity : 0,
          rotateY: enableTilt ? mousePosition.x * intensity : 0,
          scale: isHovered ? 1.05 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
          mass: 1
        }}
        style={{
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full"
      >
        {/* Efecto de brillo */}
        {enableGlow && (
          <motion.div
            className="absolute inset-0 rounded-2xl opacity-0"
            style={{
              background: `radial-gradient(circle at ${50 + mousePosition.x * 20}% ${50 + mousePosition.y * 20}%, ${glowColor}40, transparent 70%)`,
              filter: 'blur(20px)',
              zIndex: -1
            }}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1.2 : 1
            }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Efecto holográfico */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0"
          style={{
            background: `linear-gradient(135deg, ${glowColor}20, transparent, ${glowColor}20)`,
            mixBlendMode: 'overlay'
          }}
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Contenido */}
        <div className="relative z-10">
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}

// 🌊 COMPONENTE PARALLAX AVANZADO
interface ParallaxLayerProps {
  children: React.ReactNode
  speed?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  className?: string
  offset?: number
}

export function ParallaxLayer({
  children,
  speed = 0.5,
  direction = 'up',
  className = '',
  offset = 0
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const transforms = {
    up: useTransform(scrollYProgress, [0, 1], [0, -speed * 100]),
    down: useTransform(scrollYProgress, [0, 1], [0, speed * 100]),
    left: useTransform(scrollYProgress, [0, 1], [0, -speed * 100]),
    right: useTransform(scrollYProgress, [0, 1], [0, speed * 100])
  }

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 1.2])

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        style={{
          y: transforms[direction],
          opacity,
          scale,
          transform: `translateY(${transforms[direction].get()}px) scale(${scale.get()})`,
        }}
        >
        {children}
      </motion.div>
    </div>
  )
}

// ✨ COMPONENTE DE PARTÍCULAS FLOTANTES
interface FloatingParticlesProps {
  count?: number
  colors?: string[]
  size?: number
  speed?: number
  className?: string
}

export function FloatingParticles({
  count = 20,
  colors = [PREMIUM_COLORS.solids.primary.electricBlue, PREMIUM_COLORS.solids.primary.hotPink, PREMIUM_COLORS.solids.primary.vibrantPurple],
  size = 4,
  speed = 1,
  className = ''
}: FloatingParticlesProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full"
          style={{
            width: size + Math.random() * size,
            height: size + Math.random() * size,
            backgroundColor: colors[Math.floor(Math.random() * colors.length)],
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: 'blur(1px)',
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: speed * (3 + Math.random() * 2),
            repeat: Infinity,
            delay: Math.random() * speed * 2,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}

// 🌟 COMPONENTE DE EFECTO AURORA
interface AuroraEffectProps {
  colors?: string[]
  intensity?: number
  speed?: number
  className?: string
}

export function AuroraEffect({
  colors = ['#00d2ff', '#c471f5', '#ff0844'],
  intensity = 0.5,
  speed = 10,
  className = ''
}: AuroraEffectProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {colors.map((color, index) => (
        <motion.div
          key={index}
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at ${30 + index * 20}% ${40 + index * 10}%, ${color}${Math.floor(intensity * 255).toString(16)}, transparent 70%)`,
            filter: 'blur(40px)',
          }}
          animate={{
            opacity: [0, intensity, 0],
            scale: [1, 1.5, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: speed,
            repeat: Infinity,
            delay: index * speed / 3,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  )
}

// 🎪 COMPONENTE DE HERO 3D CON EFECTOS ESPECTACULARES
interface Hero3DProps {
  children: React.ReactNode
  background?: string
  particles?: boolean
  aurora?: boolean
  className?: string
}

export function Hero3D({
  children,
  background = PREMIUM_COLORS.gradients.primary.galaxy,
  particles = true,
  aurora = true,
  className = ''
}: Hero3DProps) {
  return (
    <div 
      className={`relative min-h-screen overflow-hidden ${className}`}
      style={{
        background,
      }}
    >
      {/* Efecto Aurora */}
      {aurora && <AuroraEffect />}

      {/* Partículas flotantes */}
      {particles && <FloatingParticles count={30} />}

      {/* Efecto de ondas */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at 50% 50%, transparent 0%, rgba(0,0,0,0.4) 100%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Contenido */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

// 🎨 COMPONENTE DE TEXTO ANIMADO CON EFECTOS 3D
interface AnimatedTextProps {
  text: string
  className?: string
  gradient?: string
  glowEffect?: boolean
  animationType?: 'wave' | 'glow' | 'float' | 'rotate'
}

export function AnimatedText({
  text,
  className = '',
  gradient = PREMIUM_COLORS.gradients.primary.neon,
  glowEffect = true,
  animationType = 'wave'
}: AnimatedTextProps) {
  const letters = text.split('')

  const letterVariants = {
    wave: {
      hidden: { y: 50, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: {
          type: "spring" as const,
          stiffness: 400,
          damping: 20
        }
      }
    },
    glow: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          type: "spring" as const,
          stiffness: 300,
          damping: 20
        }
      }
    },
    float: {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: [0, -10, 0],
        opacity: 1,
        transition: {
          type: "spring" as const,
          stiffness: 200,
          damping: 20
        }
      }
    },
    rotate: {
      hidden: { rotateX: 90, opacity: 0 },
      visible: {
        rotateX: 0,
        opacity: 1,
        transition: {
          type: "spring" as const,
          stiffness: 200,
          damping: 20
        }
      }
    }
  }

  return (
    <div className={`inline-block ${className}`}>
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          className="inline-block"
          style={{
            background: gradient,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: glowEffect ? 'drop-shadow(0 0 10px rgba(0, 210, 255, 0.5))' : 'none',
          }}
          variants={letterVariants[animationType]}
          initial="hidden"
          animate="visible"
          custom={index}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </div>
  )
}

// 🌊 COMPONENTE DE EFECTO ONDA LIQUIDA
interface LiquidWaveProps {
  color?: string
  amplitude?: number
  frequency?: number
  speed?: number
  className?: string
}

export function LiquidWave({
  color = PREMIUM_COLORS.solids.primary.electricBlue,
  amplitude = 20,
  frequency = 0.02,
  speed = 2,
  className = ''
}: LiquidWaveProps) {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset(prev => prev + 0.1)
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const generatePath = (y: number) => {
    let path = `M 0 ${y}`
    for (let x = 0; x <= 100; x += 1) {
      const waveY = y + Math.sin((x * frequency) + offset) * amplitude
      path += ` L ${x} ${waveY}`
    }
    return path
  }

  return (
    <svg className={`absolute inset-0 ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none">
      <motion.path
        d={generatePath(50)}
        fill={color}
        fillOpacity={0.3}
        animate={{
          d: [generatePath(50), generatePath(45), generatePath(50)]
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.path
        d={generatePath(60)}
        fill={color}
        fillOpacity={0.2}
        animate={{
          d: [generatePath(60), generatePath(55), generatePath(60)]
        }}
        transition={{
          duration: speed * 1.2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </svg>
  )
}
