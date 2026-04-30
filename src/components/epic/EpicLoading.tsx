'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { PREMIUM_COLORS } from '@/styles/palette'

// 🎪 LOADING SCREEN ESPECTACULAR
interface EpicLoadingScreenProps {
  isLoading: boolean
  onLoadingComplete?: () => void
  type?: 'particles' | 'glitch' | 'matrix' | 'cosmic' | 'neon' | 'hologram'
  message?: string
  progress?: number
  className?: string
}

export function EpicLoadingScreen({
  isLoading,
  onLoadingComplete,
  type = 'cosmic',
  message = 'Cargando experiencia...',
  progress,
  className = ''
}: EpicLoadingScreenProps) {
  const [internalProgress, setInternalProgress] = useState(0)

  useEffect(() => {
    if (progress !== undefined) {
      setInternalProgress(progress)
    } else {
      // Simulación de progreso
      const interval = setInterval(() => {
        setInternalProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + Math.random() * 15
        })
      }, 300)

      return () => clearInterval(interval)
    }
  }, [progress])

  const renderLoadingContent = () => {
    switch (type) {
      case 'particles':
        return <ParticlesLoading message={message} progress={internalProgress} />
      case 'glitch':
        return <GlitchLoading message={message} progress={internalProgress} />
      case 'matrix':
        return <MatrixLoading message={message} progress={internalProgress} />
      case 'cosmic':
        return <CosmicLoading message={message} progress={internalProgress} />
      case 'neon':
        return <NeonLoading message={message} progress={internalProgress} />
      case 'hologram':
        return <HologramLoading message={message} progress={internalProgress} />
      default:
        return <CosmicLoading message={message} progress={internalProgress} />
    }
  }

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className={`fixed inset-0 z-50 flex items-center justify-center ${className}`}
          style={{
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0f3460 100%)'
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {renderLoadingContent()}
          
          {/* Completion callback */}
          {internalProgress >= 100 && onLoadingComplete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onAnimationComplete={onLoadingComplete}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// 🌟 LOADING COSMIC
function CosmicLoading({ message, progress }: { message: string; progress: number }) {
  return (
    <div className="text-center">
      {/* Sistema solar animado */}
      <div className="relative w-64 h-64 mx-auto mb-8">
        {/* Sol central */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: PREMIUM_COLORS.gradients.primary.fire,
            boxShadow: '0 0 60px #ff0844, 0 0 100px #ff084440'
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: 360
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Planetas orbitando */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full"
            style={{
              background: PREMIUM_COLORS.solids.neon.neonCyan,
              boxShadow: `0 0 20px ${PREMIUM_COLORS.solids.neon.neonCyan}`
            }}
            animate={{
              rotate: 360,
              x: [0, Math.cos((i * Math.PI) / 2) * 80],
              y: [0, Math.sin((i * Math.PI) / 2) * 80]
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5
            }}
          />
        ))}

        {/* Anillos */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-48 h-48 -translate-x-1/2 -translate-y-1/2 border-2 rounded-full"
          style={{
            borderColor: PREMIUM_COLORS.solids.primary.vibrantPurple,
            opacity: 0.3
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Mensaje */}
      <motion.h2
        className="text-2xl font-bold text-white mb-4"
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {message}
      </motion.h2>

      {/* Barra de progreso */}
      <div className="w-64 h-2 mx-auto bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: PREMIUM_COLORS.gradients.primary.neon
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Porcentaje */}
      <motion.div
        className="text-white/60 text-sm mt-2"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        {Math.round(progress)}%
      </motion.div>
    </div>
  )
}

// 🌊 LOADING NEON
function NeonLoading({ message, progress }: { message: string; progress: number }) {
  return (
    <div className="text-center">
      {/* Logo neon animado */}
      <motion.div
        className="text-6xl font-bold mb-8"
        style={{
          background: PREMIUM_COLORS.gradients.primary.neon,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 30px #00d2ff)',
          textShadow: '0 0 60px #00d2ff'
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.8, 1, 0.8]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        TUS RECUERDOS
      </motion.div>

      {/* Líneas neon */}
      <div className="relative w-64 h-32 mx-auto mb-8">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 rounded-full"
            style={{
              background: PREMIUM_COLORS.solids.neon.neonCyan,
              boxShadow: `0 0 20px ${PREMIUM_COLORS.solids.neon.neonCyan}`,
              width: `${100 - i * 15}%`,
              left: `${i * 7.5}%`,
              top: `${i * 8}px`
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scaleX: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Mensaje con efecto glitch */}
      <motion.h2
        className="text-2xl font-bold text-white mb-4"
        animate={{
          textShadow: [
            '0 0 10px #00d2ff',
            '0 0 20px #ff0844',
            '0 0 10px #00d2ff'
          ]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {message}
      </motion.h2>

      {/* Barra de progreso neon */}
      <div className="w-64 h-3 mx-auto bg-black/50 rounded-full overflow-hidden border border-cyan-500/50">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, #00d2ff, #ff0844, #00d2ff)',
            backgroundSize: '200% 100%',
            boxShadow: '0 0 20px #00d2ff'
          }}
          initial={{ width: '0%', backgroundPosition: '0% 0%' }}
          animate={{ 
            width: `${progress}%`,
            backgroundPosition: '200% 0%'
          }}
          transition={{ 
            width: { duration: 0.5 },
            backgroundPosition: { duration: 2, repeat: Infinity }
          }}
        />
      </div>
    </div>
  )
}

// 🎭 LOADING GLITCH
function GlitchLoading({ message, progress }: { message: string; progress: number }) {
  return (
    <div className="text-center">
      {/* Texto con efecto glitch */}
      <div className="relative mb-8">
        <motion.h1
          className="text-6xl font-bold"
          style={{
            color: PREMIUM_COLORS.solids.primary.electricBlue,
            textShadow: '2px 2px 0 #ff0844, -2px -2px 0 #00ff88'
          }}
          animate={{
            x: [0, 2, -2, 0],
            y: [0, -2, 2, 0]
          }}
          transition={{
            duration: 0.1,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          CARGANDO
        </motion.h1>

        {/* Efectos de glitch */}
        <motion.h1
          className="absolute top-0 left-0 text-6xl font-bold"
          style={{
            color: PREMIUM_COLORS.solids.primary.hotPink,
            clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)'
          }}
          animate={{
            x: [0, -5, 5, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 0.2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          CARGANDO
        </motion.h1>

        <motion.h1
          className="absolute top-0 left-0 text-6xl font-bold"
          style={{
            color: PREMIUM_COLORS.solids.neon.neonCyan,
            clipPath: 'polygon(0 55%, 100% 55%, 100% 100%, 0 100%)'
          }}
          animate={{
            x: [0, 5, -5, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 0.3,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          CARGANDO
        </motion.h1>
      </div>

      {/* Barras de progreso glitch */}
      <div className="relative w-64 h-4 mx-auto mb-4">
        <div className="absolute inset-0 bg-black/50 border border-cyan-500/50 rounded" />
        <motion.div
          className="absolute inset-0 rounded"
          style={{
            background: 'linear-gradient(90deg, #00d2ff, #ff0844)',
            clipPath: `polygon(0 0, ${progress}% 0, ${progress}% 100%, 0 100%)`
          }}
          animate={{
            clipPath: [
              `polygon(0 0, ${progress}% 0, ${progress}% 100%, 0 100%)`,
              `polygon(0 0, ${progress}% 0, ${progress}% 100%, 0 100%)`,
              `polygon(0 0, ${progress + 5}% 0, ${progress - 5}% 100%, 0 100%)`,
              `polygon(0 0, ${progress}% 0, ${progress}% 100%, 0 100%)`
            ]
          }}
          transition={{
            duration: 0.1,
            repeat: Infinity
          }}
        />
      </div>

      {/* Mensaje glitch */}
      <motion.p
        className="text-white text-lg"
        animate={{
          opacity: [1, 0.8, 1],
          textShadow: [
            'none',
            '2px 2px 0 #ff0844',
            'none'
          ]
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity
        }}
      >
        {message}
      </motion.p>
    </div>
  )
}

// 🌐 LOADING MATRIX
function MatrixLoading({ message, progress }: { message: string; progress: number }) {
  const [columns, setColumns] = useState<Array<{ chars: string[]; speed: number }>>([])

  useEffect(() => {
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
    const newColumns = Array.from({ length: 30 }, () => ({
      chars: Array.from({ length: 20 }, () => chars[Math.floor(Math.random() * chars.length)]),
      speed: Math.random() * 2 + 1
    }))
    setColumns(newColumns)
  }, [])

  return (
    <div className="text-center">
      {/* Efecto Matrix */}
      <div className="relative w-64 h-64 mx-auto mb-8 overflow-hidden rounded-lg">
        <div className="absolute inset-0 bg-black/80" />
        {columns.map((column, i) => (
          <motion.div
            key={i}
            className="absolute text-green-500 text-xs font-mono"
            style={{ left: `${i * 3.3}%` }}
            animate={{
              y: [-200, 300]
            }}
            transition={{
              duration: column.speed,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 2
            }}
          >
            {column.chars.map((char, j) => (
              <div key={j} className="leading-4">
                {char}
              </div>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Mensaje Matrix */}
      <motion.h2
        className="text-2xl font-bold text-green-500 mb-4 font-mono"
        animate={{
          textShadow: [
            '0 0 10px #00ff00',
            '0 0 20px #00ff00',
            '0 0 10px #00ff00'
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
      >
        {message}
      </motion.h2>

      {/* Barra de progreso Matrix */}
      <div className="w-64 h-2 mx-auto bg-black/50 rounded-full overflow-hidden border border-green-500/50">
        <motion.div
          className="h-full rounded-full bg-green-500"
          style={{
            boxShadow: '0 0 10px #00ff00'
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Código de progreso */}
      <motion.div
        className="text-green-500 text-sm mt-2 font-mono"
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        [{Math.round(progress).toString().padStart(3, '0')}]%
      </motion.div>
    </div>
  )
}

// ✨ LOADING PARTICLES
function ParticlesLoading({ message, progress }: { message: string; progress: number }) {
  return (
    <div className="text-center">
      {/* Sistema de partículas */}
      <div className="relative w-64 h-64 mx-auto mb-8">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              background: PREMIUM_COLORS.solids.neon.neonCyan,
              boxShadow: `0 0 10px ${PREMIUM_COLORS.solids.neon.neonCyan}`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0]
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}

        {/* Centro */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: PREMIUM_COLORS.gradients.primary.neon,
            boxShadow: '0 0 40px #00d2ff'
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: 360
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Mensaje */}
      <motion.h2
        className="text-2xl font-bold text-white mb-4"
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
      >
        {message}
      </motion.h2>

      {/* Barra de progreso con partículas */}
      <div className="relative w-64 h-3 mx-auto bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: PREMIUM_COLORS.gradients.primary.neon
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Partículas en la barra */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 w-2 h-2 -translate-y-1/2 rounded-full bg-white"
            style={{
              left: `${(progress / 100) * 256 - 10}px`
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.1
            }}
          />
        ))}
      </div>
    </div>
  )
}

// 🎭 LOADING HOLOGRAMA
function HologramLoading({ message, progress }: { message: string; progress: number }) {
  return (
    <div className="text-center">
      {/* Efecto holográfico */}
      <div className="relative w-64 h-64 mx-auto mb-8">
        {/* Capas holográficas */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border-2"
            style={{
              borderColor: PREMIUM_COLORS.solids.primary.vibrantPurple,
              opacity: 0.3 - i * 0.05,
              transform: `scale(${1 + i * 0.1})`
            }}
            animate={{
              rotate: [0, 360],
              scale: [1 + i * 0.1, 1 + i * 0.15, 1 + i * 0.1]
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.2
            }}
          />
        ))}

        {/* Centro holográfico */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-24 h-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: `conic-gradient(from 0deg, ${PREMIUM_COLORS.solids.primary.vibrantPurple}, ${PREMIUM_COLORS.solids.primary.cosmicPink}, ${PREMIUM_COLORS.solids.primary.electricBlue}, ${PREMIUM_COLORS.solids.primary.vibrantPurple})`,
            filter: 'blur(1px)',
            opacity: 0.8
          }}
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Efecto de escaneo */}
        <motion.div
          className="absolute top-0 left-0 w-full h-full rounded-full"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, rgba(196, 113, 245, 0.3) 50%, transparent 100%)'
          }}
          animate={{
            y: [-100, 100]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Mensaje holográfico */}
      <motion.h2
        className="text-2xl font-bold mb-4"
        style={{
          background: PREMIUM_COLORS.gradients.primary.neon,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: 'drop-shadow(0 0 20px #c471f5)'
        }}
        animate={{
          opacity: [0.5, 1, 0.5],
          textShadow: [
            '0 0 20px #c471f5',
            '0 0 40px #c471f5',
            '0 0 20px #c471f5'
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}
      >
        {message}
      </motion.h2>

      {/* Barra de progreso holográfica */}
      <div className="relative w-64 h-3 mx-auto bg-black/50 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${PREMIUM_COLORS.solids.primary.vibrantPurple}, ${PREMIUM_COLORS.solids.primary.cosmicPink})`,
            boxShadow: '0 0 20px #c471f5',
            opacity: 0.8
          }}
          initial={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
        
        {/* Efecto de pulso */}
        <motion.div
          className="absolute top-0 left-0 h-full rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(196, 113, 245, 0.5), transparent)',
            width: '100%'
          }}
          animate={{
            x: [-100, 100]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Indicador holográfico */}
      <motion.div
        className="text-purple-400 text-sm mt-2"
        animate={{
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 1, repeat: Infinity }}
      >
        [{Math.round(progress).toString().padStart(3, '0')}]%
      </motion.div>
    </div>
  )
}

// 🎪 TRANSICIÓN ÉPICA ENTRE PÁGINAS
interface EpicTransitionProps {
  children: React.ReactNode
  isTransitioning: boolean
  type?: 'fade' | 'slide' | 'zoom' | 'flip' | 'cube' | 'glitch'
  duration?: number
  className?: string
}

export function EpicTransition({
  children,
  isTransitioning,
  type = 'fade',
  duration = 0.5,
  className = ''
}: EpicTransitionProps) {
  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 }
    },
    slide: {
      initial: { x: '100%', opacity: 0 },
      animate: { x: 0, opacity: 1 },
      exit: { x: '-100%', opacity: 0 }
    },
    zoom: {
      initial: { scale: 0.8, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      exit: { scale: 1.2, opacity: 0 }
    },
    flip: {
      initial: { rotateY: 90, opacity: 0 },
      animate: { rotateY: 0, opacity: 1 },
      exit: { rotateY: -90, opacity: 0 }
    },
    cube: {
      initial: { rotateX: 90, opacity: 0 },
      animate: { rotateX: 0, opacity: 1 },
      exit: { rotateX: -90, opacity: 0 }
    },
    glitch: {
      initial: { x: 0, opacity: 1 },
      animate: { x: 0, opacity: 1 },
      exit: { 
        x: [0, 10, -10, 10, -10, 0],
        opacity: [1, 0.8, 0.6, 0.4, 0.2, 0]
      }
    }
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={children?.toString()}
        variants={variants[type]}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration, ease: "easeInOut" }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
