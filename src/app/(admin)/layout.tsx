// Layout para páginas de administrador
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/layout/Sidebar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  
  if (!session || session.user?.rol !== 'admin') {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar rol="admin" items={[]} />
      <main className="flex-1 bg-stone-50">
        {children}
      </main>
    </div>
  )
}