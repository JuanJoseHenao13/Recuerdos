// Tipos globales extendidos de Prisma
import { User, Orden, BitacoraOrden, FotoOrden } from '@prisma/client'

// Extender el tipo User para incluir propiedades de sesión
export interface UserWithRol extends User {
  rol: 'admin' | 'cliente'
}

// Tipos para la sesión de NextAuth
declare module 'next-auth' {
  interface Session {
    user: {
      id: string
      name: string
      email: string
      rol: 'admin' | 'cliente'
      telefono: string
    }
  }

  interface User {
    rol: 'admin' | 'cliente'
    telefono: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    rol: 'admin' | 'cliente'
    id: string
    telefono: string
  }
}

// Tipos para componentes
export interface OrdenConCliente extends Orden {
  cliente: {
    nombre_completo: string
    telefono_whatsapp: string
    email?: string
  }
}

export interface OrdenCompleta extends Orden {
  cliente: {
    nombre_completo: string
    email?: string
    telefono_whatsapp: string
  }
  fotos: FotoOrden[]
  bitacoras: (BitacoraOrden & {
    usuario: { nombre_completo: string }
  })[]
}

export interface ClienteConOrdenes extends User {
  _count: {
    ordenes: number
  }
  ordenes?: {
    id: number
    descripcion_pieza: string
    estado: string
    createdAt: Date
    fecha_entrega_real?: Date
  }[]
}