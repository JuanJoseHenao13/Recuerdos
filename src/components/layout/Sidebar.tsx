// Sidebar de navegación para admin y cliente - Diseño profesional
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'
import { cn } from '@/lib/utils'
import { Home, Users, Package, Camera, Settings, LogOut, Image as ImageIcon, Edit3 } from 'lucide-react'

interface NavItem {
  href:  string
  label: string
  icon:  React.ReactNode
}

interface Props {
  rol:   'admin' | 'cliente'
  items: NavItem[]
}

export function Sidebar({ rol, items }: Props) {
  const pathname = usePathname()

  const adminItems: NavItem[] = [
    { href: '/dashboard', label: 'Dashboard', icon: <Home className="w-4 h-4" /> },
    { href: '/ordenes', label: 'Órdenes', icon: <Package className="w-4 h-4" /> },
    { href: '/clientes', label: 'Clientes', icon: <Users className="w-4 h-4" /> },
    { href: '/imagenes', label: 'Imágenes', icon: <ImageIcon className="w-4 h-4" /> },
    { href: '/transformaciones', label: 'Antes y Después', icon: <Camera className="w-4 h-4" /> },
    { href: '/blog-admin', label: 'Blog', icon: <Edit3 className="w-4 h-4" /> },
    { href: '/settings', label: 'Configuración', icon: <Settings className="w-4 h-4" /> },
  ]

  const clienteItems: NavItem[] = [
    { href: '/mis-ordenes', label: 'Mis Órdenes', icon: <Package className="w-4 h-4" /> },
    { href: '/perfil', label: 'Mi Perfil', icon: <Settings className="w-4 h-4" /> },
  ]

  const navigationItems = rol === 'admin' ? adminItems : clienteItems

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-white to-stone-50 dark:from-gray-900 dark:to-gray-800 border-r border-stone-200 dark:border-gray-700 flex flex-col shadow-lg">
      {/* Logo con diseño profesional */}
      <div className="p-6 border-b border-stone-200 dark:border-gray-700 bg-gradient-to-r from-cream to-white dark:from-gray-800 dark:to-gray-900">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-terracota rounded-lg flex items-center justify-center shadow-md">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-xl text-terracota-dark dark:text-white font-bold">Tus Recuerdos</h1>
            <p className="text-xs text-stone-600 dark:text-gray-300 font-medium">
              {rol === 'admin' ? 'Panel Administrador' : 'Mi Portal'}
            </p>
          </div>
        </div>
      </div>

      {/* Navegación con diseño mejorado */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group',
              pathname === item.href
                ? 'bg-gradient-terracota text-white shadow-lg transform scale-105'
                : 'text-stone-700 dark:text-gray-200 hover:bg-cream dark:hover:bg-gray-700 hover:text-terracota-dark dark:hover:text-white hover:shadow-md hover:transform hover:scale-102'
            )}
          >
            <div className={cn(
              'w-5 h-5 flex items-center justify-center transition-colors',
              pathname === item.href ? 'text-white' : 'text-terracota group-hover:text-terracota-dark'
            )}>
              {item.icon}
            </div>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Cerrar sesión con diseño profesional */}
      <div className="p-4 border-t border-stone-200 dark:border-gray-700 bg-gradient-to-r from-stone-50 to-white dark:from-gray-800 dark:to-gray-900">
        <button
          onClick={() => signOut({ callbackUrl: '/login' })}
          className="w-full text-left px-4 py-3 text-sm font-medium text-stone-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 hover:shadow-md transition-all duration-200 flex items-center gap-3 group"
        >
          <LogOut className="w-4 h-4 text-stone-500 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  )
}