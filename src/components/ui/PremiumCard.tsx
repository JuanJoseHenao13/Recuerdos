'use client'

import { useState } from 'react'
import { ArrowRight, Star, Zap, Shield } from 'lucide-react'

interface PremiumCardProps {
  title: string
  description: string
  icon: React.ReactNode
  features: string[]
  price?: string
  gradient: string
  delay?: number
}

export default function PremiumCard({ 
  title, 
  description, 
  icon, 
  features, 
  price, 
  gradient,
  delay = 0 
}: PremiumCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20
    setMousePosition({ x, y })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 })
  }

  return (
    <div 
      className="relative group"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Glow Effect */}
      <div 
        className={`
          absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500
          bg-gradient-to-r ${gradient}
          blur-xl
        `}
      />
      
      {/* Main Card */}
      <div 
        className={`
          relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20
          transition-all duration-500 ease-out
          hover:scale-105 hover:bg-white/15
          cursor-pointer
          overflow-hidden
        `}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovered(true)}
        onMouseOut={() => setIsHovered(false)}
        style={{
          transform: `
            perspective(1000px) 
            rotateX(${-mousePosition.y}deg) 
            rotateY(${mousePosition.x}deg)
            translateZ(${isHovered ? '20px' : '0px'})
          `
        }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-purple-100/30 bg-grid-8 rounded-3xl" />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className={`
            inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6
            bg-gradient-to-r ${gradient}
            shadow-lg
            transform transition-transform duration-300
            ${isHovered ? 'scale-110 rotate-6' : ''}
          `}>
            {icon}
          </div>

          {/* Title */}
          <h3 className="text-2xl font-bold text-white mb-3">
            {title}
          </h3>

          {/* Description */}
          <p className="text-white/70 mb-6 leading-relaxed">
            {description}
          </p>

          {/* Features */}
          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 text-white/80"
                style={{ animationDelay: `${delay + index * 100}ms` }}
              >
                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-blue-400 rounded-full" />
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          {/* Price */}
          {price && (
            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">{price}</span>
                <span className="text-white/60">/pieza</span>
              </div>
            </div>
          )}

          {/* CTA */}
          <button className={`
            w-full py-3 px-6 rounded-xl font-semibold text-white
            bg-gradient-to-r ${gradient}
            hover:shadow-lg transition-all duration-300
            flex items-center justify-center gap-2
            transform ${isHovered ? 'translateY(-2px)' : ''}
          `}>
            Solicitar Servicio
            <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
          </button>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-4 right-4">
          <Star className="w-4 h-4 text-yellow-400/20 animate-pulse" />
        </div>
        <div className="absolute bottom-4 left-4">
          <Zap className="w-4 h-4 text-blue-400/20 animate-pulse" />
        </div>
        <div className="absolute top-1/2 right-4">
          <Shield className="w-4 h-4 text-green-400/20 animate-pulse" />
        </div>
      </div>
    </div>
  )
}
