// API endpoint para registro de usuarios
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { nombre_completo, email, telefono_whatsapp, password } = body

    // Validaciones básicas
    if (!nombre_completo || !email || !telefono_whatsapp || !password) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'La contraseña debe tener al menos 6 caracteres' },
        { status: 400 }
      )
    }

    // Verificar si el usuario ya existe
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'El email ya está registrado' },
        { status: 400 }
      )
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(password, 12)

    // Crear el nuevo usuario
    const newUser = await prisma.user.create({
      data: {
        nombre_completo,
        email,
        telefono_whatsapp,
        password: hashedPassword,
        rol: 'cliente', // Por defecto, los nuevos registros son clientes
        activo: true
      }
    })

    // Devolver respuesta exitosa sin la contraseña
    const { password: _, ...userWithoutPassword } = newUser

    return NextResponse.json(
      { 
        message: 'Usuario creado exitosamente',
        user: userWithoutPassword
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error en registro:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
