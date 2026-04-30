'use client'

import { ArrowRight, Heart, Users, Award, MapPin, Mail, Phone, Camera, Sparkles, Shield, Clock, MessageCircle, Share2, Camera as Instagram } from 'lucide-react'
import Link from 'next/link'

export default function SobreNosotrosPage() {
  const team = [
    {
      name: "María González",
      role: "Fundadora y Maestra Ceramista",
      experience: "15+ años",
      gradient: "from-pink-400 to-rose-500"
    },
    {
      name: "Carlos Rodríguez", 
      role: "Especialista en Restauración",
      experience: "10+ años",
      gradient: "from-blue-400 to-cyan-500"
    },
    {
      name: "Laura Martínez",
      role: "Diseñadora Principal",
      experience: "8+ años", 
      gradient: "from-purple-400 to-indigo-500"
    },
    {
      name: "Diego Herrera",
      role: "Maestro Artesano",
      experience: "12+ años",
      gradient: "from-orange-400 to-red-500"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="inline-flex p-4 bg-white/10 backdrop-blur-sm rounded-full mb-8">
            <Heart className="w-12 h-12 text-white" />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Tus Recuerdos,
            <span className="block bg-gradient-to-r from-pink-400 to-yellow-400 bg-clip-text text-transparent">
              {" "}nuestra pasión
            </span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Somos más que un taller de cerámica. Somos guardianes de tus recuerdos, 
            artistas que transforman y guardan emociones, y artesanos dedicados a preservar 
            lo que más valoras.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' })} className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Conoce nuestro equipo
            </button>
            <button onClick={() => document.getElementById('workshop')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all duration-300">
              Visita nuestro taller
            </button>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nuestra
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {" "}historia
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Todo comenzó en 2019, en un pequeño taller en Pereira. María González, 
                nuestra fundadora, descubrió que cada pieza rota contaba una historia 
                que merecía ser preservada.
              </p>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Lo que empezó como un hobby se convirtió en una misión: devolver la vida 
                a objetos con valor sentimental y crear nuevas obras que capturen momentos 
                inolvidables.
              </p>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Hoy, somos un equipo de 4 artesanos apasionados que han ayudado a más de 
                2,500 familias a preservar sus recuerdos más preciados.
              </p>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">2019</div>
                  <div className="text-gray-600 text-sm">Año de fundación</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-pink-600 mb-2">4</div>
                  <div className="text-gray-600 text-sm">Artesanos expertos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">2,500+</div>
                  <div className="text-gray-600 text-sm">Familias ayudadas</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuestra Filosofía</h3>
                <blockquote className="text-xl text-gray-700 italic leading-relaxed">
                  "Cada pieza de cerámica que toca nuestras manos lleva una emoción, 
                  un recuerdo, un pedazo de corazón. No trabajamos con barro, 
                  trabajamos con historias."
                </blockquote>
                <p className="text-right text-gray-900 font-semibold mt-4">- María González, Fundadora</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nuestros
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {" "}valores
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Los principios que guian cada obra que creamos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Pasión</h3>
              <p className="text-gray-600">Amamos lo que hacemos y se nota en cada detalle</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Calidad</h3>
              <p className="text-gray-600">Nunca comprometemos la excelencia</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Conexión</h3>
              <p className="text-gray-600">Nos conectamos emocionalmente con cada cliente</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Maestría</h3>
              <p className="text-gray-600">Dominamos técnicas tradicionales y modernas</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              El equipo detrás de
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {" "}Tus Recuerdos
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Artesanos apasionados con años de experiencia y dedicación
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className={`w-32 h-32 mx-auto rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white text-3xl font-bold`}>
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-white rounded-full shadow-lg px-3 py-1">
                    <span className="text-sm font-bold text-gray-900">{member.experience}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-gray-600 mb-4">{member.role}</p>
                
                <div className="flex justify-center gap-2">
                  <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-purple-100 transition-colors">
                    <Instagram className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-purple-100 transition-colors">
                    <MessageCircle className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop */}
      <section id="workshop" className="py-20 px-4 bg-gradient-to-r from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Nuestro
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {" "}taller
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                Ubicado en el corazón de Pereira, nuestro taller es un espacio donde 
                la tradición cerámica se encuentra con la innovación moderna.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Ubicación Estratégica</h3>
                    <p className="text-gray-600">Cra 26 #45-67, Pereira, Risaralda</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Horario de Atención</h3>
                    <p className="text-gray-600">Lunes a Viernes: 9am - 6pm</p>
                    <p className="text-gray-600">Sábados: 10am - 4pm</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Visitas Guiadas</h3>
                    <p className="text-gray-600">Conoce nuestro proceso y técnicas</p>
                  </div>
                </div>
              </div>
              
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
                Agendar visita al taller
              </button>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">¿Por qué visitarnos?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Ver nuestro proceso artesanal en vivo</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Conocer a los artesanos detrás de tu obra</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Explorar nuestra galería de obras terminadas</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2"></div>
                    <span className="text-gray-700">Recibir asesoría personalizada gratuita</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900 to-pink-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            ¿Lista para compartir tu historia con nosotros?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Cada pieza cerámica tiene una historia que contar. 
            Estamos aquí para ayudarte a preservar la tuya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-purple-900 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-center">
              Iniciar mi proyecto
            </Link>
            <a href="tel:+573043880186" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all duration-300 text-center">
              +57 304 388 0186
            </a>
          </div>
        </div>
      </section>

      {/* Back Navigation */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link 
            href="/"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            <ArrowRight className="w-5 h-5 rotate-180 relative z-10" />
            <span className="relative z-10">Volver al inicio</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
