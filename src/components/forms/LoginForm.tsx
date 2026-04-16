'use client'
// Formulario de login con React Hook Form + Zod - Diseño profesional
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { loginSchema, type LoginInput } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export default function LoginForm() {
  const router  = useRouter()
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginInput) => {
    try {
      setError('')
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false
      })

      if (result?.error) {
        setError('Credenciales inválidas')
      } else {
        window.location.href = '/dashboard'
      }
    } catch (error) {
      setError('Error al iniciar sesión')
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="tu@email.com"
            {...register('email')}
            className={`border-gray-300 focus:border-orange-500 focus:ring-orange-500 transition-all duration-200 ${errors.email ? 'border-red-500 ring-red-500' : ''}`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs font-medium mt-1 flex items-center gap-1">
              <span>!</span>
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
            Contraseña
          </label>
          <Input
            id="password"
            type="password"
            placeholder="********"
            {...register('password')}
            className={`border-gray-300 focus:border-orange-500 focus:ring-orange-500 transition-all duration-200 ${errors.password ? 'border-red-500 ring-red-500' : ''}`}
          />
          {errors.password && (
            <p className="text-red-500 text-xs font-medium mt-1 flex items-center gap-1">
              <span>!</span>
              {errors.password.message}
            </p>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-medium shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-red-500 font-bold">!</span>
              {error}
            </div>
          </div>
        )}

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Iniciando...
            </span>
          ) : (
            'Iniciar sesión'
          )}
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-600">
          ¿No tienes cuenta?{' '}
          <Link 
            href="/registro" 
            className="text-orange-600 hover:text-orange-700 font-semibold underline decoration-2 underline-offset-2 transition-all duration-200"
          >
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  )
}