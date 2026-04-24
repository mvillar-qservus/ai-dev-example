import { useState } from 'react'
import { ShoppingCart, Star, Heart } from 'lucide-react'

const categories = ['Todos', 'Perros', 'Gatos', 'Accesorios', 'Alimentos']

const products = [
  {
    id: 1,
    name: 'Royal Canin Adult Perro',
    category: 'Alimentos',
    pet: 'Perros',
    price: 32990,
    oldPrice: 39990,
    rating: 4.8,
    reviews: 124,
    emoji: '🦴',
    badge: 'Más vendido',
    badgeColor: 'bg-orange-500',
    description: 'Alimento balanceado para perros adultos de raza mediana.',
  },
  {
    id: 2,
    name: 'Collar Ajustable Premium',
    category: 'Accesorios',
    pet: 'Perros',
    price: 9990,
    oldPrice: null,
    rating: 4.6,
    reviews: 87,
    emoji: '🎀',
    badge: 'Nuevo',
    badgeColor: 'bg-green-500',
    description: 'Collar resistente con cierre de seguridad para perros.',
  },
  {
    id: 3,
    name: 'Arena Sanitaria para Gatos',
    category: 'Alimentos',
    pet: 'Gatos',
    price: 14990,
    oldPrice: 18990,
    rating: 4.9,
    reviews: 210,
    emoji: '🐱',
    badge: '20% OFF',
    badgeColor: 'bg-red-500',
    description: 'Arena sanitaria aglutinante con control de olores 6 kg.',
  },
  {
    id: 4,
    name: 'Cama Redonda Felpa',
    category: 'Accesorios',
    pet: 'Gatos',
    price: 19990,
    oldPrice: 24990,
    rating: 4.7,
    reviews: 65,
    emoji: '🛏️',
    badge: 'Oferta',
    badgeColor: 'bg-purple-500',
    description: 'Cama suave y cómoda para gatos y perros pequeños.',
  },
  {
    id: 5,
    name: 'Juguete Kong para Perros',
    category: 'Accesorios',
    pet: 'Perros',
    price: 12990,
    oldPrice: null,
    rating: 4.5,
    reviews: 98,
    emoji: '🎾',
    badge: null,
    badgeColor: '',
    description: 'Juguete interactivo de caucho resistente para perros activos.',
  },
  {
    id: 6,
    name: 'Whiskas Gato Adulto',
    category: 'Alimentos',
    pet: 'Gatos',
    price: 8990,
    oldPrice: 10990,
    rating: 4.4,
    reviews: 176,
    emoji: '🐟',
    badge: 'Popular',
    badgeColor: 'bg-blue-500',
    description: 'Alimento completo para gatos adultos sabor a salmón.',
  },
]

function ProductCard({ product }) {
  const [liked, setLiked] = useState(false)

  const formattedPrice = product.price.toLocaleString('es-CL')
  const formattedOldPrice = product.oldPrice?.toLocaleString('es-CL')

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1">
      {/* Image area */}
      <div className="relative bg-gradient-to-br from-orange-50 to-amber-50 h-44 flex items-center justify-center">
        <span className="text-7xl select-none group-hover:scale-110 transition-transform duration-300">
          {product.emoji}
        </span>

        {product.badge && (
          <span
            className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-bold px-2 py-1 rounded-full`}
          >
            {product.badge}
          </span>
        )}

        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-sm hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-4 h-4 ${liked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
          />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-orange-500 font-semibold uppercase tracking-wide mb-1">
          {product.pet}
        </p>
        <h3 className="font-bold text-gray-800 text-base mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(product.rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
        </div>

        {/* Price & Button */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-extrabold text-gray-900">${formattedPrice}</span>
            {formattedOldPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">
                ${formattedOldPrice}
              </span>
            )}
          </div>
          <button className="flex items-center gap-1.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-3 py-2 rounded-xl transition-colors">
            <ShoppingCart className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('Todos')

  const filtered =
    activeCategory === 'Todos'
      ? products
      : products.filter(
          (p) => p.category === activeCategory || p.pet === activeCategory
        )

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-2">
            Nuestros Productos
          </p>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Lo mejor para tu mascota
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Selección cuidadosa de productos premium para el bienestar y la
            felicidad de tus perros y gatos.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-full font-bold text-lg transition-all duration-200"
          >
            Ver todos los productos →
          </a>
        </div>
      </div>
    </section>
  )
}
