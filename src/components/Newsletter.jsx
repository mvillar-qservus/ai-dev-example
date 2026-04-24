import { useState } from 'react'
import { Mail, CheckCircle } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 lg:p-12 text-center border border-white/20">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Mail className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-4xl font-extrabold text-white mb-4">
            ¡No te pierdas nuestras ofertas!
          </h2>
          <p className="text-orange-100 text-lg mb-3">
            Suscríbete y recibe un{' '}
            <span className="font-bold text-white underline">15% de descuento</span>{' '}
            en tu primera compra.
          </p>
          <p className="text-orange-200 text-sm mb-8">
            Además, te enviaremos tips de cuidado, noticias de nuevos productos y
            promociones exclusivas para suscriptores. 🐾
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-5 py-3 rounded-full bg-white/20 border border-white/30 text-white placeholder-orange-200 focus:outline-none focus:ring-2 focus:ring-white focus:bg-white/30 transition-all"
              />
              <button
                type="submit"
                className="bg-white text-orange-500 font-bold px-8 py-3 rounded-full hover:bg-orange-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200 whitespace-nowrap"
              >
                ¡Quiero mi descuento!
              </button>
            </form>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <CheckCircle className="w-14 h-14 text-white" />
              <p className="text-white text-xl font-bold">¡Gracias por suscribirte!</p>
              <p className="text-orange-100">
                Te enviamos tu cupón de{' '}
                <span className="font-bold text-white">15% OFF</span> a{' '}
                <span className="font-semibold">{email}</span>
              </p>
            </div>
          )}

          <p className="text-orange-200 text-xs mt-5">
            Sin spam. Puedes darte de baja en cualquier momento. 🔒 Tu privacidad es importante para nosotros.
          </p>
        </div>

        {/* Extra perks row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {[
            { emoji: '🎁', title: '15% en tu primera compra', desc: 'Cupón automático al suscribirte' },
            { emoji: '📦', title: 'Envío gratis desde $30.000', desc: 'A todo Chile con seguimiento' },
            { emoji: '🔄', title: 'Devoluciones sin costo', desc: 'Si no estás satisfecho, te devolvemos el dinero' },
          ].map((perk, i) => (
            <div key={i} className="bg-white/10 rounded-2xl p-4 text-center border border-white/20">
              <span className="text-3xl mb-2 block">{perk.emoji}</span>
              <p className="text-white font-bold text-sm">{perk.title}</p>
              <p className="text-orange-200 text-xs mt-1">{perk.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
