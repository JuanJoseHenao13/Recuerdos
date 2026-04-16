'use server'
// Acciones para gestión de clientes
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

// Obtener todos los clientes (solo admin)
export async function getClientes() {
  const session = await auth()
  if (session?.user?.rol !== 'admin') return []

  return prisma.user.findMany({
    where: { rol: 'cliente', activo: true },
    select: {
      id: true,
      nombre_completo: true,
      email: true,
      telefono_whatsapp: true,
      direccion_entrega: true,
      createdAt: true,
      _count: { select: { ordenes: true } }
    },
    orderBy: { nombre_completo: 'asc' }
  })
}

// Obtener cliente por ID (admin o propio cliente)
export async function getCliente(id: number) {
  const session = await auth()
  if (!session?.user) return null

  // Admin puede ver cualquier cliente
  if (session.user.rol === 'admin') {
    return prisma.user.findUnique({
      where: { id, rol: 'cliente', activo: true },
      include: {
        ordenes: {
          orderBy: { createdAt: 'desc' },
          select: {
            id: true,
            descripcion_pieza: true,
            estado: true,
            createdAt: true,
            fecha_entrega_real: true
          }
        }
      }
    })
  }

  // Cliente solo puede ver su propio perfil
  if (Number(session.user.id) === id) {
    return prisma.user.findUnique({
      where: { id, rol: 'cliente', activo: true },
      select: {
        id: true,
        nombre_completo: true,
        email: true,
        telefono_whatsapp: true,
        direccion_entrega: true,
        createdAt: true
      }
    })
  }

  return null
}

// Actualizar datos del cliente (admin o propio cliente)
export async function actualizarCliente(id: number, data: Partial<{
  nombre_completo: string
  email: string
  telefono_whatsapp: string
  direccion_entrega: string
}>) {
  const session = await auth()
  if (!session?.user) return { error: 'No autenticado' }

  // Verificar permisos
  const canEdit = session.user.rol === 'admin' || Number(session.user.id) === id
  if (!canEdit) return { error: 'Sin permisos' }

  // Si es cliente, no puede cambiar email a uno existente
  if (session.user.rol === 'cliente' && data.email) {
    const existe = await prisma.user.findFirst({
      where: { email: data.email, id: { not: id } }
    })
    if (existe) return { error: 'Email ya está en uso' }
  }

  const cliente = await prisma.user.update({
    where: { id },
    data: {
      ...data,
      // Solo admin puede cambiar email
      email: session.user.rol === 'admin' ? data.email : undefined
    }
  })

  revalidatePath(session.user.rol === 'admin' ? `/clientes/${id}` : '/perfil')
  return { success: true, cliente }
}

// Desactivar cliente (solo admin)
export async function desactivarCliente(id: number) {
  const session = await auth()
  if (session?.user?.rol !== 'admin') return { error: 'Sin permisos' }

  await prisma.user.update({
    where: { id },
    data: { activo: false }
  })

  revalidatePath('/clientes')
  return { success: true }
}