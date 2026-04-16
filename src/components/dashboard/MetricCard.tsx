// Card de métrica para el dashboard admin - Diseño profesional
interface Props {
  titulo: string
  valor:  number | string
  icono:  React.ReactNode
  color?: string
  trend?: {
    value: number
    isPositive: boolean
  }
}

export function MetricCard({ titulo, valor, icono, color = 'bg-gradient-to-br from-cream to-clay', trend }: Props) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className={`p-4 rounded-xl ${color} shadow-md`}>
            {icono}
          </div>
          <div>
            <p className="text-sm font-medium text-stone-600 uppercase tracking-wide">{titulo}</p>
            <p className="text-3xl font-bold text-stone-800 mt-1">{valor}</p>
          </div>
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
            trend.isPositive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
          }`}>
            <span>{trend.isPositive ? '+' : '-'}</span>
            <span>{trend.value}%</span>
          </div>
        )}
      </div>
    </div>
  )
}