// Página principal - Tus Recuerdos
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-orange-800">Tus Recuerdos</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#servicios" className="text-gray-700 hover:text-orange-600 transition-colors">Servicios</a>
              <a href="#proceso" className="text-gray-700 hover:text-orange-600 transition-colors">Proceso</a>
              <a href="#galeria" className="text-gray-700 hover:text-orange-600 transition-colors">Galería</a>
              <a href="#contacto" className="text-gray-700 hover:text-orange-600 transition-colors">Contacto</a>
            </nav>
            <Link 
              href="/login" 
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-2 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-serif text-orange-800 font-bold mb-6">
            Restauramos tus <span className="text-orange-600">recuerdos</span> con arte
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Especialistas en restauración de cerámica, porcelana y objetos con valor sentimental. 
            Devolvemos la vida a tus piezas más preciadas con técnicas artesanales y materiales de la más alta calidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/login" 
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Ingresar al Portal
            </Link>
            <a 
              href="#contacto" 
              className="border-2 border-orange-500 text-orange-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-50 transition-all duration-200"
            >
              Solicitar Cotización
            </a>
          </div>
        </div>
      </section>

      {/* Servicios */}
      <section id="servicios" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-serif text-orange-800 font-bold text-center mb-12">Nuestros Servicios</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-orange-800 mb-3">Restauración Completa</h4>
              <p className="text-gray-600">Reparación integral de piezas rotas, faltantes o dañadas con técnicas tradicionales.</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-orange-800 mb-3">Pintura y Acabado</h4>
              <p className="text-gray-600">Repintado artístico con pigmentos de alta calidad y técnicas de envejecimiento.</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-orange-800 mb-3">Horneado Profesional</h4>
              <p className="text-gray-600">Cocción controlada en hornos de alta temperatura para garantizar durabilidad.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section id="proceso" className="py-20 px-4 bg-gradient-to-r from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-serif text-orange-800 font-bold text-center mb-12">Nuestro Proceso</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">1</div>
              <h4 className="font-semibold text-orange-800 mb-2">Evaluación</h4>
              <p className="text-gray-600 text-sm">Análisis detallado de la pieza y diagnóstico del daño.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">2</div>
              <h4 className="font-semibold text-orange-800 mb-2">Presupuesto</h4>
              <p className="text-gray-600 text-sm">Cotización detallada con tiempos y costos.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">3</div>
              <h4 className="font-semibold text-orange-800 mb-2">Restauración</h4>
              <p className="text-gray-600 text-sm">Trabajo artesanal con técnicas especializadas.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">4</div>
              <h4 className="font-semibold text-orange-800 mb-2">Entrega</h4>
              <p className="text-gray-600 text-sm">Pieza restaurada y lista para su devolución.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-serif text-orange-800 font-bold mb-6">¿Listo para restaurar tus recuerdos?</h3>
          <p className="text-xl text-gray-600 mb-8">
            Contáctanos hoy mismo para una evaluación gratuita de tu pieza.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+573043880186" 
              className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Llamar Ahora
            </a>
            <Link 
              href="/login" 
              className="border-2 border-orange-500 text-orange-600 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-orange-50 transition-all duration-200"
            >
              Ingresar al Sistema
            </Link>
          </div>
          <div className="mt-12 text-gray-600">
            <p className="mb-2">Pereira, Risaralda - Colombia</p>
            <p>Tel: +57 304 388 0186</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p>&copy; 2026 Tus Recuerdos. Todos los derechos reservados.</p>
          <p className="text-gray-400 mt-2">Restauración de cerámica con amor y arte</p>
        </div>
      </footer>
    </div>
  )
}