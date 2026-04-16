// Esquemas Zod para validar formularios
import { z } from 'zod'

export const loginSchema = z.object({
  email:    z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

export const registroSchema = z.object({
  nombre_completo:   z.string().min(3, 'Nombre muy corto'),
  email:             z.string().email('Email inválido'),
  telefono_whatsapp: z.string().min(10, 'Teléfono inválido'),
  password:          z.string().min(6, 'Mínimo 6 caracteres'),
})

export const nuevaOrdenSchema = z.object({
  cliente_id:            z.number({ required_error: 'Selecciona un cliente' }),
  descripcion_pieza:     z.string().min(5, 'Describe la pieza').max(150),
  tipo_trabajo:          z.string().optional(),
  fecha_promesa_entrega: z.string().optional(),
  notas_admin:           z.string().optional(),
})

export const cambiarEstadoSchema = z.object({
  estado:      z.string().min(1, 'Selecciona un estado'),
  notas_admin: z.string().optional(),
})

export type LoginInput    = z.infer<typeof loginSchema>
export type RegistroInput = z.infer<typeof registroSchema>
export type NuevaOrdenInput    = z.infer<typeof nuevaOrdenSchema>
export type CambiarEstadoInput = z.infer<typeof cambiarEstadoSchema>