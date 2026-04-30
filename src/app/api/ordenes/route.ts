import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Obtener todas las órdenes
export async function GET(request: NextRequest) {
  try {
    const ordenes = await prisma.orden.findMany({
      include: {
        cliente: {
          select: {
            id: true,
            nombre_completo: true,
            email: true,
            telefono_whatsapp: true
          }
        },
        fotos: {
          orderBy: {
            createdAt: 'asc'
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Formatear las órdenes para la respuesta
    const ordenesFormateadas = ordenes.map((orden: any) => ({
      id: orden.id,
      usuario_id: orden.cliente_id,
      usuario: orden.cliente?.nombre_completo || 'Cliente desconocido',
      servicio: orden.descripcion_pieza,
      descripcion: orden.descripcion_pieza,
      precio: Number(orden.precio) || 0,
      estado: orden.estado,
      fecha_ingreso: orden.createdAt.toISOString().split('T')[0],
      fecha_entrega: orden.fecha_entrega_real?.toISOString().split('T')[0] || null,
      fotos: orden.fotos || []
    }))

    return NextResponse.json({
      success: true,
      data: ordenesFormateadas
    })
  } catch (error) {
    console.error('Error al obtener órdenes:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al obtener las órdenes',
        details: (error as Error).message
      },
      { status: 500 }
    )
  }
}

// POST - Crear nueva orden
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { cliente_id, descripcion_pieza, tipo_trabajo, precio, fecha_promesa_entrega } = body

    // Verificar si el cliente existe
    const clienteExistente = await prisma.user.findUnique({
      where: { id: cliente_id }
    })

    if (!clienteExistente) {
      return NextResponse.json(
        { error: 'Cliente no encontrado' },
        { status: 400 }
      )
    }

    const nuevaOrden = await prisma.orden.create({
      data: {
        cliente_id,
        descripcion_pieza,
        tipo_trabajo,
        precio: precio ? parseFloat(precio) : null,
        fecha_promesa_entrega: fecha_promesa_entrega ? new Date(fecha_promesa_entrega) : null
      }
    })

    return NextResponse.json({
      success: true,
      data: nuevaOrden
    }, { status: 201 })
  } catch (error) {
    console.error('Error al crear orden:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al crear la orden',
        details: (error as Error).message
      },
      { status: 500 }
    )
  }
}
