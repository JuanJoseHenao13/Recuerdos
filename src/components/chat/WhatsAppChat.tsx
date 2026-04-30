'use client'

import { useState, useEffect } from 'react'
import { MessageCircle, X, Send, Phone, Clock, Check, CheckCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
  read?: boolean
}

interface QuickReply {
  id: string
  text: string
  action: 'message' | 'call' | 'service'
  value?: string
}

const BUSINESS_HOURS = {
  start: 9, // 9 AM
  end: 18, // 6 PM
  days: [1, 2, 3, 4, 5] // Monday to Friday
}

const QUICK_REPLIES: QuickReply[] = [
  { id: '1', text: '¿Cuáles son sus servicios?', action: 'message', value: 'Me gustaría conocer sus servicios de restauración cerámica' },
  { id: '2', text: 'Solicitar cotización', action: 'message', value: 'Necesito una cotización para restaurar una pieza de cerámica' },
  { id: '3', text: 'Llamar ahora', action: 'call' },
  { id: '4', text: 'Ver trabajos', action: 'service', value: '/galeria' }
]

const BOT_RESPONSES = {
  greeting: '¡Hola! 👋 Bienvenido a Tus Recuerdos Cerámica. Soy tu asistente virtual. ¿En qué puedo ayudarte hoy?',
  services: 'Ofrecemos servicios de restauración, pintura y arreglos de cerámica. ¿Qué tipo de pieza necesitas restaurar?',
  hours: 'Nuestro horario de atención es de lunes a viernes de 9:00 AM a 6:00 PM. ¿Te gustaría que te contactemos fuera de horario?',
  contact: 'Puedes contactarnos directamente al +57 300 123 4567 o visitar nuestro taller. ¿Prefieres que te agendemos una visita?',
  default: 'Gracias por tu mensaje. Un especialista te responderá pronto. Mientras tanto, ¿te gustaría ver nuestros trabajos anteriores?'
}

export function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isOnline, setIsOnline] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  // Verificar horario de atención
  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date()
      const day = now.getDay()
      const hour = now.getHours()
      
      const isBusinessDay = BUSINESS_HOURS.days.includes(day)
      const isBusinessHour = hour >= BUSINESS_HOURS.start && hour < BUSINESS_HOURS.end
      
      setIsOnline(isBusinessDay && isBusinessHour)
    }

    checkBusinessHours()
    const interval = setInterval(checkBusinessHours, 60000) // Check every minute

    return () => clearInterval(interval)
  }, [])

  // Enviar mensaje a WhatsApp
  const sendToWhatsApp = (message: string) => {
    const phoneNumber = '573001234567' // Reemplazar con tu número real
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank')
  }

  // Agregar mensaje al chat
  const addMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
      read: sender === 'bot'
    }
    setMessages(prev => [...prev, newMessage])
  }

  // Manejar envío de mensaje
  const handleSendMessage = () => {
    if (!inputValue.trim()) return

    const userMessage = inputValue.trim()
    addMessage(userMessage, 'user')
    setInputValue('')
    setIsTyping(true)

    // Simular respuesta del bot
    setTimeout(() => {
      let response = BOT_RESPONSES.default

      if (userMessage.toLowerCase().includes('servicio')) {
        response = BOT_RESPONSES.services
      } else if (userMessage.toLowerCase().includes('horario') || userMessage.toLowerCase().includes('atención')) {
        response = BOT_RESPONSES.hours
      } else if (userMessage.toLowerCase().includes('contactar') || userMessage.toLowerCase().includes('teléfono')) {
        response = BOT_RESPONSES.contact
      }

      addMessage(response, 'bot')
      setIsTyping(false)
    }, 1500)
  }

  // Manejar quick reply
  const handleQuickReply = (reply: QuickReply) => {
    if (reply.action === 'message' && reply.value) {
      addMessage(reply.value, 'user')
      setIsTyping(true)
      
      setTimeout(() => {
        addMessage(BOT_RESPONSES.services, 'bot')
        setIsTyping(false)
      }, 1000)
    } else if (reply.action === 'call') {
      window.open('tel:+573001234567', '_blank')
    } else if (reply.action === 'service' && reply.value) {
      window.open(reply.value, '_blank')
    }
  }

  // Mensaje de bienvenida al abrir
  const handleOpenChat = () => {
    setIsOpen(true)
    if (messages.length === 0) {
      setTimeout(() => {
        addMessage(BOT_RESPONSES.greeting, 'bot')
      }, 500)
    }
  }

  // Formatear hora
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <>
      {/* Botón flotante */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleOpenChat}
          className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <MessageCircle className="w-6 h-6" />
          {isOnline && (
            <div className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-white" />
          )}
        </motion.button>
      )}

      {/* Ventana del chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className={`fixed bottom-6 right-6 z-50 bg-white rounded-2xl shadow-2xl overflow-hidden ${
              isMinimized ? 'w-80 h-14' : 'w-96 h-[600px]'
            } transition-all duration-300`}
          >
            {/* Header */}
            <div className="bg-green-500 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  {isOnline && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-green-500" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold">Tus Recuerdos</h3>
                  <p className="text-xs opacity-90">
                    {isOnline ? 'En línea' : 'Fuera de horario'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                  <motion.div
                    animate={{ rotate: isMinimized ? 180 : 0 }}
                    className="w-4 h-4"
              >
                ↓
              </motion.div>
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-white/20 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Contenido del chat */}
            {!isMinimized && (
              <>
                {/* Mensajes */}
                <div className="flex-1 p-4 overflow-y-auto h-[400px] bg-gray-50">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`mb-4 flex ${
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-green-500 text-white'
                            : 'bg-white text-gray-800 shadow'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <div className={`flex items-center gap-1 mt-1 text-xs ${
                          message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                        }`}>
                          <span>{formatTime(message.timestamp)}</span>
                          {message.sender === 'user' && (
                            message.read ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Indicador de escritura */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start mb-4"
                    >
                      <div className="bg-white text-gray-800 px-4 py-2 rounded-2xl shadow">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Quick Replies */}
                {messages.length === 1 && (
                  <div className="px-4 py-2 bg-white border-t">
                    <div className="flex flex-wrap gap-2">
                      {QUICK_REPLIES.map((reply) => (
                        <button
                          key={reply.id}
                          onClick={() => handleQuickReply(reply)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm transition-colors"
                        >
                          {reply.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Input */}
                <div className="p-4 bg-white border-t">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Escribe un mensaje..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-green-500"
                    />
                    <button
                      onClick={() => sendToWhatsApp(inputValue || 'Hola, necesito información sobre sus servicios')}
                      className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-full transition-colors"
                      title="Chatear por WhatsApp"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                    <span>
                      {isOnline ? 'Respuesta rápida' : 'Responderemos en cuanto sea posible'}
                    </span>
                    <button
                      onClick={() => sendToWhatsApp('Hola, necesito hablar con un especialista')}
                      className="flex items-center gap-1 hover:text-green-600 transition-colors"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Llamar</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
