import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Obtener todas las imágenes con paginación y filtros
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const categoria = searchParams.get('categoria') || 'todas'
    const search = searchParams.get('search') || ''

    // Calcular offset
    const offset = (page - 1) * limit

    // Construir where clause
    const where: any = {}

    if (categoria !== 'todas') {
      where.categoria = categoria
    }

    if (search) {
      where.OR = [
        { nombre: { contains: search, mode: 'insensitive' } },
        { descripcion: { contains: search, mode: 'insensitive' } },
        { categoria: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Obtener imágenes
    const imagenes = await prisma.imagenFigura.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: offset,
      take: limit
    })

    // Obtener total para paginación
    const total = await prisma.imagenFigura.count({ where })
    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({
      success: true,
      imagenes,
      pagination: {
        currentPage: page,
        totalPages,
        total,
        limit,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      }
    })
  } catch (error) {
    console.error('Error al obtener imágenes:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Error al obtener las imágenes',
        details: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined
      },
      { status: 500 }
    )
  }
}

// POST - Crear nueva imagen
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre, descripcion, url_imagen, categoria, precio, activo } = body

    // Validaciones básicas
    if (!nombre || !url_imagen) {
      return NextResponse.json(
        { error: 'Nombre y URL de imagen son requeridos' },
        { status: 400 }
      )
    }

    // Crear imagen
    const nuevaImagen = await prisma.imagenFigura.create({
      data: {
        nombre,
        descripcion,
        url_imagen,
        categoria,
        precio: precio ? parseFloat(precio) : null,
        activo: activo !== undefined ? activo : true
      }
    })

    return NextResponse.json({
      success: true,
      data: nuevaImagen,
      message: 'Imagen creada exitosamente'
    })
  } catch (error) {
    console.error('Error al crear imagen:', error)
    return NextResponse.json(
      { 
        error: 'Error al crear la imagen',
        details: process.env.NODE_ENV === 'development' ? (error as Error).message : undefined
      },
      { status: 500 }
    )
  }
}
