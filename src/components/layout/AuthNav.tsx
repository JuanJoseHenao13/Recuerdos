'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Home, User, Package, Settings, LogOut, Menu, X, ChevronDown } from 'lucide-react'

interface AuthNavProps {
  user: {
    name: string
    email: string
    rol: string
  }
}

export default function AuthNav({ user }: AuthNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  return (
    <div className="fixed top-0 left-0 right-0 bg-white shadow-md border-b border-gray-200 z-50">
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
            
            <div className="text-sm text-gray-600">
                <span className="font-medium">Bienvenido:</span> {user.name}
            </div>
          </div>

          {/* Navegación principal */}
          <nav className="hidden md:flex items-center gap-6">
            {user.rol === 'admin' && (
              <>
                <Link href="/dashboard" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                  Dashboard
                </Link>
                <Link href="/clientes" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                  Clientes
                </Link>
                <Link href="/ordenes" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                  Órdenes
                </Link>
              </>
            )}
            
            {user.rol === 'cliente' && (
              <>
                <Link href="/perfil" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                  Mi Perfil
                </Link>
                <Link href="/mis-ordenes" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                  Mis Órdenes
                </Link>
              </>
            )}
          </nav>

          {/* Perfil y logout */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium transition-colors"
              >
                <User className="w-5 h-5" />
                {user.name}
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <p className="text-sm font-medium text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                    <p className="text-xs text-purple-600 font-medium capitalize">{user.rol}</p>
                  </div>
                  
                  {user.rol === 'admin' && (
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
                  
                  {user.rol === 'cliente' && (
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
                      onClick={() => window.location.href = '/api/auth/signout'}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar sesión
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Menú móvil */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-700 hover:text-purple-600"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col gap-4">
              {user.rol === 'admin' && (
                <>
                  <Link href="/dashboard" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                    Dashboard
                  </Link>
                  <Link href="/clientes" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                    Clientes
                  </Link>
                  <Link href="/ordenes" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                    Órdenes
                  </Link>
                </>
              )}
              
              {user.rol === 'cliente' && (
                <>
                  <Link href="/perfil" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                    Mi Perfil
                  </Link>
                  <Link href="/mis-ordenes" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
                    Mis Órdenes
                  </Link>
                </>
              )}
              
              <button
                onClick={() => window.location.href = '/api/auth/signout'}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Cerrar sesión
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  )
}
