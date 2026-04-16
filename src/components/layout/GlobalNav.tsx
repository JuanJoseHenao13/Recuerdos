'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Home, Menu, X, ChevronDown, User, LogOut, Phone, Mail, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

export default function GlobalNav() {
  const { data: session, status } = useSession()
  const { theme, toggleTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeAllMenus = () => {
    setIsMenuOpen(false)
    setIsProfileOpen(false)
  }

  const handleSignOut = () => {
    signOut({ callbackUrl: '/' })
  }

  // No renderizar hasta que el componente esté montado para evitar errores de hidratación
  if (!mounted) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 h-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-32 h-8 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 h-8 bg-gray-200 rounded-full animate-pulse"></div>
            <div className="w-32 h-8 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Navegación Global Fija */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700' : 'bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-700'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo y botón de volver al inicio */}
            <div className="flex items-center gap-4">
              <Link 
                href="/" 
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-300 hover:scale-105 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <span className="relative z-10 flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Volver al inicio
                </span>
              </Link>
              
              {/* Logo/Nombre de la empresa */}
              <div className="hidden sm:block">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-200">Tus Recuerdos</h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">Cerámica y Arte</p>
              </div>
            </div>

            {/* Navegación principal */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="/servicios" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                Servicios
              </Link>
              <Link href="/galeria" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                Galería
              </Link>
              <Link href="/sobre-nosotros" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                Sobre Nosotros
              </Link>
              <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                Blog
              </Link>
              <Link href="/contacto" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                Contacto
              </Link>
            </nav>

            {/* Acciones de usuario */}
            <div className="flex items-center gap-4">
              
              {/* Toggle de tema global */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                title={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                )}
              </button>
              
              {/* Usuario autenticado */}
              {session && status === 'authenticated' ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium transition-colors"
                  >
                    <User className="w-5 h-5" />
                    <span className="hidden sm:inline">{session.user?.name}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                      <div className="px-4 py-2 border-b border-gray-200">
                        <p className="text-sm font-medium text-gray-900">{session.user?.name}</p>
                        <p className="text-xs text-gray-500">{session.user?.email}</p>
                        <p className="text-xs text-purple-600 font-medium capitalize">{session.user?.rol}</p>
                      </div>
                      
                      {session.user?.rol === 'admin' && (
                        <>
                          <Link href="/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Dashboard
                          </Link>
                          <Link href="/clientes" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Clientes
                          </Link>
                          <Link href="/ordenes" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Órdenes
                          </Link>
                        </>
                      )}
                      
                      {session.user?.rol === 'cliente' && (
                        <>
                          <Link href="/perfil" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Mi Perfil
                          </Link>
                          <Link href="/mis-ordenes" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Mis Órdenes
                          </Link>
                        </>
                      )}
                      
                      <div className="border-t border-gray-200 mt-2 pt-2">
                        <button
                          onClick={handleSignOut}
                          className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <LogOut className="w-4 h-4" />
                          Cerrar sesión
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Usuario no autenticado */
                <div className="flex items-center gap-2">
                  <Link 
                    href="/login" 
                    className="text-purple-600 hover:text-purple-700 font-medium transition-colors"
                  >
                    Iniciar Sesión
                  </Link>
                  <Link 
                    href="/contacto" 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    Personalizar Ahora
                  </Link>
                </div>
              )}

              {/* Menú móvil */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Menú móvil */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 py-4">
              <nav className="flex flex-col gap-4">
                <Link href="/servicios" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                  Servicios
                </Link>
                <Link href="/galeria" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                  Galería
                </Link>
                <Link href="/sobre-nosotros" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                  Sobre Nosotros
                </Link>
                <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                  Blog
                </Link>
                <Link href="/contacto" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                  Contacto
                </Link>
                
                                
                {/* Usuario móvil */}
                {session && status === 'authenticated' ? (
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div className="px-4 py-2 bg-gray-50 dark:bg-gray-700 rounded-lg mb-2">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-200">{session.user?.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{session.user?.rol}</p>
                    </div>
                    
                    {session.user?.rol === 'admin' && (
                      <>
                        <Link href="/dashboard" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                          Dashboard
                        </Link>
                        <Link href="/clientes" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                          Clientes
                        </Link>
                        <Link href="/ordenes" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                          Órdenes
                        </Link>
                      </>
                    )}
                    
                    {session.user?.rol === 'cliente' && (
                      <>
                        <Link href="/perfil" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                          Mi Perfil
                        </Link>
                        <Link href="/mis-ordenes" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors">
                          Mis Órdenes
                        </Link>
                      </>
                    )}
                    
                    <button
                      onClick={handleSignOut}
                      className="flex items-center gap-2 text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar sesión
                    </button>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <Link href="/login" className="block text-purple-600 hover:text-purple-700 dark:hover:text-purple-400 font-medium transition-colors">
                      Iniciar Sesión
                    </Link>
                    <Link href="/contacto" className="block text-purple-600 hover:text-purple-700 dark:hover:text-purple-400 font-medium transition-colors">
                      Personalizar Ahora
                    </Link>
                  </div>
                )}
              </nav>
            </div>
          )}
        </div>
      </div>

      {/* Espacio para el nav fijo */}
      <div className="h-16"></div>
    </>
  )
}
