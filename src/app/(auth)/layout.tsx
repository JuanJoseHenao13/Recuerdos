// Layout para páginas de autenticación
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()

  // Si no hay sesión, redirigir al login
  if (!session) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen">
      {/* El GlobalNav ya está en el layout principal */}
      {children}
    </div>
  )
}