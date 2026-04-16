import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hash = await bcrypt.hash('admin123', 12)
  await prisma.user.upsert({
    where: { email: 'admin@tusrecuerdos.co' },
    update: {},
    create: {
      nombre_completo:   'Administrador',
      email:             'admin@tusrecuerdos.co',
      telefono_whatsapp: '3001234567',
      password:          hash,
      rol:               'admin',
    }
  })
  console.log('✅ Admin creado: admin@tusrecuerdos.co / admin123')
}

main().catch(console.error).finally(() => prisma.$disconnect())

