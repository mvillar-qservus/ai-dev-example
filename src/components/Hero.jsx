import { ArrowRight, Star, Shield, Truck } from 'lucide-react'

export default function Hero() {
  const badges = [
    { icon: <Star className="w-4 h-4 text-yellow-500" />, text: '+5000 clientes felices' },
    { icon: <Shield className="w-4 h-4 text-green-500" />, text: 'Productos certificados' },
    { icon: <Truck className="w-4 h-4 text-blue-500" />, text: 'Envío gratis desde $30.000' },
  ]

  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span>🐾</span>
              <span>La tienda #1 para tus mascotas</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Todo el amor que{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
                tu mascota
              </span>{' '}
              merece
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Encuentra alimento premium, accesorios, juguetes y mucho más para
              hacer feliz a tu perro o gato. ¡Calidad garantizada!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a
                href="#products"
                className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Ver Productos
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#services"
                className="flex items-center justify-center gap-2 border-2 border-orange-500 text-orange-500 hover:bg-orange-50 px-8 py-4 rounded-full text-lg font-bold transition-all duration-200"
              >
                Nuestros Servicios
              </a>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              {badges.map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-gray-700 text-sm font-medium"
                >
                  {badge.icon}
                  {badge.text}
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative flex justify-center">
            {/* Main circle background */}
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-amber-400 rounded-full opacity-20 animate-pulse" />
              <div className="absolute inset-4 bg-gradient-to-br from-orange-300 to-amber-300 rounded-full opacity-30" />

              {/* Big emoji */}
              <div className="absolute inset-0 flex items-center justify-center text-[160px] select-none">
                🐕
              </div>

              {/* Floating cards */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2 animate-bounce">
                <span className="text-2xl">🐱</span>
                <div>
                  <p className="text-xs font-bold text-gray-800">Gatos</p>
                  <p className="text-xs text-gray-500">+200 productos</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-3 flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <div>
                  <p className="text-xs font-bold text-gray-800">4.9 / 5.0</p>
                  <p className="text-xs text-gray-500">Calificación</p>
                </div>
              </div>

              <div className="absolute top-1/2 -left-8 bg-orange-500 text-white rounded-2xl shadow-lg p-3 text-center">
                <p className="text-lg font-extrabold">35%</p>
                <p className="text-xs">OFF hoy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
