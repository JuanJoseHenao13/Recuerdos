'use client'

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { useEffect, useRef, useState, useCallback } from 'react'
import { PREMIUM_COLORS } from '@/styles/palette'

// 🎆 PARTÍCULA INDIVIDUAL AVANZADA
interface Particle {
  id: number
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  opacity: number
  life: number
  maxLife: number
  type: 'circle' | 'star' | 'diamond' | 'triangle'
  rotation: number
  rotationSpeed: number
}

// 🌊 SISTEMA DE PARTÍCULAS AVANZADO
interface ParticleSystemProps {
  count?: number
  colors?: string[]
  size?: { min: number; max: number }
  speed?: { min: number; max: number }
  life?: { min: number; max: number }
  types?: Array<'circle' | 'star' | 'diamond' | 'triangle'>
  gravity?: number
  wind?: number
  attraction?: { x: number; y: number; strength: number }
  className?: string
  interactive?: boolean
  mobile?: boolean
}

export function ParticleSystem({
  count = 50,
  colors = Object.values(PREMIUM_COLORS.solids.neon),
  size = { min: 2, max: 6 },
  speed = { min: 0.5, max: 2 },
  life = { min: 3, max: 8 },
  types = ['circle', 'star', 'diamond', 'triangle'],
  gravity = 0.1,
  wind = 0,
  attraction,
  className = '',
  interactive = true,
  mobile = false
}: ParticleSystemProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)

  // Detectar dispositivo móvil
  useEffect(() => {
    setIsMobile(mobile || window.innerWidth < 768)
  }, [mobile])

  // Crear partícula
  const createParticle = useCallback((x?: number, y?: number): Particle => {
    const canvas = canvasRef.current
    if (!canvas) return {
      id: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 0,
      color: '',
      opacity: 0,
      life: 0,
      maxLife: 0,
      type: 'circle',
      rotation: 0,
      rotationSpeed: 0
    }

    return {
      id: Date.now() + Math.random(),
      x: x ?? Math.random() * canvas.width,
      y: y ?? canvas.height + 20,
      vx: (Math.random() - 0.5) * (speed.max - speed.min) + speed.min,
      vy: -Math.random() * 2 - 1,
      size: Math.random() * (size.max - size.min) + size.min,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 1,
      life: 0,
      maxLife: Math.random() * (life.max - life.min) + life.min,
      type: types[Math.floor(Math.random() * types.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 5
    }
  }, [colors, size, speed, life, types])

  // Dibujar forma de partícula
  const drawParticle = useCallback((ctx: CanvasRenderingContext2D, particle: Particle) => {
    ctx.save()
    ctx.globalAlpha = particle.opacity * (1 - particle.life / particle.maxLife)
    ctx.fillStyle = particle.color
    ctx.strokeStyle = particle.color
    ctx.lineWidth = 1

    ctx.translate(particle.x, particle.y)
    ctx.rotate((particle.rotation * Math.PI) / 180)

    switch (particle.type) {
      case 'circle':
        ctx.beginPath()
        ctx.arc(0, 0, particle.size, 0, Math.PI * 2)
        ctx.fill()
        break
      case 'star':
        drawStar(ctx, 0, 0, 5, particle.size, particle.size / 2)
        break
      case 'diamond':
        ctx.beginPath()
        ctx.moveTo(0, -particle.size)
        ctx.lineTo(particle.size, 0)
        ctx.lineTo(0, particle.size)
        ctx.lineTo(-particle.size, 0)
        ctx.closePath()
        ctx.fill()
        break
      case 'triangle':
        ctx.beginPath()
        ctx.moveTo(0, -particle.size)
        ctx.lineTo(particle.size, particle.size)
        ctx.lineTo(-particle.size, particle.size)
        ctx.closePath()
        ctx.fill()
        break
    }

    ctx.restore()
  }, [])

  // Dibujar estrella
  const drawStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
    let rot = (Math.PI / 2) * 3
    let x = cx
    let y = cy
    const step = Math.PI / spikes

    ctx.beginPath()
    ctx.moveTo(cx, cy - outerRadius)

    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius
      y = cy + Math.sin(rot) * outerRadius
      ctx.lineTo(x, y)
      rot += step

      x = cx + Math.cos(rot) * innerRadius
      y = cy + Math.sin(rot) * innerRadius
      ctx.lineTo(x, y)
      rot += step
    }

    ctx.lineTo(cx, cy - outerRadius)
    ctx.closePath()
    ctx.fill()
  }

  // Actualizar partículas
  const updateParticles = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    particlesRef.current = particlesRef.current.filter(particle => {
      // Actualizar posición
      particle.x += particle.vx
      particle.y += particle.vy
      particle.rotation += particle.rotationSpeed

      // Aplicar gravedad
      particle.vy += gravity

      // Aplicar viento
      particle.vx += wind

      // Aplicar atracción (si existe)
      if (attraction) {
        const dx = attraction.x - particle.x
        const dy = attraction.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance > 0) {
          const force = attraction.strength / distance
          particle.vx += (dx / distance) * force
          particle.vy += (dy / distance) * force
        }
      }

      // Interacción con mouse
      if (interactive && !isMobile) {
        const dx = mouseRef.current.x - particle.x
        const dy = mouseRef.current.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        if (distance < 100) {
          const force = (100 - distance) / 100
          particle.vx -= (dx / distance) * force * 2
          particle.vy -= (dy / distance) * force * 2
        }
      }

      // Actualizar vida
      particle.life++

      // Eliminar partículas muertas o fuera de pantalla
      return particle.life < particle.maxLife && 
             particle.y > -20 && 
             particle.x > -20 && 
             particle.x < canvas.width + 20
    })

    // Agregar nuevas partículas
    while (particlesRef.current.length < count) {
      const newParticle = createParticle()
      if (newParticle) {
        particlesRef.current.push(newParticle)
      }
    }
  }, [gravity, wind, attraction, interactive, isMobile, count, createParticle])

  // Animación principal
  const animate = useCallback(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    // Limpiar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Actualizar y dibujar partículas
    updateParticles()
    particlesRef.current.forEach(particle => {
      drawParticle(ctx, particle)
    })

    animationRef.current = requestAnimationFrame(animate)
  }, [updateParticles, drawParticle])

  // Manejo de mouse
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }
  }, [])

  // Manejo de touch (móvil)
  const handleTouchMove = useCallback((e: TouchEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const touch = e.touches[0]
    mouseRef.current = {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top
    }
  }, [])

  // Inicialización
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Configurar canvas
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Crear partículas iniciales
    particlesRef.current = Array.from({ length: count }, () => createParticle())

    // Event listeners
    if (interactive) {
      canvas.addEventListener('mousemove', handleMouseMove)
      canvas.addEventListener('touchmove', handleTouchMove)
    }

    // Iniciar animación
    animate()

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      if (interactive) {
        canvas.removeEventListener('mousemove', handleMouseMove)
        canvas.removeEventListener('touchmove', handleTouchMove)
      }
    }
  }, [animate, interactive, handleMouseMove, handleTouchMove, count, createParticle])

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current
      if (canvas) {
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${interactive ? 'pointer-events-auto' : ''} ${className}`}
      style={{ width: '100%', height: '100%' }}
    />
  )
}

// 🎆 COMPONENTE DE FUEGOS ARTIFICIALES
interface FireworksProps {
  trigger?: boolean
  colors?: string[]
  particleCount?: number
  className?: string
  autoPlay?: boolean
  interval?: number
}

export function Fireworks({
  trigger = false,
  colors = PREMIUM_COLORS.solids.neon,
  particleCount = 30,
  className = '',
  autoPlay = false,
  interval = 3000
}: FireworksProps) {
  const [explosions, setExplosions] = useState<Array<{ id: number; x: number; y: number; color: string }>>([])

  // Crear explosión
  const createExplosion = useCallback(() => {
    const canvas = document.createElement('canvas')
    const rect = canvas.getBoundingClientRect()
    
    const newExplosion = {
      id: Date.now(),
      x: Math.random() * 100,
      y: 30 + Math.random() * 40,
      color: colors[Math.floor(Math.random() * colors.length)]
    }

    setExplosions(prev => [...prev, newExplosion])

    // Eliminar explosión después de la animación
    setTimeout(() => {
      setExplosions(prev => prev.filter(e => e.id !== newExplosion.id))
    }, 2000)
  }, [colors])

  // Auto play
  useEffect(() => {
    if (!autoPlay) return

    const intervalId = setInterval(createExplosion, interval)
    return () => clearInterval(intervalId)
  }, [autoPlay, createExplosion, interval])

  // Trigger manual
  useEffect(() => {
    if (trigger) {
      createExplosion()
    }
  }, [trigger, createExplosion])

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {explosions.map(explosion => (
        <ParticleSystem
          key={explosion.id}
          count={particleCount}
          colors={[explosion.color]}
          size={{ min: 1, max: 3 }}
          speed={{ min: 1, max: 4 }}
          life={{ min: 1, max: 2 }}
          gravity={0.1}
          className="absolute inset-0"
          interactive={false}
        />
      ))}
    </div>
  )
}

// 🌟 COMPONENTE DE ESTRELLAS FLOTANTES
interface FloatingStarsProps {
  count?: number
  colors?: string[]
  twinkle?: boolean
  shootingStars?: boolean
  className?: string
}

export function FloatingStars({
  count = 20,
  colors = ['#ffffff', '#ffff00', '#00ffff', '#ff00ff'],
  twinkle = true,
  shootingStars = true,
  className = ''
}: FloatingStarsProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {/* Estrellas estáticas */}
      <ParticleSystem
        count={count}
        colors={colors}
        size={{ min: 1, max: 3 }}
        speed={{ min: 0.1, max: 0.3 }}
        life={{ min: 10, max: 20 }}
        gravity={0}
        wind={0.05}
        className="absolute inset-0"
        interactive={false}
      />

      {/* Estrellas fugaces */}
      {shootingStars && (
        <ParticleSystem
          count={5}
          colors={['#ffffff', '#ffff00']}
          size={{ min: 2, max: 4 }}
          speed={{ min: 5, max: 8 }}
          life={{ min: 1, max: 2 }}
          gravity={0.1}
          className="absolute inset-0"
          interactive={false}
        />
      )}
    </div>
  )
}

// 🌊 COMPONENTE DE BURBUJAS
interface BubblesProps {
  count?: number
  colors?: string[]
  size?: { min: number; max: number }
  speed?: { min: number; max: number }
  className?: string
  interactive?: boolean
}

export function Bubbles({
  count = 15,
  colors = ['rgba(255, 255, 255, 0.3)', 'rgba(0, 210, 255, 0.3)', 'rgba(196, 113, 245, 0.3)'],
  size = { min: 4, max: 12 },
  speed = { min: 0.5, max: 1.5 },
  className = '',
  interactive = true
}: BubblesProps) {
  return (
    <ParticleSystem
      count={count}
      colors={colors}
      size={size}
      speed={speed}
      life={{ min: 5, max: 10 }}
      gravity={-0.05}
      wind={0.1}
      types={['circle']}
      className={className}
      interactive={interactive}
    />
  )
}

// 🎨 COMPONENTE DE CONFETI
interface ConfettiProps {
  trigger?: boolean
  colors?: string[]
  count?: number
  className?: string
  duration?: number
}

export function Confetti({
  trigger = false,
  colors = Object.values(PREMIUM_COLORS.solids.primary),
  count = 50,
  className = '',
  duration = 3000
}: ConfettiProps) {
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (trigger) {
      setIsActive(true)
      setTimeout(() => setIsActive(false), duration)
    }
  }, [trigger, duration])

  if (!isActive) return null

  return (
    <ParticleSystem
      count={count}
      colors={colors}
      size={{ min: 3, max: 8 }}
      speed={{ min: 2, max: 5 }}
      life={{ min: 2, max: 4 }}
      gravity={0.2}
      wind={Math.random() * 0.4 - 0.2}
      className={className}
      interactive={false}
    />
  )
}
