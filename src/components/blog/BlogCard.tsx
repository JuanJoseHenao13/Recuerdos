'use client'

import { Calendar, Clock, User, ArrowRight, Heart, MessageCircle, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { OptimizedImage } from '@/components/ui/OptimizedImage'
import Link from 'next/link'

interface BlogCardProps {
  post: {
    id: string
    title: string
    excerpt: string
    content: string
    imageUrl: string
    author: {
      name: string
      avatar?: string
    }
    category: string
    tags: string[]
    publishedAt: string
    readTime: number
    likes: number
    comments: number
    featured?: boolean
  }
  className?: string
  showActions?: boolean
}

export function BlogCard({ 
  post, 
  className = '', 
  showActions = true 
}: BlogCardProps) {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'técnicas': 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
      'historia': 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
      'cuidado': 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
      'restauración': 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
      'tutoriales': 'bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300'
    }
    return colors[category.toLowerCase()] || 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300'
  }

  return (
    <motion.article
      whileHover={{ y: -5 }}
      className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${className}`}
    >
      {/* Imagen destacada */}
      <div className="relative aspect-video overflow-hidden">
        <OptimizedImage
          src={post.imageUrl}
          alt={post.title}
          fill
          className="object-cover"
        />
        
        {/* Badge de categoría */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
            {post.category}
          </span>
        </div>

        {/* Badge de destacado */}
        {post.featured && (
          <div className="absolute top-4 right-4">
            <div className="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <span>⭐</span>
              Destacado
            </div>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="p-6">
        {/* Meta información */}
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{post.readTime} min</span>
          </div>
        </div>

        {/* Título */}
        <Link href={`/blog/${post.id}`}>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 hover:text-purple-600 dark:hover:text-purple-400 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>

        {/* Extracto */}
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs"
            >
              #{tag}
            </span>
          ))}
          {post.tags.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full text-xs">
              +{post.tags.length - 3}
            </span>
          )}
        </div>

        {/* Autor */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {post.author.avatar ? (
              <OptimizedImage
                src={post.author.avatar}
                alt={post.author.name}
                width={32}
                height={32}
                className="rounded-full"
                aspectRatio="square"
              />
            ) : (
              <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {post.author.name.charAt(0)}
                </span>
              </div>
            )}
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {post.author.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Experto en cerámica
              </p>
            </div>
          </div>

          {/* Botón de leer más */}
          <Link
            href={`/blog/${post.id}`}
            className="text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 flex items-center gap-1 text-sm font-medium transition-colors"
          >
            Leer más
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Acciones sociales */}
      {showActions && (
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors">
                <Heart className="w-4 h-4" />
                <span className="text-sm">{post.likes}</span>
              </button>
              <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500 transition-colors">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">{post.comments}</span>
              </button>
              <button className="flex items-center gap-1 text-gray-500 hover:text-green-500 transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.article>
  )
}

// Componente para lista de posts
interface BlogListProps {
  posts: Array<{
    id: string
    title: string
    excerpt: string
    content: string
    imageUrl: string
    author: {
      name: string
      avatar?: string
    }
    category: string
    tags: string[]
    publishedAt: string
    readTime: number
    likes: number
    comments: number
    featured?: boolean
  }>
  columns?: 1 | 2 | 3
  showActions?: boolean
  className?: string
}

export function BlogList({ 
  posts, 
  columns = 3, 
  showActions = true,
  className = ''
}: BlogListProps) {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-6 ${className}`}>
      {posts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <BlogCard post={post} showActions={showActions} />
        </motion.div>
      ))}
    </div>
  )
}
