/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Globe, Mail, Instagram, ArrowRight } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin' | 'story') => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-[#e5e2e1] text-[#1c1b1b]">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="col-span-1">
            <h2 className="font-serif text-3xl text-[#26170c] mb-4">The Quiet Ritual</h2>
            <p className="font-sans text-sm text-[#4f453f] leading-relaxed">
              Elevando los momentos cotidianos a través del arte del café de especialidad y rituales de calma con intención.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-sans text-[#26170c] text-xs font-bold uppercase tracking-widest mb-4">Navegación</h4>
            <ul className="space-y-3">
              <li>
                <button
                  id="footer-nav-menu"
                  onClick={() => setActiveTab('menu')}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c] text-left cursor-pointer focus:outline-none"
                >
                  Menú
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-story"
                  onClick={() => setActiveTab('story')}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c] text-left cursor-pointer focus:outline-none"
                >
                  Nuestra Historia
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Próximamente: Sucursales e historias locales.')}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c] text-left cursor-pointer focus:outline-none"
                >
                  Sucursales (Locations)
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Próximamente: Bitácora del café (Journal).')}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c] text-left cursor-pointer focus:outline-none"
                >
                  Bitácora (Journal)
                </button>
              </li>
              <li>
                <button
                  onClick={() => alert('Consultar ventas mayoristas con hello@thequietritual.com')}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c] text-left cursor-pointer focus:outline-none"
                >
                  Ventas al Mayor (Wholesale)
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-sans text-[#26170c] text-xs font-bold uppercase tracking-widest mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#privacy"
                  onClick={(e) => { e.preventDefault(); alert("Política de privacidad: Sus datos están seguros."); }}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c]"
                >
                  Privacidad
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => { e.preventDefault(); alert("Términos de servicio de The Quiet Ritual."); }}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c]"
                >
                  Términos
                </a>
              </li>
              <li>
                <a
                  href="#shipping"
                  onClick={(e) => { e.preventDefault(); alert("Política de envíos: Entrega sustentable en bici."); }}
                  className="font-sans text-sm text-[#4f453f] hover:underline underline-offset-4 decoration-[#26170c]"
                >
                  Envíos (Shipping)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact / Newsletter */}
          <div>
            <h4 className="font-sans text-[#26170c] text-xs font-bold uppercase tracking-widest mb-4">Únete / Contacto</h4>
            <div className="space-y-4">
              <p className="font-sans text-sm text-[#4f453f]">
                hello@thequietritual.com <br />
                Calle de la Calma 12, Madrid
              </p>
              
              <form onSubmit={handleSubmit} className="flex border-b border-[#81756e] py-1">
                <input
                  type="email"
                  placeholder={subscribed ? "¡Suscrito con éxito!" : "Dirección de correo"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribed}
                  className="bg-transparent border-none focus:ring-0 focus:outline-none w-full text-sm font-sans text-[#1c1b1b] placeholder-[#4f453f]/70"
                  required
                />
                <button
                  type="submit"
                  disabled={subscribed}
                  className="text-[#26170c] hover:opacity-80 transition-opacity cursor-pointer disabled:opacity-50 focus:outline-none"
                  aria-label="Suscribirse"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
              
              {subscribed && (
                <p className="text-xs text-[#5e604d] font-semibold animate-fade-in">
                  ¡Gracias por sumarte a la comunidad! Pronto recibirás novedades.
                </p>
              )}

              <div className="flex gap-4 pt-2">
                <a
                  href="#web"
                  onClick={(e) => e.preventDefault()}
                  className="text-[#26170c] hover:opacity-75 transition-opacity"
                  title="Sitio Web"
                >
                  <Globe className="w-5 h-5 stroke-[1.5]" />
                </a>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  className="text-[#26170c] hover:opacity-75 transition-opacity"
                  title="Instagram"
                >
                  <Instagram className="w-5 h-5 stroke-[1.5]" />
                </a>
                <a
                  href="mailto:hello@thequietritual.com"
                  className="text-[#26170c] hover:opacity-75 transition-opacity"
                  title="Correo"
                >
                  <Mail className="w-5 h-5 stroke-[1.5]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-[#81756e]/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-[#4f453f]">
            © {new Date().getFullYear()} The Quiet Ritual. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-8">
            <button
              onClick={() => alert("Idioma cambiado a Español.")}
              className="font-sans text-xs text-[#4f453f] hover:text-[#26170c] font-semibold focus:outline-none"
            >
              Español
            </button>
            <button
              onClick={() => alert("Language changed to English.")}
              className="font-sans text-xs text-[#4f453f]/70 hover:text-[#26170c] focus:outline-none"
            >
              English
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
