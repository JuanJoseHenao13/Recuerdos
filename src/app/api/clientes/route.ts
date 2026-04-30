import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// GET - Obtener todos los clientes
export async function GET(request: NextRequest) {
  try {
    const clientes = await prisma.user.findMany({
      where: {
        rol: 'cliente'
      },
      select: {
        id: true,
        nombre_completo: true,
        email: true,
        telefono_whatsapp: true,
        direccion_entrega: true,
        activo: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({
      success: true,
      data: clientes
    })
  } catch (error) {
    console.error('Error al obtener clientes:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al obtener los clientes',
        details: (error as Error).message
      },
      { status: 500 }
    )
  }
}

// POST - Crear nuevo cliente
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre_completo, email, telefono_whatsapp, direccion_entrega, activo } = body

    // Verificar si el email ya existe
    const clienteExistente = await prisma.user.findUnique({
      where: { email }
    })

    if (clienteExistente) {
      return NextResponse.json(
        { error: 'El email ya está registrado' },
        { status: 400 }
      )
    }

    const nuevoCliente = await prisma.user.create({
      data: {
        nombre_completo,
        email,
        telefono_whatsapp,
        direccion_entrega,
        rol: 'cliente',
        activo: activo ?? true
      }
    })

    return NextResponse.json({
      success: true,
      data: nuevoCliente
    }, { status: 201 })
  } catch (error) {
    console.error('Error al crear cliente:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Error al crear el cliente',
        details: (error as Error).message
      },
      { status: 500 }
    )
  }
}