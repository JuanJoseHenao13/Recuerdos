import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

interface Transformacion {
  id: string
  title: string
  description: string
  price: number
  beforeImage: string
  afterImage: string
  rating: number
}

const DATA_FILE = path.join(process.cwd(), 'data', 'transformaciones.json')

// Leer transformaciones desde el archivo
const getTransformaciones = () => {
  if (!fs.existsSync(DATA_FILE)) {
    return []
  }
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    return []
  }
}

// Guardar transformaciones en el archivo
const saveTransformaciones = (transformaciones: any[]) => {
  const dataDir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  fs.writeFileSync(DATA_FILE, JSON.stringify(transformaciones, null, 2))
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const transformaciones = getTransformaciones()
    
    // Encontrar y eliminar la transformación
    console.log('Buscando ID:', id)
    console.log('Transformaciones disponibles:', transformaciones.map((t: Transformacion) => ({ id: t.id, type: typeof t.id })))
    const index = transformaciones.findIndex((t: Transformacion) => t.id === id)
    console.log('Índice encontrado:', index)
    if (index === -1) {
      return NextResponse.json({
        success: false,
        error: 'Transformación no encontrada',
        id,
        availableIds: transformaciones.map((t: Transformacion) => t.id)
      }, { status: 404 })
    }

    const transformacionEliminada = transformaciones[index]
    
    // Eliminar imágenes del sistema de archivos
    try {
      if (transformacionEliminada.beforeImage) {
        const beforePath = path.join(process.cwd(), 'public', transformacionEliminada.beforeImage)
        if (fs.existsSync(beforePath)) {
          fs.unlinkSync(beforePath)
        }
      }
      
      if (transformacionEliminada.afterImage) {
        const afterPath = path.join(process.cwd(), 'public', transformacionEliminada.afterImage)
        if (fs.existsSync(afterPath)) {
          fs.unlinkSync(afterPath)
        }
      }
    } catch (error) {
      console.error('Error deleting images:', error)
      // Continuar incluso si no se pueden eliminar las imágenes
    }

    // Eliminar del array
    transformaciones.splice(index, 1)
    saveTransformaciones(transformaciones)

    return NextResponse.json({
      success: true,
      message: 'Transformación eliminada correctamente'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Error al eliminar la transformación'
    }, { status: 500 })
  }
}
