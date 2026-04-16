'use server'
// Acciones para gestión de órdenes
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { enviarNotificacion } from '@/lib/whatsapp'
import { revalidatePath } from 'next/cache'
import type { NuevaOrdenInput, CambiarEstadoInput } from '@/lib/validations'

// Crear nueva orden (solo admin)
export async function crearOrden(data: NuevaOrdenInput) {
  const session = await auth()
  if (session?.user?.rol !== 'admin') return { error: 'Sin permisos' }

  const orden = await prisma.orden.create({
    data: {
      cliente_id:            data.cliente_id,
      descripcion_pieza:     data.descripcion_pieza,
      tipo_trabajo:          data.tipo_trabajo,
      fecha_promesa_entrega: data.fecha_promesa_entrega
        ? new Date(data.fecha_promesa_entrega) : null,
      notas_admin: data.notas_admin,
    }
  })

  revalidatePath('/ordenes')
  return { success: true, ordenId: orden.id }
}

// Cambiar estado de una orden - dispara bitácora + WhatsApp
export async function cambiarEstado(ordenId: number, data: CambiarEstadoInput) {
  const session = await auth()
  if (session?.user?.rol !== 'admin') return { error: 'Sin permisos' }

  // Obtener orden actual con datos del cliente
  const orden = await prisma.orden.findUnique({
    where: { id: ordenId },
    include: { cliente: true }
  })
  if (!orden) return { error: 'Orden no encontrada' }

  const estadoAnterior = orden.estado

  // Actualizar estado
  await prisma.orden.update({
    where: { id: ordenId },
    data: {
      estado: data.estado as any,
      notas_admin: data.notas_admin,
      fecha_entrega_real: data.estado === 'entregado' ? new Date() : undefined,
    }
  })

  // Enviar notificación WhatsApp
  const mensaje = await enviarNotificacion(
    orden.cliente.telefono_whatsapp,
    data.estado,
    ordenId
  )

  // Registrar en bitácora automáticamente
  await prisma.bitacoraOrden.create({
    data: {
      orden_id:                ordenId,
      usuario_id:              Number(session.user.id),
      estado_anterior:         estadoAnterior,
      estado_nuevo:            data.estado,
      mensaje_whatsapp_enviado: mensaje,
    }
  })

  revalidatePath(`/ordenes/${ordenId}`)
  return { success: true }
}

// Obtener todas las órdenes (admin) o solo las propias (cliente)
export async function getOrdenes() {
  const session = await auth()
  if (!session?.user) return []

  if (session.user.rol === 'admin') {
    return prisma.orden.findMany({
      include: { cliente: { select: { nombre_completo: true, telefono_whatsapp: true } } },
      orderBy: { createdAt: 'desc' }
    })
  }

  return prisma.orden.findMany({
    where: { cliente_id: Number(session.user.id) },
    orderBy: { createdAt: 'desc' }
  })
}

// Obtener detalle de una orden con bitácora y fotos
export async function getOrdenDetalle(ordenId: number) {
  return prisma.orden.findUnique({
    where: { id: ordenId },
    include: {
      cliente:  { select: { nombre_completo: true, email: true, telefono_whatsapp: true } },
      fotos:    { orderBy: { createdAt: 'asc' } },
      bitacoras: {
        include: { usuario: { select: { nombre_completo: true } } },
        orderBy: { createdAt: 'desc' }
      }
    }
  })
}