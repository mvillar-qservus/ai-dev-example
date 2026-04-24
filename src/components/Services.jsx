import { Scissors, Stethoscope, Bath, Home, Clock, Phone } from 'lucide-react'

const services = [
  {
    icon: <Bath className="w-8 h-8" />,
    emoji: '🛁',
    title: 'Baño y Peluquería',
    description:
      'Servicio completo de higiene para tu mascota. Baño, secado, corte de pelo y uñas con productos premium.',
    price: 'Desde $18.000',
    color: 'from-blue-400 to-cyan-400',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-600',
  },
  {
    icon: <Stethoscope className="w-8 h-8" />,
    emoji: '🩺',
    title: 'Asesoría Veterinaria',
    description:
      'Consultas veterinarias en línea o presenciales para el cuidado y prevención de enfermedades de tu mascota.',
    price: 'Desde $25.000',
    color: 'from-green-400 to-emerald-400',
    bgColor: 'bg-green-50',
    textColor: 'text-green-600',
  },
  {
    icon: <Scissors className="w-8 h-8" />,
    emoji: '✂️',
    title: 'Estética Canina y Felina',
    description:
      'Cortes de pelo especializados según la raza. Dejamos a tu mascota ¡irresistible!',
    price: 'Desde $15.000',
    color: 'from-purple-400 to-pink-400',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-600',
  },
  {
    icon: <Home className="w-8 h-8" />,
    emoji: '🏠',
    title: 'Hotel para Mascotas',
    description:
      'Cuida a tu mascota mientras viajes. Instalaciones cómodas, seguras y con atención las 24 horas.',
    price: 'Desde $20.000/día',
    color: 'from-orange-400 to-amber-400',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-600',
  },
]

const stats = [
  { value: '+5.000', label: 'Clientes felices' },
  { value: '8 años', label: 'De experiencia' },
  { value: '4.9⭐', label: 'Calificación promedio' },
  { value: '100%', label: 'Satisfacción garantizada' },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-2">
            Nuestros Servicios
          </p>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Cuidamos a tu mascota como si fuera nuestra
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Ofrecemos una gama completa de servicios profesionales para que tu
            perro o gato siempre esté feliz, saludable y hermoso.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div
                className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
              >
                <span className="text-3xl">{service.emoji}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{service.description}</p>
              <div className="flex items-center justify-between">
                <span className={`font-bold text-sm ${service.textColor}`}>{service.price}</span>
                <button
                  className={`text-xs font-semibold ${service.textColor} hover:underline`}
                >
                  Reservar →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, i) => (
              <div key={i}>
                <p className="text-4xl font-extrabold mb-1">{stat.value}</p>
                <p className="text-orange-100 text-sm font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact banner */}
        <div className="mt-10 bg-white rounded-2xl shadow-md p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 rounded-full p-3">
              <Phone className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <p className="font-bold text-gray-900">¿Tienes dudas sobre nuestros servicios?</p>
              <p className="text-gray-500 text-sm">Llámanos o escríbenos por WhatsApp</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4 text-orange-500" />
              <span className="text-sm">Lun - Sáb: 9:00 - 20:00</span>
            </div>
            <a
              href="tel:+56912345678"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-2 rounded-full transition-colors"
            >
              +56 9 1234 5678
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
