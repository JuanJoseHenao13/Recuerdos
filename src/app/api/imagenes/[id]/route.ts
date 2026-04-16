// API endpoints para PUT y DELETE de imágenes de figuras
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// PUT - Actualizar imagen
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const body = await request.json()
    const { nombre, descripcion, url_imagen, categoria, precio, activo } = body

    // Verificar que la imagen existe
    const imagenExistente = await prisma.imagenFigura.findUnique({
      where: { id }
    })

    if (!imagenExistente) {
      return NextResponse.json(
        { error: 'Imagen no encontrada' },
        { status: 404 }
      )
    }

    const imagenActualizada = await prisma.imagenFigura.update({
      where: { id },
      data: {
        nombre,
        descripcion,
        url_imagen,
        categoria,
        precio: precio ? parseFloat(precio) : null,
        activo: activo !== undefined ? activo : imagenExistente.activo
      }
    })

    return NextResponse.json(imagenActualizada)
  } catch (error) {
    console.error('Error al actualizar imagen:', error)
    return NextResponse.json(
      { error: 'Error al actualizar imagen' },
      { status: 500 }
    )
  }
}

// DELETE - Eliminar imagen
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)

    // Verificar que la imagen existe
    const imagenExistente = await prisma.imagenFigura.findUnique({
      where: { id }
    })

    if (!imagenExistente) {
      return NextResponse.json(
        { error: 'Imagen no encontrada' },
        { status: 404 }
      )
    }

    await prisma.imagenFigura.delete({
      where: { id }
    })

    return NextResponse.json(
      { message: 'Imagen eliminada exitosamente' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error al eliminar imagen:', error)
    return NextResponse.json(
      { error: 'Error al eliminar imagen' },
      { status: 500 }
    )
  }
}
