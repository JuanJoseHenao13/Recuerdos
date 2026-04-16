// Utilidades globales del proyecto
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Combinar clases Tailwind sin conflictos
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Etiquetas legibles para cada estado de orden
export const ESTADO_LABELS: Record<string, string> = {
  ingresado:            'Ingresado',
  en_diagnostico:       'En diagnóstico',
  presupuesto_enviado:  'Presupuesto enviado',
  en_reparacion:        'En reparación',
  en_pintura:           'En pintura',
  en_horneado:          'En horneado',
  listo_para_retiro:    'Listo para retiro',
  entregado:            'Entregado',
}

// Colores Tailwind por estado para badges
export const ESTADO_COLORS: Record<string, string> = {
  ingresado:            'bg-gray-100 text-gray-700',
  en_diagnostico:       'bg-yellow-100 text-yellow-800',
  presupuesto_enviado:  'bg-blue-100 text-blue-800',
  en_reparacion:        'bg-orange-100 text-orange-800',
  en_pintura:           'bg-purple-100 text-purple-800',
  en_horneado:          'bg-red-100 text-red-800',
  listo_para_retiro:    'bg-green-100 text-green-800',
  entregado:            'bg-teal-100 text-teal-800',
}

// Formatear fechas en español
export function formatFecha(fecha: Date | string): string {
  return new Date(fecha).toLocaleDateString('es-CO', {
    day: '2-digit', month: 'long', year: 'numeric'
  })
}