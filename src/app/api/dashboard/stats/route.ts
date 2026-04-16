// API endpoint para estadísticas del dashboard con datos reales
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    // Obtener estadísticas reales de la base de datos
    const [
      totalUsuarios,
      usuariosActivos,
      totalOrdenes,
      ordenesRecientes,
      ordenesEnProceso,
      ordenesCompletadas,
      totalImagenes
    ] = await Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { activo: true } }),
      prisma.orden.count(),
      prisma.orden.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          cliente: {
            select: { nombre_completo: true }
          }
        }
      }),
      prisma.orden.count({
        where: {
          estado: {
            in: ['en_reparacion', 'en_pintura', 'en_horneado']
          }
        }
      }),
      prisma.orden.count({
        where: { estado: 'entregado' }
      }),
      prisma.imagenFigura.count()
    ])

    // Calcular estadísticas adicionales
    const usuariosInactivos = totalUsuarios - usuariosActivos
    const ordenesPendientes = totalOrdenes - ordenesEnProceso - ordenesCompletadas
    const tasaCompletacion = totalOrdenes > 0 ? (ordenesCompletadas / totalOrdenes * 100).toFixed(1) : '0'

    return NextResponse.json({
      usuarios: {
        total: totalUsuarios,
        activos: usuariosActivos,
        inactivos: usuariosInactivos
      },
      ordenes: {
        total: totalOrdenes,
        enProceso: ordenesEnProceso,
        completadas: ordenesCompletadas,
        pendientes: ordenesPendientes,
        tasaCompletacion: `${tasaCompletacion}%`,
        recientes: ordenesRecientes.map(orden => ({
          id: orden.id,
          cliente: orden.cliente.nombre_completo,
          descripcion: orden.descripcion_pieza,
          estado: orden.estado,
          fecha: orden.createdAt.toISOString().split('T')[0]
        }))
      },
      imagenes: {
        total: totalImagenes
      },
      resumen: {
        totalActividades: totalOrdenes + totalImagenes,
        crecimientoUsuarios: usuariosActivos > 0,
        sistemaSaludable: ordenesPendientes < totalOrdenes * 0.2
      }
    })

  } catch (error) {
    console.error('Error al obtener estadísticas del dashboard:', error)
    return NextResponse.json(
      { error: 'Error al obtener estadísticas' },
      { status: 500 }
    )
  }
}
