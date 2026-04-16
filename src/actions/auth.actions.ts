'use server'
// Acción: registrar nuevo cliente
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { registroSchema, type RegistroInput } from '@/lib/validations'

export async function registrarCliente(data: RegistroInput) {
  // Validar datos con Zod
  const parsed = registroSchema.safeParse(data)
  if (!parsed.success) return { error: parsed.error.errors[0].message }

  // Verificar que el email no exista
  const existe = await prisma.user.findUnique({ where: { email: data.email } })
  if (existe) return { error: 'Este email ya está registrado' }

  // Hashear contraseña y crear usuario
  const hash = await bcrypt.hash(data.password, 12)
  await prisma.user.create({
    data: {
      nombre_completo:   data.nombre_completo,
      email:             data.email,
      telefono_whatsapp: data.telefono_whatsapp,
      password:          hash,
      rol:               'cliente',
    }
  })

  return { success: true }
}