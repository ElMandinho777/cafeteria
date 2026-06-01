/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Flame, Hand, Thermometer, ArrowRight } from 'lucide-react';

interface StoryViewProps {
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin' | 'story') => void;
}

export default function StoryView({ setActiveTab }: StoryViewProps) {
  // Stagger configurations for scroll-like dynamic content appearance
  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div id="story-view-container" className="pt-20 bg-[#fcf9f8] min-h-screen">
      {/* Breadcrumbs Navigation */}
      <nav id="breadcrumbs-nav" className="max-w-7xl mx-auto px-6 md:px-16 py-6 text-left">
        <ol className="flex items-center space-x-2 text-[#81756e] font-sans text-xs">
          <li>
            <button
              onClick={() => setActiveTab('home')}
              className="hover:text-[#26170c] transition-colors cursor-pointer focus:outline-none"
            >
              Inicio
            </button>
          </li>
          <li className="text-[#dec1af] font-bold">/</li>
          <li className="font-bold text-[#26170c]">Nuestra Historia</li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section id="story-hero" className="relative h-[650px] md:h-[819px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB65owu6H8Wfgxy15T9RpcANEdgMZmGuLDQ_uvQtlKOKQ1JmKKVobXrsK-ziAK26M3OlF_OrMecmSt-42zTBS4V92nQJo6gJ15f0phTGJPhEIykYL6bC---AZE0MIN4xfqcMZ2m9SuVVO8x7xXWJTt-AQL1Pc5oTi6TEmyOqnvJQEbCvvc_paBNTUz7iQv838WIHKDrkM7nHnJQW3JyTAiN7jrK6jZwZY1o527zVAKxOpalLXv-VmnLXTS79ZNZNdF1VLwwjs9JcbA"
            alt="Vapor sutil de café"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white max-w-2xl px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl md:text-5xl lg:text-6xl font-black mb-6 tracking-wide"
          >
            Nuestra Esencia
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-serif text-base md:text-xl lg:text-2xl italic font-light leading-relaxed text-[#fcf9f8]/95 max-w-lg mx-auto"
          >
            "En el silencio del amanecer, encontramos la verdad en cada grano. Un ritual que trasciende el tiempo."
          </motion.p>
        </div>
      </section>

      {/* Our Origins Section */}
      <section id="story-origins" className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUpVariants}
          className="order-2 md:order-1 relative group"
        >
          <div className="relative overflow-visible">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBORUR9AtPjO-U0rxOfnw5hAcVc6Bqn0TxPw8d7KQiN3WGV3TurCt2c6AgV7ThQq10XjzIP_FsYSsi257b9IB7_alN-wDqPxgiBPIwuHI70VaQDJySZ9nlrnG2IbKp0p9t_dLCYvelft27SGuuaf7AojKGTLJRR1LP18ucjGENrZzJFc_MNrH65PgQ6yiN0i4cGqW39t1iId5vLV6sGNUE8pU17xWw54oRQz2VmtDnmyEkzQZA75ke_mu0DpEmB4F8yMeslTc_JrA8"
              alt="Cafetal de Tierras Altas"
              referrerPolicy="no-referrer"
              className="rounded-lg shadow-xl w-full h-[400px] md:h-[550px] lg:h-[600px] object-cover transition-all duration-700"
            />
            {/* Ubicación Badge */}
            <div id="origins-location-badge" className="absolute -bottom-6 -right-2 md:right-4 bg-[#e1c299] p-5 md:p-8 rounded-lg shadow-lg text-left max-w-[200px] md:max-w-xs">
              <span className="font-sans text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#26170c] block mb-1">
                UBICACIÓN
              </span>
              <span className="font-serif text-lg md:text-2xl font-bold text-[#26170c]">
                Tierras Altas
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeInUpVariants}
          className="order-1 md:order-2 space-y-6 text-left"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#26170c] leading-tight">
            Orígenes con Alma
          </h2>
          <div className="w-16 h-0.5 bg-[#e1c299] my-4"></div>
          <p className="font-sans text-sm md:text-base text-[#4f453f] leading-relaxed">
            Nuestra búsqueda comienza a 1,800 metros sobre el nivel del mar. Colaboramos directamente con familias de caficultores que han guardado el secreto del suelo por generaciones. No compramos granos; adoptamos cosechas.
          </p>
          <p className="font-sans text-sm md:text-base text-[#4f453f] leading-relaxed">
            Cada lote es seleccionado por su perfil sensorial único, garantizando que la biodiversidad del entorno se traduzca en una nota de cata irrepetible en tu taza. Es un compromiso con la tierra y con quienes la cuidan.
          </p>
          <div className="pt-4">
            <button
              id="cta-discover-farms"
              onClick={() => setActiveTab('menu')}
              className="inline-flex items-center text-[#26170c] font-bold border-b-2 border-[#e1c299] pb-1 hover:border-[#26170c] hover:opacity-85 transition-all cursor-pointer group focus:outline-none text-sm md:text-base"
            >
              Descubre nuestras fincas
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Artisanal Philosophy Section */}
      <section id="story-philosophy" className="bg-[#f6f3f2] py-20 text-center">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUpVariants}
            className="mb-12 md:mb-16"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#26170c] mb-2">
              Filosofía Artesanal
            </h2>
            <p className="font-sans text-xs md:text-sm text-[#81756e] uppercase tracking-widest font-bold">
              EL MANIFIESTO DEL SILENCIO
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Card 1 */}
            <motion.div
              variants={fadeInUpVariants}
              id="philosophy-card-roasting"
              className="bg-white p-8 md:p-10 border border-[#d2c4bc]/20 hover:border-[#e1c299] hover:shadow-md transition-all duration-300 text-left rounded-md flex flex-col justify-between"
            >
              <div>
                <Flame className="text-[#26170c] w-10 h-10 mb-6 stroke-[1.25]" />
                <h3 className="font-serif text-xl md:text-2xl font-bold text-[#26170c] mb-4">
                  Tostado Lento
                </h3>
                <p className="font-sans text-sm text-[#4f453f] leading-relaxed">
                  Utilizamos métodos tradicionales de convección para permitir que los azúcares naturales del grano se caramelicen sin prisas.
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              variants={fadeInUpVariants}
              id="philosophy-card-harvesting"
              className="bg-white p-8 md:p-10 border border-[#d2c4bc]/20 hover:border-[#e1c299] hover:shadow-md transition-all duration-300 text-left rounded-md flex flex-col justify-between"
            >
              <div>
                <Hand className="text-[#26170c] w-10 h-10 mb-6 stroke-[1.25]" />
                <h3 className="font-serif text-xl md:text-2xl font-bold text-[#26170c] mb-4">
                  Cosecha Manual
                </h3>
                <p className="font-sans text-sm text-[#4f453f] leading-relaxed">
                  Solo los cerezos en su punto exacto de madurez son seleccionados. Un ojo experto es superior a cualquier máquina.
                </p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              variants={fadeInUpVariants}
              id="philosophy-card-thermal"
              className="bg-white p-8 md:p-10 border border-[#d2c4bc]/20 hover:border-[#e1c299] hover:shadow-md transition-all duration-300 text-left rounded-md flex flex-col justify-between"
            >
              <div>
                <Thermometer className="text-[#26170c] w-10 h-10 mb-6 stroke-[1.25]" />
                <h3 className="font-serif text-xl md:text-2xl font-bold text-[#26170c] mb-4">
                  Precisión Térmica
                </h3>
                <p className="font-sans text-sm text-[#4f453f] leading-relaxed">
                  Controlamos el agua grado a grado para extraer los aceites volátiles que definen el cuerpo de nuestra firma.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* The Human Touch Section */}
      <section id="story-humantouch" className="py-20 md:py-28 text-left">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUpVariants}
            className="lg:col-span-7"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlFZ7eqW_srjdialQZ0z8io-ysC-Fod1ZTqPY3fUpoZF-W0gdpmiLC6kmKZrP5bdK4ZXqlqiOCMQiMhsw8SIgiEG_Ozs5-LhnTK6RuBLGYGZOF2sZn-7fT4zoUvxtw_PT3i0TJ49Ifs7-MtqMdqQpFzVuhjja4XpesUheFuLndGNDlx0zTVTTyE_a9JHO3Tdy3K2DsLggjrc1faAhD6jch-4ck1TPMDwFejyVTsYpLiKoKILWFspHBxHdwOKQ2G-KoPVjUBE1H90o"
              alt="Barista arte vertido"
              referrerPolicy="no-referrer"
              className="w-full aspect-video lg:aspect-square object-cover rounded-lg shadow-2xl"
            />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUpVariants}
            className="lg:col-span-5 space-y-6"
          >
            <span className="font-sans text-xs md:text-sm font-bold text-[#e1c299] uppercase tracking-[0.2em] block">
              EL ARTE DE LA PREPARACIÓN
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#26170c] leading-tight">
              El Toque Humano
            </h2>
            <p className="font-serif text-lg md:text-xl text-[#4f453f] italic leading-relaxed border-l-2 border-[#e1c299] pl-4">
              "La tecnología nos da precisión, pero el barista aporta el alma."
            </p>
            <p className="font-sans text-sm md:text-base text-[#4f453f] leading-relaxed">
              Nuestros baristas son artesanos certificados que entienden que cada taza es un lienzo. Desde la textura de la leche hasta la presión del tampeo, cada movimiento es una coreografía ensayada para alcanzar la perfección en el paladar.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pureza en cada Elemento Section */}
      <section id="pureza-elementos" className="bg-[#fcf9f8] py-20 border-t border-[#d2c4bc]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-16 text-left animate-fade-in">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={fadeInUpVariants}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4"
          >
            <div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#26170c]">
                Pureza en cada Elemento
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="font-sans text-sm text-[#81756e]">
                No hay atajos para la calidad. Seleccionamos solo lo mejor del mercado orgánico.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {/* Element 1 */}
            <motion.div variants={fadeInUpVariants} className="group cursor-pointer">
              <div className="overflow-hidden mb-4 rounded-md">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7xfIVVMhxN2v91XKfSnx2l-S-vQg-7z9XjyhIyw-CPK8TQzkjBSC7wkubJOChFjQl42CCCSHLKUApbbefMtwDOI0JqYuOIxE508WS6ywYOea-Qg5K278_2jvI1XXOfjRU5vsfY0P-Lt3getPWzDr2Xt0i20gMfPsiJwy47_pLMiT1kN6_zOKTKvhaygDN5uUe1e3XggzLjJSACfAQz05U6VqwHIa50yY1uXL6UYL2nh_7BzR5CcBSBRUx6SjHzGwpJHz_Pl2ag5g"
                  alt="Leche de granja"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h4 className="font-sans text-xs md:text-sm font-bold text-[#26170c] tracking-wider text-center">
                LECHE DE GRANJA
              </h4>
            </motion.div>

            {/* Element 2 */}
            <motion.div variants={fadeInUpVariants} className="group cursor-pointer">
              <div className="overflow-hidden mb-4 rounded-md">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF1XoAx4ZEiQJRAGN7Csmxw_dWZgi3TIjHvN1s5lxQJCceBupSgwWlDiYTD5A245QQu00JnLzH_t6zT5c63UhBVmnZJS3toRAsaneu3l5VEKX7hcrJBcA_ynf_uEKLk5XfCATy4C0IaL5zc_30dN1zjx4uaXUTFizxyh8S5PUBwEXz4ccuiJgm711YwDU_WBetUEfo--S2LKZvG0c7R9Vn4vJa4xQzxZ0St6bGBJKyMH4e7IDqks80Sdsa15lbJhAPys1GoIa0LvQ"
                  alt="Siropes orgánicos"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h4 className="font-sans text-xs md:text-sm font-bold text-[#26170c] tracking-wider text-center">
                SIROPES ORGÁNICOS
              </h4>
            </motion.div>

            {/* Element 3 */}
            <motion.div variants={fadeInUpVariants} className="group cursor-pointer">
              <div className="overflow-hidden mb-4 rounded-md">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFCzhYtcIol0MewC-agjHTUAfLEpK9-zCxhNGDqmCDof0n390WUkvillRqc7Xyw75Yka_MKBe70T3RL2NKXxvHb-cxJX63LMHCKKrFJVUDVK7FxnnIHpsRAyv0e0Nh-40Rl2M2q6t1uxC-mEPdV4H7ckBTC2GfhUmRaGglq5-Csq5GjNNepaQuO06RZMJ_npL-BdPatZK8m75uEgCE1SEa-a7cKnEppyX9zOjIHOZcWxd1aJjVLFtLv1n6BqLBahKZnOXgu_jRaRg"
                  alt="Granos de origen"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h4 className="font-sans text-xs md:text-sm font-bold text-[#26170c] tracking-wider text-center">
                GRANOS DE ORIGEN
              </h4>
            </motion.div>

            {/* Element 4 */}
            <motion.div variants={fadeInUpVariants} className="group cursor-pointer">
              <div className="overflow-hidden mb-4 rounded-md">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmvqQ0mCU0CuZfZ4oX_Kp87w73IATba-lPlY821l0dEafEUnCaAjxG2fz_BKYYF0R1T7AHgajC9j0QqIMUgAFck6rrdG2-us52VpYYQscdCrHa_tpTdjr7QWRJXuhdl_wwyKTVBYuFG3BO7oel0kU2Z0lJduMuozpgj6_Zi0egVtvKxsq3XklhVA9yRw7uXyOSwBAfo8mhAZSIzzakQXmbiuyDr_KjQiKJSHg-y-37Q8x9erclwjV3T76JApuna7frBqLkYb-ITTM"
                  alt="Cacao artesanal"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h4 className="font-sans text-xs md:text-sm font-bold text-[#26170c] tracking-wider text-center">
                CACAO ARTESANAL
              </h4>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Culture & Atmosphere Section */}
      <section id="un-refugio-mente" className="bg-[#26170c] text-white py-20 text-left overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16 mb-12">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
          >
            Un Refugio para la Mente
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
            className="font-sans text-sm md:text-base text-[#fcf9f8]/80 max-w-xl"
          >
            Nuestros espacios están diseñados bajo los principios del minimalismo cálido, creando un santuario donde el tiempo se detiene.
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-7xl mx-auto px-6 md:px-16"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxvUp4qpDci4ZaruVKQ66zSabkatIldkF5mMxbAsUDA_BYhk46L8XBV6wCV72rdhfQghr9F4VcMVepGVXsdEmchhdalnY5yidr0iuufF2AHbbjvZG2lnS8U5M3jj7dhX_dcqcT3ONitubaEjwHNMl7f7NQR1zmMArMRuJybPSkqzLc3ryZZzv4et3fQw2bMuhKMpJZC7nJhwu3Lo6PBwlHrnOhU1wzCcpEjeUHrh89LZEjpQXefYsk7_2KSWKroawx3JUZhk841OU"
            alt="Interior del santuario café"
            referrerPolicy="no-referrer"
            className="w-full h-[400px] md:h-[550px] lg:h-[614px] object-cover rounded-lg shadow-xl"
          />
        </motion.div>
      </section>

      {/* Call to Action Section */}
      <section id="vive-ritual-cta" className="py-24 bg-[#e5e2e1] text-center">
        <div className="max-w-xl mx-auto px-6 space-y-6">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
            className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-[#26170c]"
          >
            Vive el Ritual
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
            className="font-sans text-sm md:text-base text-[#4f453f]"
          >
            Cada taza es una historia esperando a ser contada. ¿Cuál será la tuya?
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUpVariants}
            className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              id="cta-explore-menu-btn"
              onClick={() => setActiveTab('menu')}
              className="w-full sm:w-auto px-10 py-4 bg-[#26170c] text-white font-sans text-xs font-bold tracking-widest uppercase hover:bg-black transition-all cursor-pointer shadow-md"
            >
              EXPLORAR EL MENÚ
            </button>
            <button
              id="cta-visit-us-btn"
              onClick={() => {
                alert('¡Te esperamos en Calle de la Calma 12, Madrid y Passeig de Gràcia, Barcelona!');
              }}
              className="w-full sm:w-auto px-10 py-4 border border-[#26170c] text-[#26170c] font-sans text-xs font-bold tracking-widest uppercase hover:bg-[#26170c] hover:text-white transition-all cursor-pointer"
            >
              VISÍTANOS
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
