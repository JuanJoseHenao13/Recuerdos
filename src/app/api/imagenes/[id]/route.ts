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
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    console.log('🔍 DELETE endpoint llamado')
    
    // Desenvolver params asíncronos con await
    const resolvedParams = await params
    console.log('📋 Params completos:', JSON.stringify(resolvedParams, null, 2))
    console.log('🆔 ID recibido (raw):', resolvedParams.id, 'Tipo:', typeof resolvedParams.id)
    console.log('🆔 ID recibido (stringified):', JSON.stringify(resolvedParams.id))
    
    // Verificar si resolvedParams.id es undefined o null
    if (!resolvedParams.id) {
      console.error('❌ resolvedParams.id es undefined/null')
      return NextResponse.json(
        { error: 'ID de imagen no proporcionado.' },
        { status: 400 }
      )
    }
    
    // Simplificar validación del ID
    const id = parseInt(resolvedParams.id)
    console.log('🔢 ID parseado:', id, 'Tipo:', typeof id, 'isNaN:', isNaN(id))
    
    if (isNaN(id) || id <= 0) {
      console.error('❌ ID inválido:', { 
        original: resolvedParams.id, 
        originalType: typeof resolvedParams.id,
        parsed: id, 
        parsedType: typeof id,
        isNaN: isNaN(id),
        isNan: isNaN(id),
        isLessThanZero: id <= 0
      })
      return NextResponse.json(
        { error: 'ID de imagen inválido. Debe ser un número positivo.' },
        { status: 400 }
      )
    }
    
    console.log('✅ ID válido, continuando con eliminación...')

    // Verificar que la imagen existe
    const imagenExistente = await prisma.imagenFigura.findUnique({
      where: { id }
    })

    if (!imagenExistente) {
      console.error('Imagen no encontrada, ID:', id)
      return NextResponse.json(
        { error: 'Imagen no encontrada' },
        { status: 404 }
      )
    }

    console.log('Eliminando imagen:', { id, nombre: imagenExistente.nombre })

    // Eliminar la imagen
    await prisma.imagenFigura.delete({
      where: { id }
    })

    console.log('Imagen eliminada exitosamente:', { id, nombre: imagenExistente.nombre })

    return NextResponse.json(
      { 
        success: true,
        message: 'Imagen eliminada exitosamente',
        data: { id, nombre: imagenExistente.nombre }
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error al eliminar imagen:', error)
    console.error('Stack trace:', error instanceof Error ? error.stack : 'No stack available')
    
    // Convertir error a Error si no lo es
    const errorObj = error instanceof Error ? error : new Error(String(error))
    const errorMessage = errorObj.message.toLowerCase()
    
    // Manejo específico de errores comunes
    if (errorMessage.includes('record to delete') || errorMessage.includes('foreign key')) {
      return NextResponse.json(
        { error: 'No se puede eliminar la imagen: está siendo utilizada en otros registros' },
        { status: 409 }
      )
    }
    
    if (errorMessage.includes('not found') || errorMessage.includes('no existe')) {
      return NextResponse.json(
        { error: 'Imagen no encontrada en la base de datos' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { 
        error: 'Error al eliminar imagen',
        details: process.env.NODE_ENV === 'development' ? errorMessage : 'Error interno del servidor'
      },
      { status: 500 }
    )
  }
}
