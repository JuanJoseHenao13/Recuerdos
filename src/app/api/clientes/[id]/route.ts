import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// PUT - Actualizar cliente
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    const body = await request.json()
    const { nombre_completo, email, telefono_whatsapp, direccion_entrega, activo } = body

    // Verificar si el cliente existe
    const clienteExistente = await prisma.user.findUnique({
      where: { id }
    })

    if (!clienteExistente) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      )
    }

    // Si el email cambia, verificar que no exista otro cliente con ese email
    if (email !== clienteExistente.email) {
      const emailExistente = await prisma.user.findFirst({
        where: {
          email,
          id: { not: id }
        }
      })

      if (emailExistente) {
        return NextResponse.json(
          { error: 'El email ya está registrado por otro cliente' },
          { status: 400 }
        )
      }
    }

    const clienteActualizado = await prisma.user.update({
      where: { id },
      data: {
        nombre_completo,
        email,
        telefono_whatsapp,
        direccion_entrega,
        activo: activo !== undefined ? activo : clienteExistente.activo
      }
    })

    return NextResponse.json(clienteActualizado)
  } catch (error) {
    console.error('Error al actualizar cliente:', error)
    return NextResponse.json(
      { error: 'Error al actualizar cliente' },
      { status: 500 }
    )
  }
}

// DELETE - Eliminar cliente
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id)
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'ID de cliente inválido' },
        { status: 400 }
      )
    }

    // Verificar si el cliente existe
    const clienteExistente = await prisma.user.findUnique({
      where: { id }
    })

    if (!clienteExistente) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 404 }
      )
    }

    // Eliminar el cliente
    await prisma.user.delete({
      where: { id }
    })

    return NextResponse.json(
      { 
        success: true,
        message: 'Cliente eliminado exitosamente',
        data: { id, nombre: clienteExistente.nombre_completo }
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error al eliminar cliente:', error)
    
    // Manejo específico de errores comunes
    if (error instanceof Error) {
      if (error.message.includes('record to delete')) {
        return NextResponse.json(
          { error: 'No se puede eliminar el cliente: tiene órdenes asociadas' },
          { status: 409 }
        )
      }
      
      if (error.message.includes('foreign key constraint')) {
        return NextResponse.json(
          { error: 'No se puede eliminar: el cliente está asociado a otros registros' },
          { status: 409 }
        )
      }
    }

    return NextResponse.json(
      { 
        error: 'Error al eliminar cliente',
        details: (error as Error).message
      },
      { status: 500 }
    )
  }
}