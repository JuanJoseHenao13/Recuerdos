'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAppNotifications } from '@/hooks/useNotifications'
import { signIn } from 'next-auth/react'
import { Eye, EyeOff, Lock, Mail, ArrowRight, Sparkles, Shield, Zap, AlertCircle } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const { showSuccess, showError, showWarning } = useAppNotifications()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isFocused, setIsFocused] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validaciones básicas
    if (!email || !password) {
      showError('Error de Validación', 'Por favor, completa todos los campos.')
      setLoading(false)
      return
    }

    if (!email.includes('@')) {
      showError('Error de Validación', 'Por favor, ingresa un email válido.')
      setLoading(false)
      return
    }

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        showError('Error al Iniciar Sesión', 'Credenciales incorrectas. Por favor, inténtalo de nuevo.')
      } else {
        showSuccess('¡Bienvenido de Vuelta!', 'Has iniciado sesión exitosamente.')
        router.push('/dashboard')
        router.refresh()
      }
    } catch (error) {
      showError('Error de Conexión', 'No se pudo conectar con el servidor. Por favor, inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16"></div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-lg w-full">
          {/* Logo and Title */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-2xl mb-6 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Sparkles className="w-10 h-10 text-white relative z-10 transform group-hover:scale-110 transition-transform duration-300" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
              <span className="block bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                Bienvenido de Vuelta
              </span>
              <span className="block text-3xl md:text-4xl mt-2 bg-gradient-to-r from-pink-300 to-yellow-300 bg-clip-text text-transparent">
                a Tu Arte
              </span>
            </h1>
            <p className="text-white/80 text-lg font-medium">Inicia sesión para gestionar tus obras maestras</p>
          </div>

          {/* Login Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:shadow-3xl hover:scale-105">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-white/90 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused('email')}
                  onBlur={() => setIsFocused('')}
                  className={`w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${
                    isFocused === 'email' ? 'bg-white/20 border-purple-500' : ''
                  }`}
                  placeholder="tu@email.com"
                  required
                />
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-semibold text-white/90 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsFocused('password')}
                  onBlur={() => setIsFocused('')}
                  className={`w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${
                    isFocused === 'password' ? 'bg-white/20 border-purple-500' : ''
                  }`}
                  placeholder="•••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-xl text-sm font-medium backdrop-blur-sm animate-pulse flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Iniciando sesión...
                </>
              ) : (
                <>
                  Iniciar Sesión
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

            {/* Additional Options */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between text-white/80 text-sm">
                <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded border-white/30 bg-white/10 text-purple-600 focus:ring-purple-500 focus:ring-2" />
                  <span>Recordarme</span>
                </label>
                <a href="#" className="text-purple-300 hover:text-purple-200 font-semibold underline underline-offset-2 transition-all duration-300 hover:underline-offset-4">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <div className="text-center">
                <p className="text-white/80 text-sm">
                  ¿No tienes cuenta?{' '}
                  <Link href="/registro" className="text-purple-300 hover:text-purple-200 font-semibold underline underline-offset-2 transition-all duration-300 hover:underline-offset-4">
                    Regístrate aquí
                  </Link>
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center justify-center space-x-6 text-white/60 text-sm">
                <Link href="/seguimiento" className="hover:text-white/80 transition-colors flex items-center gap-1">
                  <Zap className="w-4 h-4" />
                  Rastrear orden
                </Link>
                <span className="text-white/40">·</span>
                <Link href="#" className="hover:text-white/80 transition-colors flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  Ayuda
                </Link>
              </div>
              <p className="text-center text-white/40 text-xs mt-4">
                © 2026 Tus Recuerdos - Pereira, Colombia ❤️
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .bg-grid-16 {
          background-size: 16px 16px;
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
        }
      `}</style>
    </div>
  )
}
