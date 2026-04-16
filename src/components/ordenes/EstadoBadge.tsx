// Badge visual para mostrar el estado de una orden - Diseño profesional
import { cn } from '@/lib/utils'

interface Props {
  estado: string
  className?: string
}

// Paleta de colores profesional para estados
const ESTADO_COLORS: Record<string, string> = {
  ingresado:            'bg-stone text-stone-dark border border-stone',
  en_diagnostico:       'bg-amber-50 text-amber-700 border border-amber-200',
  presupuesto_enviado:  'bg-blue-50 text-blue-700 border border-blue-200',
  en_reparacion:        'bg-orange-50 text-orange-700 border border-orange-200',
  en_pintura:           'bg-purple-50 text-purple-700 border border-purple-200',
  en_horneado:          'bg-red-50 text-red-700 border border-red-200',
  listo_para_retiro:    'bg-green-50 text-green-700 border border-green-200',
  entregado:            'bg-emerald-50 text-emerald-700 border border-emerald-200',
}

const ESTADO_LABELS: Record<string, string> = {
  ingresado:            'Ingresado',
  en_diagnostico:       'En diagnóstico',
  presupuesto_enviado:  'Presupuesto enviado',
  en_reparacion:        'En reparación',
  en_pintura:           'En pintura',
  en_horneado:          'En horneado',
  listo_para_retiro:    'Listo para retiro',
  entregado:            'Entregado',
}

export function EstadoBadge({ estado, className }: Props) {
  return (
    <span className={cn(
      'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold shadow-sm transition-all duration-200 hover:shadow-md',
      ESTADO_COLORS[estado] ?? 'bg-stone text-stone-dark border border-stone',
      className
    )}>
      {ESTADO_LABELS[estado] ?? estado}
    </span>
  )
}