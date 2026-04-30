'use client'

import Image from 'next/image'
import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  quality?: number
  placeholder?: 'blur' | 'empty'
  blurDataURL?: string
  sizes?: string
  fill?: boolean
  style?: React.CSSProperties
  onLoad?: () => void
  onError?: () => void
  aspectRatio?: 'square' | 'video' | 'portrait' | 'custom'
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  quality = 75,
  placeholder = 'empty',
  blurDataURL,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  fill = false,
  style,
  onLoad,
  onError,
  aspectRatio = 'custom'
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [isInView, setIsInView] = useState(false)
  const imgRef = useRef<HTMLDivElement>(null)

  // Lazy loading con Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (imgRef.current && !priority) {
      observer.observe(imgRef.current)
    } else {
      setIsInView(true)
    }

    return () => observer.disconnect()
  }, [priority])

  // Determinar dimensiones según aspect ratio
  const getDimensions = () => {
    if (fill) return {}
    
    switch (aspectRatio) {
      case 'square':
        return { width: width || 400, height: height || 400 }
      case 'video':
        return { width: width || 640, height: height || 360 }
      case 'portrait':
        return { width: width || 300, height: height || 450 }
      default:
        return { width, height }
    }
  }

  const dimensions = getDimensions()

  const handleLoad = () => {
    setIsLoading(false)
    onLoad?.()
  }

  const handleError = () => {
    setIsLoading(false)
    setHasError(true)
    onError?.()
  }

  // Generar blur data URL si no se proporciona
  const generateBlurDataURL = () => {
    if (blurDataURL) return blurDataURL
    
    // Generar un placeholder simple
    return `data:image/svg+xml;base64,${btoa(
      `<svg width="${dimensions.width || 400}" height="${dimensions.height || 300}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#f3f4f6"/>
        <rect width="100%" height="100%" fill="url(#gradient)"/>
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#e5e7eb"/>
            <stop offset="50%" stop-color="#f3f4f6"/>
            <stop offset="100%" stop-color="#e5e7eb"/>
          </linearGradient>
        </defs>
      </svg>`
    )}`
  }

  if (!isInView && !priority) {
    return (
      <div
        ref={imgRef}
        className={`bg-gray-200 animate-pulse rounded-lg ${className}`}
        style={style}
      />
    )
  }

  if (hasError) {
    return (
      <div
        className={`bg-gray-200 rounded-lg flex items-center justify-center ${className}`}
        style={style}
      >
        <div className="text-center p-4">
          <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-gray-500 text-sm">Error al cargar imagen</p>
        </div>
      </div>
    )
  }

  return (
    <div ref={imgRef} className={`relative ${className}`} style={style}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gray-200 rounded-lg"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: isLoading ? 0 : 1, scale: isLoading ? 0.95 : 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative"
      >
        <Image
          src={src}
          alt={alt}
          {...dimensions}
          fill={fill}
          quality={quality}
          placeholder={placeholder}
          blurDataURL={generateBlurDataURL()}
          sizes={sizes}
          priority={priority}
          className={`object-cover rounded-lg transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={handleLoad}
          onError={handleError}
        />
      </motion.div>

      {/* Loading indicator */}
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-8 h-8 border-2 border-gray-300 border-t-purple-600 rounded-full animate-spin" />
        </motion.div>
      )}
    </div>
  )
}

// Componente para galería de imágenes optimizadas
interface OptimizedGalleryProps {
  images: Array<{
    src: string
    alt: string
    id: string | number
  }>
  className?: string
  columns?: 1 | 2 | 3 | 4
  gap?: string
  aspectRatio?: 'square' | 'video' | 'portrait'
}

export function OptimizedGallery({
  images,
  className = '',
  columns = 3,
  gap = 'gap-4',
  aspectRatio = 'square'
}: OptimizedGalleryProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  }

  return (
    <div className={`grid ${gridCols[columns]} ${gap} ${className}`}>
      {images.map((image, index) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="overflow-hidden rounded-lg"
        >
          <OptimizedImage
            src={image.src}
            alt={image.alt}
            aspectRatio={aspectRatio}
            className="w-full h-full"
          />
        </motion.div>
      ))}
    </div>
  )
}
