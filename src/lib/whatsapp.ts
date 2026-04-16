// Servicio de WhatsApp - simulado por consola, preparado para Twilio
const MENSAJES: Record<string, string> = {
  en_diagnostico:      'Tu pieza #{id} está siendo diagnosticada.',
  presupuesto_enviado: 'Hemos enviado el presupuesto para tu pieza #{id}.',
  en_reparacion:       '¡Tu pieza #{id} está en proceso de reparación!',
  en_pintura:          'Tu pieza #{id} está en la etapa de pintura.',
  en_horneado:         'Tu pieza #{id} está siendo horneada.',
  listo_para_retiro:   '¡Tu pieza #{id} está lista para retirar!',
  entregado:           'Gracias por confiar en Tus Recuerdos. Tu pieza #{id} fue entregada.',
}

export async function enviarNotificacion(
  telefono: string,
  estado: string,
  ordenId: number
): Promise<string> {
  const mensaje = (MENSAJES[estado] ?? 'Estado actualizado.')
    .replace('#{id}', String(ordenId))

  if (process.env.WHATSAPP_ENABLED !== 'true') {
    // Modo simulación: solo imprime en consola del servidor
    console.log(`[WhatsApp SIMULADO] -> ${telefono}: ${mensaje}`)
    return mensaje
  }

  // TODO: activar cuando se tengan credenciales Twilio
  // const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN)
  // await client.messages.create({ from: process.env.TWILIO_FROM, to: `whatsapp:${telefono}`, body: mensaje })

  return mensaje
}