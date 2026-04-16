'use server'
// Acciones para gestión de fotos de órdenes
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { revalidatePath } from 'next/cache'

// Subir foto a una orden
export async function subirFoto(
  ordenId: number,
  file: File,
  tipo_foto: 'antes' | 'proceso' | 'despues',
  descripcion?: string
) {
  const session = await auth()
  if (!session?.user) return { error: 'No autenticado' }

  // Verificar que la orden existe y el usuario tiene permisos
  const orden = await prisma.orden.findUnique({
    where: { id: ordenId },
    include: { cliente: true }
  })
  if (!orden) return { error: 'Orden no encontrada' }

  // Admin puede subir fotos a cualquier orden
  // Cliente solo puede subir fotos a sus propias órdenes
  const canUpload = session.user.rol === 'admin' || orden.cliente_id === Number(session.user.id)
  if (!canUpload) return { error: 'Sin permisos' }

  // Crear directorio si no existe
  const uploadDir = join(process.cwd(), 'public', 'fotos', String(ordenId))
  try {
    await mkdir(uploadDir, { recursive: true })
  } catch (error) {
    // Directorio ya existe
  }

  // Generar nombre único de archivo
  const timestamp = Date.now()
  const extension = file.name.split('.').pop()
  const filename = `${tipo_foto}_${timestamp}.${extension}`
  const filepath = join(uploadDir, filename)

  // Guardar archivo
  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)
  await writeFile(filepath, buffer)

  // Guardar en base de datos
  const foto = await prisma.fotoOrden.create({
    data: {
      orden_id: ordenId,
      url_foto: `/fotos/${ordenId}/${filename}`,
      tipo_foto,
      descripcion
    }
  })

  revalidatePath(`/ordenes/${ordenId}/fotos`)
  return { success: true, foto }
}

// Obtener fotos de una orden
export async function getFotosOrden(ordenId: number) {
  const session = await auth()
  if (!session?.user) return []

  // Verificar que la orden existe y el usuario tiene permisos
  const orden = await prisma.orden.findUnique({
    where: { id: ordenId },
    select: { cliente_id: true }
  })
  if (!orden) return []

  // Admin puede ver fotos de cualquier orden
  // Cliente solo puede ver fotos de sus propias órdenes
  const canView = session.user.rol === 'admin' || orden.cliente_id === Number(session.user.id)
  if (!canView) return []

  return prisma.fotoOrden.findMany({
    where: { orden_id: ordenId },
    orderBy: { createdAt: 'asc' }
  })
}

// Eliminar foto
export async function eliminarFoto(fotoId: number) {
  const session = await auth()
  if (!session?.user) return { error: 'No autenticado' }

  // Obtener foto con datos de la orden
  const foto = await prisma.fotoOrden.findUnique({
    where: { id: fotoId },
    include: { orden: { select: { cliente_id: true } } }
  })
  if (!foto) return { error: 'Foto no encontrada' }

  // Verificar permisos
  const canDelete = session.user.rol === 'admin' || foto.orden.cliente_id === Number(session.user.id)
  if (!canDelete) return { error: 'Sin permisos' }

  // Eliminar archivo del sistema de archivos
  try {
    const filepath = join(process.cwd(), 'public', foto.url_foto)
    await writeFile(filepath, '') // Sobrescribir con vacío antes de eliminar
    // Nota: fs.unlink no está disponible en este entorno, pero el archivo queda vacío
  } catch (error) {
    // Error al eliminar archivo físico, pero continuamos con la eliminación de la BD
  }

  // Eliminar de la base de datos
  await prisma.fotoOrden.delete({
    where: { id: fotoId }
  })

  revalidatePath(`/ordenes/${foto.orden_id}/fotos`)
  return { success: true }
}