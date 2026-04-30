'use client'

import { useState, useEffect } from 'react'

interface PremiumSkeletonProps {
  type?: 'card' | 'table' | 'hero' | 'form'
  count?: number
  className?: string
}

export default function PremiumSkeleton({ 
  type = 'card', 
  count = 1, 
  className = '' 
}: PremiumSkeletonProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const renderSkeleton = () => {
    switch (type) {
      case 'hero':
        return <HeroSkeleton />
      case 'card':
        return <CardSkeleton />
      case 'table':
        return <TableSkeleton />
      case 'form':
        return <FormSkeleton />
      default:
        return <CardSkeleton />
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <div 
          key={index}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {renderSkeleton()}
        </div>
      ))}
    </div>
  )
}

function HeroSkeleton() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gray-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-gray-600 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-gray-700 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Content Skeleton */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800/50 backdrop-blur-md rounded-full border border-gray-700">
            <div className="w-4 h-4 bg-gray-600 rounded-full animate-pulse"></div>
            <div className="w-32 h-4 bg-gray-600 rounded animate-pulse"></div>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <div className="w-96 h-20 bg-gray-700/50 rounded-lg animate-pulse mx-auto"></div>
            <div className="w-80 h-16 bg-gray-700/50 rounded-lg animate-pulse mx-auto"></div>
          </div>

          {/* Description */}
          <div className="space-y-2 max-w-3xl mx-auto">
            <div className="w-full h-4 bg-gray-700/30 rounded animate-pulse"></div>
            <div className="w-full h-4 bg-gray-700/30 rounded animate-pulse"></div>
            <div className="w-3/4 h-4 bg-gray-700/30 rounded animate-pulse mx-auto"></div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-gray-700">
                <div className="w-12 h-12 bg-gray-700 rounded-xl animate-pulse mx-auto mb-4"></div>
                <div className="w-16 h-8 bg-gray-600 rounded animate-pulse mx-auto mb-2"></div>
                <div className="w-24 h-4 bg-gray-700 rounded animate-pulse mx-auto"></div>
              </div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="w-48 h-14 bg-gray-700 rounded-2xl animate-pulse"></div>
            <div className="w-36 h-14 bg-gray-800/50 rounded-2xl animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CardSkeleton() {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
      {/* Icon */}
      <div className="w-16 h-16 bg-gray-700/50 rounded-2xl animate-pulse mb-6"></div>
      
      {/* Title */}
      <div className="w-48 h-8 bg-gray-700/50 rounded-lg animate-pulse mb-3"></div>
      
      {/* Description */}
      <div className="space-y-2 mb-6">
        <div className="w-full h-4 bg-gray-700/30 rounded animate-pulse"></div>
        <div className="w-full h-4 bg-gray-700/30 rounded animate-pulse"></div>
        <div className="w-3/4 h-4 bg-gray-700/30 rounded animate-pulse"></div>
      </div>
      
      {/* Features */}
      <div className="space-y-3 mb-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="w-2 h-2 bg-gray-600 rounded-full animate-pulse"></div>
            <div className="w-32 h-4 bg-gray-700/30 rounded animate-pulse"></div>
          </div>
        ))}
      </div>
      
      {/* Button */}
      <div className="w-full h-12 bg-gray-700/50 rounded-xl animate-pulse"></div>
    </div>
  )
}

function TableSkeleton() {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="w-48 h-8 bg-gray-700/50 rounded-lg animate-pulse"></div>
        <div className="w-32 h-10 bg-gray-700/50 rounded-xl animate-pulse"></div>
      </div>
      
      {/* Table */}
      <div className="space-y-4">
        {/* Header Row */}
        <div className="grid grid-cols-4 gap-4 pb-4 border-b border-gray-700/30">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-24 h-6 bg-gray-700/50 rounded animate-pulse"></div>
          ))}
        </div>
        
        {/* Data Rows */}
        {[1, 2, 3, 4, 5].map((row) => (
          <div key={row} className="grid grid-cols-4 gap-4 py-4 border-b border-gray-700/20">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-20 h-4 bg-gray-700/30 rounded animate-pulse"></div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function FormSkeleton() {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 max-w-md mx-auto">
      {/* Title */}
      <div className="w-48 h-8 bg-gray-700/50 rounded-lg animate-pulse mb-6 mx-auto"></div>
      
      {/* Form Fields */}
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="space-y-2">
            <div className="w-24 h-4 bg-gray-700/50 rounded animate-pulse"></div>
            <div className="w-full h-12 bg-gray-800/50 rounded-xl animate-pulse"></div>
          </div>
        ))}
      </div>
      
      {/* Button */}
      <div className="w-full h-14 bg-gray-700/50 rounded-xl animate-pulse mt-6"></div>
    </div>
  )
}
