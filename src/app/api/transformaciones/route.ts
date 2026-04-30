import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const DATA_FILE = path.join(process.cwd(), 'data', 'transformaciones.json')

// Asegurar que el directorio data existe
const ensureDataDir = () => {
  const dataDir = path.dirname(DATA_FILE)
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

// Leer transformaciones desde el archivo
const getTransformaciones = () => {
  ensureDataDir()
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
  ensureDataDir()
  fs.writeFileSync(DATA_FILE, JSON.stringify(transformaciones, null, 2))
}

export async function GET() {
  try {
    const transformaciones = getTransformaciones()
    return NextResponse.json({
      success: true,
      transformaciones
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Error al obtener las transformaciones'
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, price, beforeImage, afterImage, rating } = body

    // Validar datos requeridos
    if (!title || !description || !price || !beforeImage || !afterImage) {
      return NextResponse.json({
        success: false,
        error: 'Faltan datos requeridos'
      }, { status: 400 })
    }

    const transformaciones = getTransformaciones()
    const nuevaTransformacion = {
      id: Date.now().toString(),
      title,
      description,
      price: parseFloat(price),
      beforeImage,
      afterImage,
      rating: rating || 5,
      createdAt: new Date().toISOString()
    }

    transformaciones.push(nuevaTransformacion)
    saveTransformaciones(transformaciones)

    return NextResponse.json({
      success: true,
      transformacion: nuevaTransformacion
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Error al crear la transformación'
    }, { status: 500 })
  }
}
