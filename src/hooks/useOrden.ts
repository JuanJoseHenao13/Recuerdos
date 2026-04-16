'use client'
// Hook personalizado para gestión de órdenes
import { useState, useEffect } from 'react'
import { getOrdenes } from '@/actions/orden.actions'
import { type OrdenConCliente } from '@/types'

export function useOrdenes() {
  const [ordenes, setOrdenes] = useState<OrdenConCliente[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const cargarOrdenes = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getOrdenes()
      setOrdenes(data as OrdenConCliente[])
    } catch (err) {
      setError('Error al cargar las órdenes')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    cargarOrdenes()
  }, [])

  return {
    ordenes,
    loading,
    error,
    refetch: cargarOrdenes
  }
}