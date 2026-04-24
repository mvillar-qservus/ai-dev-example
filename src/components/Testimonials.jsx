import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'María González',
    pet: 'Dueña de Max 🐶',
    avatar: '👩‍🦰',
    rating: 5,
    text: 'PatitasShop ha sido un descubrimiento increíble. Encontré todo lo que necesitaba para mi Golden Retriever y el servicio de grooming dejó a Max impecable. ¡Totalmente recomendado!',
    location: 'Santiago',
    product: 'Grooming + Alimento Royal Canin',
  },
  {
    name: 'Carlos Pérez',
    pet: 'Papá de Luna y Milo 🐱',
    avatar: '👨‍🦱',
    rating: 5,
    text: 'Tengo dos gatos y compro acá hace 2 años. La calidad de los productos es excepcional y el envío siempre llega rapidísimo. El equipo de atención al cliente es muy amable.',
    location: 'Providencia',
    product: 'Arena sanitaria + Whiskas',
  },
  {
    name: 'Ana Martínez',
    pet: 'Mamá de Coco 🐩',
    avatar: '👩‍🦳',
    rating: 5,
    text: 'Llevé a Coco al hotel de mascotas mientras estaba de viaje y quedé encantada. Lo cuidaron como si fuera de ellos. Regresé y mi perrita estaba feliz y bien cuidada.',
    location: 'Las Condes',
    product: 'Hotel para mascotas',
  },
  {
    name: 'Diego Ramírez',
    pet: 'Dueño de Thor 🦮',
    avatar: '👨‍🦲',
    rating: 4,
    text: 'Excelente variedad de productos para perros grandes. Los precios son muy competitivos y los productos de calidad. El collar premium que compré para Thor es resistente y cómodo.',
    location: 'Ñuñoa',
    product: 'Collar Premium + Juguete Kong',
  },
]

function TestimonialCard({ testimonial, featured = false }) {
  return (
    <div
      className={`bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 relative ${
        featured ? 'border-2 border-orange-500' : ''
      }`}
    >
      {featured && (
        <div className="absolute -top-3 left-6 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
          ⭐ Reseña destacada
        </div>
      )}

      <Quote className="w-8 h-8 text-orange-200 mb-3" />

      {/* Stars */}
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < testimonial.rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>

      <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">
        "{testimonial.text}"
      </p>

      <div className="border-t border-gray-100 pt-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{testimonial.avatar}</span>
          <div>
            <p className="font-bold text-gray-900 text-sm">{testimonial.name}</p>
            <p className="text-orange-500 text-xs font-medium">{testimonial.pet}</p>
            <p className="text-gray-400 text-xs">{testimonial.location}</p>
          </div>
        </div>
        <div className="mt-3 bg-orange-50 rounded-xl px-3 py-1.5">
          <p className="text-xs text-gray-500">
            Compró: <span className="font-semibold text-orange-600">{testimonial.product}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-2">
            Testimonios
          </p>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Miles de dueños de mascotas ya confían en PatitasShop para el
            cuidado y bienestar de sus compañeros peludos.
          </p>
        </div>

        {/* Trust bar */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-12 bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-6">
          <div className="text-center">
            <p className="text-4xl font-extrabold text-orange-500">4.9</p>
            <div className="flex gap-1 justify-center my-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-gray-500 text-sm">Calificación promedio</p>
          </div>
          <div className="h-12 w-px bg-gray-200 hidden md:block" />
          <div className="text-center">
            <p className="text-4xl font-extrabold text-orange-500">+5.000</p>
            <p className="text-gray-500 text-sm mt-1">Reseñas verificadas</p>
          </div>
          <div className="h-12 w-px bg-gray-200 hidden md:block" />
          <div className="text-center">
            <p className="text-4xl font-extrabold text-orange-500">98%</p>
            <p className="text-gray-500 text-sm mt-1">Clientes satisfechos</p>
          </div>
          <div className="h-12 w-px bg-gray-200 hidden md:block" />
          <div className="text-center">
            <p className="text-4xl font-extrabold text-orange-500">+8 años</p>
            <p className="text-gray-500 text-sm mt-1">En el mercado</p>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}
