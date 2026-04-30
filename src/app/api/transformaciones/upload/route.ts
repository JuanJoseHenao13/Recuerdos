import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const type = formData.get('type') as string

    if (!file) {
      return NextResponse.json({
        success: false,
        error: 'No se proporcionó ningún archivo'
      }, { status: 400 })
    }

    // Validar que sea una imagen
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!validTypes.includes(file.type)) {
      return NextResponse.json({
        success: false,
        error: 'El archivo debe ser una imagen (JPEG, PNG, WebP o GIF)'
      }, { status: 400 })
    }

    // Validar tamaño máximo (5MB)
    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      return NextResponse.json({
        success: false,
        error: 'La imagen no debe superar los 5MB'
      }, { status: 400 })
    }

    // Crear directorio si no existe
    const uploadDir = path.join(process.cwd(), 'public', 'transformaciones')
    try {
      await mkdir(uploadDir, { recursive: true })
    } catch (error) {
      // El directorio ya existe, no hay problema
    }

    // Generar nombre único
    const timestamp = Date.now()
    const extension = file.name.split('.').pop()
    const filename = `${type}-${timestamp}.${extension}`
    const filepath = path.join(uploadDir, filename)

    // Guardar archivo
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filepath, buffer)

    // URL de la imagen
    const imageUrl = `/transformaciones/${filename}`

    return NextResponse.json({
      success: true,
      imageUrl
    })
  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json({
      success: false,
      error: 'Error al subir la imagen'
    }, { status: 500 })
  }
}
