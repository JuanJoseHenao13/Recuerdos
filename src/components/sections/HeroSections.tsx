'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { AnimatedText, Hero3D, AuroraEffect, FloatingParticles } from '@/components/effects/AdvancedAnimations'
import { GlassCard, GlassButton } from '@/components/effects/GlassEffects'
import { SpringButton } from '@/components/interactions/MicroInteractions'
import { PREMIUM_COLORS } from '@/styles/palette'

// 🎬 HERO SECTION CON VIDEO BACKGROUND
interface VideoHeroProps {
  title: string
  subtitle: string
  videoSrc: string
  ctaText?: string
  onCtaClick?: () => void
  className?: string
  overlayOpacity?: number
  particleEffect?: boolean
  auroraEffect?: boolean
}

export function VideoHero({
  title,
  subtitle,
  videoSrc,
  ctaText = "Comenzar",
  onCtaClick,
  className = '',
  overlayOpacity = 0.4,
  particleEffect = true,
  auroraEffect = true
}: VideoHeroProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.addEventListener('loadeddata', () => setIsVideoLoaded(true))
    video.addEventListener('play', () => setIsPlaying(true))
    video.addEventListener('pause', () => setIsPlaying(false))

    // Auto-play con muted
    video.muted = true
    video.play().catch(() => {
      // Handle autoplay restrictions
    })
  }, [])

  const handleVideoToggle = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
    } else {
      video.play()
    }
  }

  return (
    <div className={`relative min-h-screen overflow-hidden ${className}`}>
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
        
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(0,0,0,${overlayOpacity}), rgba(0,0,0,${overlayOpacity * 0.7}))`
          }}
        />
      </div>

      {/* Efectos visuales */}
      {auroraEffect && <AuroraEffect colors={['#00d2ff', '#c471f5', '#ff0844']} />}
      {particleEffect && <FloatingParticles count={30} />}

      {/* Contenido */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl">
          {/* Título animado */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="mb-6"
          >
            <AnimatedText
              text={title}
              className="text-5xl md:text-7xl font-bold mb-4"
              gradient={PREMIUM_COLORS.gradients.primary.neon}
              animationType="wave"
            />
          </motion.div>

          {/* Subtítulo */}
          <motion.p
            className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            {subtitle}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mb-8"
          >
            <GlassButton
              onClick={onCtaClick}
              variant="primary"
              size="lg"
              className="px-8 py-4 text-lg font-semibold"
            >
              {ctaText}
            </GlassButton>
          </motion.div>

          {/* Video Controls */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex justify-center gap-4"
          >
            <button
              onClick={handleVideoToggle}
              className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors"
            >
              {isPlaying ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )}
            </button>
            <div className="text-white/60 text-sm">
              {isPlaying ? 'Pausar video' : 'Reproducir video'}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

// 🌟 HERO SECTION 3D CINEMATOGRÁFICO
interface CinematicHeroProps {
  title: string
  subtitle: string
  backgroundImage: string
  ctaButtons?: Array<{ text: string; onClick: () => void; variant?: 'primary' | 'secondary' }>
  className?: string
  parallaxSpeed?: number
}

export function CinematicHero({
  title,
  subtitle,
  backgroundImage,
  ctaButtons = [],
  className = '',
  parallaxSpeed = 0.5
}: CinematicHeroProps) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1], [0, parallaxSpeed * 100])
  const opacity = useTransform(scrollY, [0, 0.5], [1, 0.8])

  return (
    <Hero3D
      background={PREMIUM_COLORS.gradients.primary.galaxy}
      particles={true}
      aurora={true}
      className={className}
    >
      {/* Background Layer */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y,
          opacity
        }}
      />

      {/* Contenido principal */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center max-w-6xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <GlassCard className="px-6 py-3">
              <span className="text-white font-semibold">
                🎬 Experiencia Cinematográfica
              </span>
            </GlassCard>
          </motion.div>

          {/* Título principal */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mb-6"
          >
            <AnimatedText
              text={title}
              className="text-6xl md:text-8xl font-bold"
              gradient={PREMIUM_COLORS.gradients.primary.neon}
              animationType="glow"
            />
          </motion.div>

          {/* Subtítulo */}
          <motion.p
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {subtitle}
          </motion.p>

          {/* Botones CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {ctaButtons.map((button, index) => (
              <SpringButton
                key={index}
                onClick={button.onClick}
                variant={button.variant || 'primary'}
                size="lg"
                className="px-8 py-4 text-lg font-semibold"
              >
                {button.text}
              </SpringButton>
            ))}
          </motion.div>

          {/* Indicador de scroll */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="text-white/60 text-sm flex flex-col items-center gap-2"
            >
              <span>Desliza para explorar</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </Hero3D>
  )
}

// 🚀 HERO SECTION TIPO SPACE
interface SpaceHeroProps {
  title: string
  subtitle: string
  mission?: string
  ctaText?: string
  onCtaClick?: () => void
  className?: string
}

export function SpaceHero({
  title,
  subtitle,
  mission,
  ctaText = "Explorar",
  onCtaClick,
  className = ''
}: SpaceHeroProps) {
  return (
    <div className={`relative min-h-screen overflow-hidden ${className}`}>
      {/* Background espacial */}
      <div className="absolute inset-0">
        {/* Estrellas */}
        <div className="absolute inset-0">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.8 + 0.2
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>

        {/* Nebulosa */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${PREMIUM_COLORS.solids.primary.vibrantPurple}40, transparent 70%)`,
            filter: 'blur(100px)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Tierra */}
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96"
          style={{
            background: `radial-gradient(circle, ${PREMIUM_COLORS.solids.primary.electricBlue}60, transparent 70%)`,
            filter: 'blur(60px)'
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Contenido */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="text-center max-w-4xl"
        >
          {/* Badge de misión */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <GlassCard className="px-6 py-3">
              <span className="text-white font-semibold flex items-center gap-2">
                🚀 Misión Espacial
              </span>
            </GlassCard>
          </motion.div>

          {/* Título */}
          <motion.h1
            className="text-6xl md:text-8xl font-bold text-white mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <AnimatedText
              text={title}
              gradient={PREMIUM_COLORS.gradients.primary.neon}
              animationType="wave"
            />
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            className="text-xl md:text-2xl text-white/90 mb-6 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            {subtitle}
          </motion.p>

          {/* Misión */}
          {mission && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mb-8"
            >
              <GlassCard className="px-8 py-4 max-w-2xl mx-auto">
                <p className="text-white/80 text-lg">{mission}</p>
              </GlassCard>
            </motion.div>
          )}

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <SpringButton
              onClick={onCtaClick}
              variant="glow"
              size="lg"
              className="px-8 py-4 text-lg font-semibold"
            >
              {ctaText}
            </SpringButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Satélites orbitando */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-4 h-4 bg-white rounded-full"
        animate={{
          rotate: 360,
          x: [0, 100, 0, -100, 0],
          y: [0, 50, 0, -50, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </div>
  )
}

// 🎪 HERO SECTION INTERACTIVA
interface InteractiveHeroProps {
  title: string
  subtitle: string
  features: Array<{ icon: string; text: string; color: string }>
  ctaText?: string
  onCtaClick?: () => void
  className?: string
}

export function InteractiveHero({
  title,
  subtitle,
  features,
  ctaText = "Descubrir",
  onCtaClick,
  className = ''
}: InteractiveHeroProps) {
  const [activeFeature, setActiveFeature] = useState(0)

  return (
    <Hero3D
      background={PREMIUM_COLORS.gradients.primary.aurora}
      particles={true}
      aurora={true}
      className={className}
    >
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-6xl w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contenido izquierdo */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="inline-block mb-6"
              >
                <GlassCard className="px-6 py-3">
                  <span className="text-white font-semibold">
                    🎯 Experiencia Interactiva
                  </span>
                </GlassCard>
              </motion.div>

              {/* Título */}
              <motion.h1
                className="text-5xl md:text-7xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <AnimatedText
                  text={title}
                  gradient={PREMIUM_COLORS.gradients.primary.neon}
                  animationType="wave"
                />
              </motion.h1>

              {/* Subtítulo */}
              <motion.p
                className="text-xl text-white/90 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                {subtitle}
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <SpringButton
                  onClick={onCtaClick}
                  variant="elastic"
                  size="lg"
                  className="px-8 py-4 text-lg font-semibold"
                >
                  {ctaText}
                </SpringButton>
              </motion.div>
            </motion.div>

            {/* Contenido derecho - Features interactivas */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-4"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    activeFeature === index
                      ? 'bg-white/20 backdrop-blur-md border-2 border-white/30'
                      : 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setActiveFeature(index)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                      style={{ background: feature.color }}
                      animate={{
                        scale: activeFeature === index ? [1, 1.2, 1] : 1,
                        rotate: activeFeature === index ? [0, 360] : 0
                      }}
                      transition={{
                        duration: 2,
                        repeat: activeFeature === index ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                    >
                      {feature.icon}
                    </motion.div>
                    <div>
                      <h3 className="text-white font-semibold text-lg mb-1">
                        {feature.text}
                      </h3>
                      <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: feature.color }}
                          initial={{ width: '0%' }}
                          animate={{
                            width: activeFeature === index ? '100%' : '0%'
                          }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </Hero3D>
  )
}
