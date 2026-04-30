import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

interface Testimonial {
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
  createdAt: string
}

const DATA_FILE = path.join(process.cwd(), 'data', 'testimonials.json')

// Asegurar que el directorio data existe
const ensureDataDir = () => {
  const dataDir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

// Leer testimonials desde el archivo
const getTestimonials = (): Testimonial[] => {
  ensureDataDir()
  if (!fs.existsSync(DATA_FILE)) {
    // Crear datos iniciales si no existe el archivo
    const initialData: Testimonial[] = [
      {
        id: '1',
        name: 'María González',
        rating: 5,
        comment: 'Excelente trabajo de restauración. Mi taza de abuela quedó como nueva. ¡Muy profesionales!',
        date: '2024-01-15',
        service: 'Restauración',
        verified: true,
        createdAt: '2024-01-15T10:00:00Z'
      },
      {
        id: '2',
        name: 'Carlos Rodríguez',
        rating: 5,
        comment: 'La transformación de mi jarrón fue increíble. No puedo creer que sea la misma pieza.',
        date: '2024-01-20',
        service: 'Pintura',
        verified: true,
        beforeImage: '/testimonials/before-1.jpg',
        afterImage: '/testimonials/after-1.jpg',
        createdAt: '2024-01-20T15:30:00Z'
      },
      {
        id: '3',
        name: 'Ana Martínez',
        rating: 4,
        comment: 'Muy buen servicio, atención al detalle y excelente calidad. Recomendado 100%.',
        date: '2024-02-01',
        service: 'Arreglos',
        verified: true,
        createdAt: '2024-02-01T12:00:00Z'
      }
    ]
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2))
    return initialData
  }
  
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// Guardar testimonials en el archivo
const saveTestimonials = (testimonials: Testimonial[]) => {
  ensureDataDir()
  fs.writeFileSync(DATA_FILE, JSON.stringify(testimonials, null, 2))
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const service = searchParams.get('service')
    const rating = searchParams.get('rating')
    const verified = searchParams.get('verified')
    const limit = searchParams.get('limit')

    let testimonials = getTestimonials()

    // Filtrar por servicio
    if (service) {
      testimonials = testimonials.filter(t => 
        t.service?.toLowerCase().includes(service.toLowerCase())
      )
    }

    // Filtrar por rating mínimo
    if (rating) {
      const minRating = parseInt(rating)
      testimonials = testimonials.filter(t => t.rating >= minRating)
    }

    // Filtrar por verificados
    if (verified === 'true') {
      testimonials = testimonials.filter(t => t.verified)
    }

    // Ordenar por fecha (más recientes primero)
    testimonials.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    // Limitar resultados
    if (limit) {
      const limitNum = parseInt(limit)
      testimonials = testimonials.slice(0, limitNum)
    }

    return NextResponse.json({
      success: true,
      data: testimonials,
      total: testimonials.length
    })
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    return NextResponse.json({
      success: false,
      error: 'Error al obtener los testimonials'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, rating, comment, service, verified = false, beforeImage, afterImage } = body

    // Validar datos requeridos
    if (!name || !rating || !comment) {
      return NextResponse.json({
        success: false,
        error: 'Faltan datos requeridos: name, rating, comment'
      }, { status: 400 })
    }

    // Validar rating
    if (rating < 1 || rating > 5) {
      return NextResponse.json({
        success: false,
        error: 'El rating debe estar entre 1 y 5'
      }, { status: 400 })
    }

    const testimonials = getTestimonials()
    const newTestimonial: Testimonial = {
      id: Date.now().toString(),
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      service: service?.trim(),
      verified,
      beforeImage,
      afterImage,
      createdAt: new Date().toISOString()
    }

    testimonials.push(newTestimonial)
    saveTestimonials(testimonials)

    return NextResponse.json({
      success: true,
      data: newTestimonial,
      message: 'Testimonial creado exitosamente'
    })
  } catch (error) {
    console.error('Error creating testimonial:', error)
    return NextResponse.json({
      success: false,
      error: 'Error al crear el testimonial'
    }, { status: 500 })
  }
}
