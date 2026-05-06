// Protección de rutas según rol
import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const { nextUrl, auth: session } = req
  
  // Si es una ruta de API, dejar pasar sin procesar
  if (nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.next()
  }
  
  const isLoggedIn = !!session?.user

  const isAdminRoute  = nextUrl.pathname.startsWith('/(admin)') ||
                        nextUrl.pathname.startsWith('/dashboard') ||
                        nextUrl.pathname.startsWith('/clientes') ||
                        nextUrl.pathname.startsWith('/ordenes')
  const isClienteRoute = nextUrl.pathname.startsWith('/mis-ordenes')
  const isAuthRoute    = nextUrl.pathname.startsWith('/login') ||
                         nextUrl.pathname.startsWith('/registro')

  // Redirigir si no está autenticado
  if ((isAdminRoute || isClienteRoute) && !isLoggedIn) {
    return NextResponse.redirect(new URL('/login', nextUrl))
  }

  // Redirigir si es cliente intentando acceder a rutas de admin
  if (isAdminRoute && session?.user?.rol !== 'admin') {
    return NextResponse.redirect(new URL('/mis-ordenes', nextUrl))
  }

  // Redirigir si ya está logueado e intenta ir al login
  if (isAuthRoute && isLoggedIn) {
    const destino = session?.user?.rol === 'admin' ? '/dashboard' : '/mis-ordenes'
    return NextResponse.redirect(new URL(destino, nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|fotos).*)'],
}