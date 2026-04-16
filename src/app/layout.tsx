// Layout principal de la aplicación
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import GlobalNav from '@/components/layout/GlobalNav'
import { ThemeProvider } from '@/contexts/ThemeContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Tus Recuerdos - Restauración de Cerámica',
  description: 'Restauramos piezas de cerámica y objetos con valor sentimental',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.className} transition-colors duration-300`}>
        <Providers>
          <ThemeProvider>
            {/* Navegación Global en todas las páginas */}
            <GlobalNav />
            
            {/* Contenido principal */}
            {children}
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  )
}