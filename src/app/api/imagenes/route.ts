// API endpoints para CRUD de imágenes de figuras
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET - Obtener todas las imágenes
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const categoria = searchParams.get('categoria')
    const activo = searchParams.get('activo')

    const skip = (page - 1) * limit

    const where: any = {}
    
    if (categoria && categoria !== 'todas') {
      where.categoria = categoria
    }
    
    if (activo !== null) {
      where.activo = activo === 'true'
    }

    const [imagenes, total] = await Promise.all([
      prisma.imagenFigura.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.imagenFigura.count({ where })
    ])

    return NextResponse.json({
      imagenes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error al obtener imágenes:', error)
    return NextResponse.json(
      { error: 'Error al obtener imágenes' },
      { status: 500 }
    )
  }
}

// POST - Crear nueva imagen
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre, descripcion, url_imagen, categoria, precio } = body

    if (!nombre || !url_imagen) {
      return NextResponse.json(
        { error: 'Nombre y URL de imagen son requeridos' },
        { status: 400 }
      )
    }

    const nuevaImagen = await prisma.imagenFigura.create({
      data: {
        nombre,
        descripcion,
        url_imagen,
        categoria,
        precio: precio ? parseFloat(precio) : null
      }
    })

    return NextResponse.json(nuevaImagen, { status: 201 })
  } catch (error) {
    console.error('Error al crear imagen:', error)
    return NextResponse.json(
      { error: 'Error al crear imagen' },
      { status: 500 }
    )
  }
}
