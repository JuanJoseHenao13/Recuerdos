// Configuración de NextAuth con Credentials Provider
import NextAuth from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email:    { label: 'Email',      type: 'email' },
        password: { label: 'Contraseña', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        // Buscar usuario activo en la base de datos
        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        })

        if (!user || !user.activo) return null

        // Verificar contraseña con bcrypt
        const ok = await bcrypt.compare(credentials.password as string, user.password)
        if (!ok) return null

        return {
          id:      String(user.id),
          name:    user.nombre_completo,
          email:   user.email ?? '',
          rol:     user.rol,
          telefono: user.telefono_whatsapp,
        }
      }
    })
  ],
  callbacks: {
    // Agregar rol y id al token JWT
    async jwt({ token, user }) {
      if (user) {
        token.rol      = (user as any).rol
        token.id       = (user as any).id
        token.telefono = (user as any).telefono
      }
      return token
    },
    // Exponer rol y id en la sesión del cliente
    async session({ session, token }) {
      if (token) {
        session.user.rol      = token.rol as string
        session.user.id       = token.id as string
        session.user.telefono = token.telefono as string
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
    error:  '/login',
  },
  session: { strategy: 'jwt' },
})