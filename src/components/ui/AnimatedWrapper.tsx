'use client'

import { motion, useInView, useScroll, useTransform, useSpring } from 'framer-motion'
import { useRef, ReactNode } from 'react'

interface AnimatedWrapperProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  type?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scale' | 'rotate'
  once?: boolean
}

const variants = {
  fadeUp: {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  },
  slideLeft: {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
  },
  slideRight: {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0 }
  },
  scale: {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 }
  },
  rotate: {
    hidden: { opacity: 0, rotate: -5 },
    visible: { opacity: 1, rotate: 0 }
  }
}

export function AnimatedWrapper({ 
  children, 
  className = '', 
  delay = 0, 
  duration = 0.6, 
  type = 'fadeUp',
  once = true 
}: AnimatedWrapperProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants[type]}
      transition={{ duration, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Componente para scroll animations
interface ScrollAnimatedProps {
  children: ReactNode
  className?: string
}

export function ScrollAnimated({ children, className = '' }: ScrollAnimatedProps) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Componente para hover animations
interface HoverAnimatedProps {
  children: ReactNode
  className?: string
  scale?: number
  rotate?: number
}

export function HoverAnimated({ 
  children, 
  className = '', 
  scale = 1.05, 
  rotate = 0 
}: HoverAnimatedProps) {
  return (
    <motion.div
      whileHover={{ 
        scale, 
        rotate,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
      whileTap={{ scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Componente para stagger animations (listas)
interface StaggerAnimatedProps {
  children: ReactNode[]
  className?: string
  staggerDelay?: number
  type?: 'fadeUp' | 'fadeIn' | 'slideLeft'
}

export function StaggerAnimated({ 
  children, 
  className = '', 
  staggerDelay = 0.1, 
  type = 'fadeUp' 
}: StaggerAnimatedProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay
      }
    }
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
      className={className}
    >
      {children.map((child, index) => (
        <motion.div
          key={index}
          variants={variants[type]}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}

// Componente para floating animation
interface FloatingAnimatedProps {
  children: ReactNode
  className?: string
  duration?: number
  amplitude?: number
}

export function FloatingAnimated({ 
  children, 
  className = '', 
  duration = 3, 
  amplitude = 10 
}: FloatingAnimatedProps) {
  return (
    <motion.div
      animate={{
        y: [0, -amplitude, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Componente para pulse animation
interface PulseAnimatedProps {
  children: ReactNode
  className?: string
  scale?: number
  duration?: number
}

export function PulseAnimated({ 
  children, 
  className = '', 
  scale = 1.05, 
  duration = 2 
}: PulseAnimatedProps) {
  return (
    <motion.div
      animate={{
        scale: [1, scale, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Componente para loading skeleton con animación
interface SkeletonAnimatedProps {
  className?: string
  width?: string | number
  height?: string | number
  lines?: number
}

export function SkeletonAnimated({ 
  className = '', 
  width = '100%', 
  height = 20, 
  lines = 1 
}: SkeletonAnimatedProps) {
  return (
    <div className={className}>
      {Array.from({ length: lines }).map((_, index) => (
        <motion.div
          key={index}
          className="bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded"
          style={{ 
            width: typeof width === 'number' ? `${width}px` : width,
            height: typeof height === 'number' ? `${height}px` : height,
            marginBottom: lines > 1 && index < lines - 1 ? '8px' : '0'
          }}
          animate={{
            backgroundPosition: ['200% 0', '-200% 0']
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
    </div>
  )
}
