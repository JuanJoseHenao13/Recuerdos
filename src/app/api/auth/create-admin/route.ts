import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    // Verificar si ya existe un admin
    const existingAdmin = await prisma.user.findFirst({
      where: { rol: 'admin' }
    })

    if (existingAdmin) {
      return NextResponse.json(
        { error: 'Ya existe un usuario admin' },
        { status: 400 }
      )
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash('123456789', 12)

    // Crear el usuario admin
    const admin = await prisma.user.create({
      data: {
        nombre_completo: 'Administrador',
        email: 'admin@tusrecuerdos.co',
        telefono_whatsapp: '+57 300 000 0000',
        password: hashedPassword,
        rol: 'admin',
        activo: true
      }
    })

    // Devolver respuesta exitosa sin la contraseña
    const { password: _, ...adminWithoutPassword } = admin

    return NextResponse.json(
      { 
        message: 'Usuario admin creado exitosamente',
        admin: adminWithoutPassword
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error creando admin:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
