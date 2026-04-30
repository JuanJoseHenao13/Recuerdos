'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAppNotifications } from '@/hooks/useNotifications'
import { Eye, EyeOff, Lock, Mail, User, ArrowRight, Sparkles, Shield, Zap, Phone, CheckCircle, AlertCircle } from 'lucide-react'

export default function RegistroPage() {
  const router = useRouter()
  const { showSuccess, showError, showWarning } = useAppNotifications()
  const [formData, setFormData] = useState({
    nombre_completo: '',
    email: '',
    telefono_whatsapp: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isFocused, setIsFocused] = useState('')
  const [passwordStrength, setPasswordStrength] = useState(0)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Calculate password strength
    if (name === 'password') {
      const strength = calculatePasswordStrength(value)
      setPasswordStrength(strength)
    }
  }

  const calculatePasswordStrength = (password: string) => {
    if (!password) return 0
    let strength = 0
    
    // Length check
    if (password.length >= 8) strength += 1
    if (password.length >= 12) strength += 1
    
    // Complexity checks
    if (/[a-z]/.test(password)) strength += 1
    if (/[A-Z]/.test(password)) strength += 1
    if (/[0-9]/.test(password)) strength += 1
    if (/[^a-zA-Z0-9]/.test(password)) strength += 1
    
    return Math.min(strength, 5)
  }

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case 0: return 'bg-gray-200'
      case 1: return 'bg-red-500'
      case 2: return 'bg-orange-500'
      case 3: return 'bg-yellow-500'
      case 4: return 'bg-lime-500'
      case 5: return 'bg-green-500'
      default: return 'bg-gray-200'
    }
  }

  const getPasswordStrengthText = () => {
    switch (passwordStrength) {
      case 0: return ''
      case 1: return 'Muy débil'
      case 2: return 'Débil'
      case 3: return 'Regular'
      case 4: return 'Fuerte'
      case 5: return 'Muy fuerte'
      default: return ''
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Validaciones básicas
    if (formData.password !== formData.confirmPassword) {
      showError('Error de Validación', 'Las contraseñas no coinciden. Por favor, verifica y vuelve a intentarlo.')
      setLoading(false)
      return
    }

    if (formData.password.length < 6) {
      showError('Error de Validación', 'La contraseña debe tener al menos 6 caracteres.')
      setLoading(false)
      return
    }

    if (!formData.email.includes('@')) {
      showError('Error de Validación', 'Por favor, ingresa un email válido.')
      setLoading(false)
      return
    }

    try {
      // Enviar datos a la API
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        showSuccess('¡Registro Exitoso!', 'Tu cuenta ha sido creada exitosamente. Ahora puedes iniciar sesión.')
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      } else {
        showError('Error en el Registro', data.error || 'No se pudo completar el registro. Por favor, inténtalo de nuevo.')
      }
    } catch (error) {
      showError('Error en el Registro', 'Ha ocurrido un error al registrar tu cuenta. Por favor, inténtalo de nuevo.')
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
                Crea tu Cuenta
              </span>
              <span className="block text-3xl md:text-4xl mt-2 bg-gradient-to-r from-pink-300 to-yellow-300 bg-clip-text text-transparent">
                y Comienza a Restaurar
              </span>
            </h1>
            <p className="text-white/80 text-lg font-medium">Únete a la comunidad de restauración de cerámica</p>
          </div>

          {/* Registration Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl shadow-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:shadow-3xl hover:scale-105">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor="nombre_completo" className="block text-sm font-semibold text-white/90 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Nombre Completo
                </label>
                <div className="relative">
                  <input
                    id="nombre_completo"
                    name="nombre_completo"
                    type="text"
                    placeholder="Juan Pérez"
                    value={formData.nombre_completo}
                    onChange={handleChange}
                    onFocus={() => setIsFocused('nombre_completo')}
                    onBlur={() => setIsFocused('')}
                    className={`w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${
                      isFocused === 'nombre_completo' ? 'bg-white/20 border-purple-500' : ''
                    }`}
                    required
                  />
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <div className="relative">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="tu@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setIsFocused('email')}
                    onBlur={() => setIsFocused('')}
                    className={`w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${
                      isFocused === 'email' ? 'bg-white/20 border-purple-500' : ''
                    }`}
                    required
                  />
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                </div>
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label htmlFor="telefono_whatsapp" className="block text-sm font-semibold text-white/90 flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Teléfono WhatsApp
                </label>
                <div className="relative">
                  <input
                    id="telefono_whatsapp"
                    name="telefono_whatsapp"
                    type="tel"
                    placeholder="+57 300 123 4567"
                    value={formData.telefono_whatsapp}
                    onChange={handleChange}
                    onFocus={() => setIsFocused('telefono_whatsapp')}
                    onBlur={() => setIsFocused('')}
                    className={`w-full px-4 py-3 pl-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${
                      isFocused === 'telefono_whatsapp' ? 'bg-white/20 border-purple-500' : ''
                    }`}
                    required
                  />
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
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
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="•••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    onFocus={() => setIsFocused('password')}
                    onBlur={() => setIsFocused('')}
                    className={`w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${
                      isFocused === 'password' ? 'bg-white/20 border-purple-500' : ''
                    }`}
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
                
                {/* Password Strength Indicator */}
                {formData.password && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-white/70">Fuerza de contraseña</span>
                      <span className="text-xs text-white/70">{getPasswordStrengthText()}</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                        style={{ width: `${(passwordStrength / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-white/90 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Confirmar Contraseña
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="•••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onFocus={() => setIsFocused('confirmPassword')}
                    onBlur={() => setIsFocused('')}
                    className={`w-full px-4 py-3 pr-12 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-300 ${
                      isFocused === 'confirmPassword' ? 'bg-white/20 border-purple-500' : ''
                    }`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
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
                    Creando cuenta...
                  </>
                ) : (
                  <>
                    Crear Cuenta
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Additional Options */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-center text-white/80 text-sm">
                <label className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded border-white/30 bg-white/10 text-purple-600 focus:ring-purple-500 focus:ring-2" />
                  <span>Acepto los términos y condiciones</span>
                </label>
              </div>

              <div className="text-center">
                <p className="text-white/80 text-sm">
                  ¿Ya tienes cuenta?{' '}
                  <Link href="/login" className="text-purple-300 hover:text-purple-200 font-semibold underline underline-offset-2 transition-all duration-300 hover:underline-offset-4">
                    Inicia sesión aquí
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
