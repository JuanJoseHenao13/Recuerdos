// Layout principal de la aplicación
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'
import GlobalNav from '@/components/layout/GlobalNav'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { ToastContainer } from '@/components/ui/Toast'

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
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300`}>
        <Providers>
          <ThemeProvider>
            <NotificationProvider>
              {/* Navegación Global */}
              <GlobalNav />
              
              {/* Contenido principal */}
              <main>
                {children}
              </main>
              
              {/* Contenedor de notificaciones */}
              <ToastContainer />
            </NotificationProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  )
}