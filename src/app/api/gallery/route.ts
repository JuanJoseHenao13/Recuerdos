import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    // Obtener todas las imágenes de la base de datos
    const imagenes = await prisma.imagenFigura.findMany({
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Formatear las imágenes para la respuesta
    const imagenesFormateadas = imagenes.map((imagen: any) => ({
      id: imagen.id,
      title: imagen.nombre,
      imageUrl: imagen.url_imagen,
      category: imagen.categoria,
      description: imagen.descripcion,
      price: imagen.precio,
      createdAt: imagen.createdAt
    }))

    return NextResponse.json({
      success: true,
      data: imagenesFormateadas
    })
  } catch (error) {
    console.error('Error al obtener imágenes:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al obtener las imágenes de la galería',
        details: (error as Error).message
      },
      { status: 500 }
    )
  }
}
