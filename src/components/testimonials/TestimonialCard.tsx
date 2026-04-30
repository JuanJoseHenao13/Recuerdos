'use client'

import { useState, useEffect } from 'react'
import { Star, Quote, Calendar, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { OptimizedImage } from '@/components/ui/OptimizedImage'

interface TestimonialCardProps {
  testimonial: {
    id: string
    name: string
    avatar?: string
    rating: number
    comment: string
    date: string
    service?: string
    verified?: boolean
    beforeImage?: string
    afterImage?: string
  }
  className?: string
  showBeforeAfter?: boolean
}

export function TestimonialCard({ 
  testimonial, 
  className = '',
  showBeforeAfter = false 
}: TestimonialCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {testimonial.avatar ? (
            <OptimizedImage
              src={testimonial.avatar}
              alt={testimonial.name}
              width={48}
              height={48}
              className="rounded-full"
              aspectRatio="square"
            />
          ) : (
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-lg">
                {testimonial.name.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {testimonial.name}
              </h3>
              {testimonial.verified && (
                <CheckCircle className="w-4 h-4 text-blue-500" />
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <Calendar className="w-3 h-3" />
              <span>{new Date(testimonial.date).toLocaleDateString('es-ES')}</span>
            </div>
          </div>
        </div>
        <Quote className="w-8 h-8 text-purple-200 dark:text-purple-800" />
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-3">
        {renderStars(testimonial.rating)}
        <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
          {testimonial.rating}.0
        </span>
      </div>

      {/* Service */}
      {testimonial.service && (
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-sm rounded-full">
            {testimonial.service}
          </span>
        </div>
      )}

      {/* Comment */}
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
        "{testimonial.comment}"
      </p>

      {/* Before/After Images */}
      {showBeforeAfter && testimonial.beforeImage && testimonial.afterImage && (
        <div className="grid grid-cols-2 gap-2 mt-4">
          <div className="relative">
            <OptimizedImage
              src={testimonial.beforeImage}
              alt="Antes"
              width={200}
              height={150}
              className="rounded-lg"
              aspectRatio="video"
            />
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
              ANTES
            </div>
          </div>
          <div className="relative">
            <OptimizedImage
              src={testimonial.afterImage}
              alt="Después"
              width={200}
              height={150}
              className="rounded-lg"
              aspectRatio="video"
            />
            <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
              DESPUÉS
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

// Componente para grid de testimonials
interface TestimonialGridProps {
  testimonials: Array<{
    id: string
    name: string
    avatar?: string
    rating: number
    comment: string
    date: string
    service?: string
    verified?: boolean
    beforeImage?: string
    afterImage?: string
  }>
  columns?: 1 | 2 | 3
  showBeforeAfter?: boolean
  className?: string
}

export function TestimonialGrid({ 
  testimonials, 
  columns = 3, 
  showBeforeAfter = false,
  className = ''
}: TestimonialGridProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-6 ${className}`}>
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <TestimonialCard
            testimonial={testimonial}
            showBeforeAfter={showBeforeAfter}
          />
        </motion.div>
      ))}
    </div>
  )
}

// Componente para carrusel de testimonials
interface TestimonialCarouselProps {
  testimonials: Array<{
    id: string
    name: string
    avatar?: string
    rating: number
    comment: string
    date: string
    service?: string
    verified?: boolean
  }>
  autoPlay?: boolean
  interval?: number
  className?: string
}

export function TestimonialCarousel({ 
  testimonials, 
  autoPlay = false,
  interval = 5000,
  className = ''
}: TestimonialCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (!autoPlay) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, interval)

    return () => clearInterval(timer)
  }, [autoPlay, interval, testimonials.length])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev: number) => 
      prev === 0 ? testimonials.length - 1 : prev - 1
    )
  }

  const goToNext = () => {
    setCurrentIndex((prev: number) => (prev + 1) % testimonials.length)
  }

  return (
    <div className={`relative ${className}`}>
      <div className="overflow-hidden">
        <motion.div
          className="flex transition-transform duration-500 ease-in-out"
          animate={{ x: -currentIndex * 100 + '%' }}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="w-full flex-shrink-0 px-2">
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Navigation */}
      <button
        onClick={goToPrevious}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Anterior"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Siguiente"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-colors ${
              index === currentIndex
                ? 'bg-purple-600'
                : 'bg-gray-300 dark:bg-gray-600'
            }`}
            aria-label={`Ir al testimonio ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
