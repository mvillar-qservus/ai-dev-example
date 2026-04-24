import { PawPrint, MapPin, Phone, Mail, Share2, MessageCircle, AtSign, Video } from 'lucide-react'

const footerLinks = {
  Tienda: ['Todos los productos', 'Perros', 'Gatos', 'Accesorios', 'Ofertas'],
  Servicios: ['Baño y Peluquería', 'Estética', 'Hotel para Mascotas', 'Asesoría Veterinaria'],
  Ayuda: ['Preguntas frecuentes', 'Política de devolución', 'Seguimiento de pedido', 'Términos y condiciones'],
}

const socials = [
  { icon: <Share2 className="w-4 h-4" />, href: '#', label: 'Instagram' },
  { icon: <MessageCircle className="w-4 h-4" />, href: '#', label: 'Facebook' },
  { icon: <AtSign className="w-4 h-4" />, href: '#', label: 'Twitter' },
  { icon: <Video className="w-4 h-4" />, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-orange-500 rounded-full p-2">
                <PawPrint className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white">
                Patitas<span className="text-orange-500">Shop</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Somos la tienda de mascotas más querida de Chile. Llevamos más de 8
              años ofreciendo productos y servicios de calidad para perros y gatos.
            </p>

            {/* Contact info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>Av. Providencia 1234, Santiago</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>+56 9 1234 5678</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span>hola@patitasshop.cl</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 bg-gray-800 hover:bg-orange-500 rounded-full flex items-center justify-center transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-bold mb-4">{section}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-orange-400 text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payments */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Métodos de pago:</span>
              {['💳 Webpay', '🏦 Transferencia', '💰 MercadoPago', '🤑 Efectivo'].map((m) => (
                <span key={m} className="bg-gray-800 px-2 py-1 rounded text-xs text-gray-400">
                  {m}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>🔒 Sitio seguro con SSL</span>
              <span>|</span>
              <span>🐾 Orgullosamente chileno</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-gray-500">
          <p>© 2024 PatitasShop. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-orange-400 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Cookies</a>
            <a href="#" className="hover:text-orange-400 transition-colors">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
