/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowRight, Star } from 'lucide-react';
import { Product } from '../types';
import { FEATURED_PRODUCTS, REVIEWS } from '../data';

interface HomeViewProps {
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin') => void;
  onSelectProduct: (product: Product) => void;
  products?: Product[];
}

export default function HomeView({ setActiveTab, onSelectProduct, products }: HomeViewProps) {
  const [reviewIndex, setReviewIndex] = useState(0);

  // Synchronise featured products with existing products state to reflect edits/deactivations
  const dynamicFeaturedProducts = (products ? products.filter(p => ['prod-1', 'prod-2', 'prod-3'].includes(p.id)) : FEATURED_PRODUCTS)
    .filter(p => p.active !== false);

  const nextReview = () => {
    setReviewIndex((prevIndex) => (prevIndex + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setReviewIndex((prevIndex) => (prevIndex - 1 + REVIEWS.length) % REVIEWS.length);
  };

  // Select a product to customize
  const handleFeatureClick = (prod: Product) => {
    onSelectProduct(prod);
    setActiveTab('customizer');
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[680px] md:h-[750px] min-h-[500px] flex items-start pt-16 sm:pt-24 md:pt-28 lg:pt-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Artisanal Coffee Ritual"
            className="w-full h-full object-cover object-center scale-102 transition-transform duration-[6000ms] ease-out hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuALPpp9kNGyGxCR4IbQOYAX3QUXbmuwvbaSqZtJdxZA7yZ_18GRKnJA5jBdTVZWArErmoAR_ITzoNUyJvO5wsMEy6PLfuibqfcCFWKYAPkkwlJDD9QlQzDyBG6SBcxSGTmdOZp8AR9ylEVgle2KjDKizXsdcgGIu_1DCAdCrOO3M8r7UnPRBrt4G0-oYauXNWuITT22Kml63iydhBPivuhUb0RLxfyxQrbFoLLmaoczIv_b0fq2XZChQoSMPj0ZuQtNxU8rA23euvQ"
          />
          <div className="absolute inset-0 bg-[#26170c]/10"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#fcf9f8]/100"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-left"
          >
            <span className="font-sans text-[10px] md:text-xs font-bold text-[#26170c] uppercase tracking-widest mb-4 block">
              Bienvenido a la Calma
            </span>
            <h1 className="font-serif text-4xl md:text-7xl text-[#26170c] mb-6 leading-[1.1] tracking-tight">
              El Ritual de la Calma
            </h1>
            <p className="font-sans text-base md:text-lg text-[#4f453f] mb-8 max-w-lg leading-relaxed">
              Descubra el arte de la paciencia en cada gota. Nuestra selección de granos de origen único se tuesta cuidadosamente para elevar sus mañanas a una experiencia sensorial sublime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setActiveTab('menu')}
                className="bg-[#26170c] text-[#fcf9f8] px-8 py-4 text-xs font-bold uppercase tracking-wider hover:bg-[#3e2b0e] transition-colors cursor-pointer text-center"
              >
                Ordenar ahora
              </button>
              <button
                onClick={() => setActiveTab('menu')}
                className="border border-[#26170c] text-[#26170c] px-8 py-4 text-xs font-bold uppercase tracking-wider hover:bg-[#26170c] hover:text-[#fcf9f8] transition-all cursor-pointer text-center"
              >
                Ver menú
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="py-24 bg-[#fcf9f8]">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 mb-8 md:mb-0">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="overflow-hidden shadow-xl"
            >
              <img
                alt="Coffee Craftsmanship"
                className="w-full aspect-[4/5] object-cover filter grayscale hover:grayscale-0 transition-all duration-700 hover:scale-102"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4c9EDBz4d6Q3cnTrYKnY2XycREOaGuJtlbAZFFsKSjyVq11p4MiQ3tdxkDhBzUnMHqBChEpkAOLXiJMSvGinTnKGD1_Mf6qbidoi07IeVZ8RT0qXO20_qj5tFrg07j_6KW2zmZ231G_rA_Iul9VxnRi-H5tiqaFIcqMF4xGZVLQ4zlI-oz6tiJJU5i1Lq0T8vEN6kwsy8GJTRyvS-4qNb5YaCahpbDMF-0jglfr5V5QQfLvM0MM1SRsdvXbfujTNm5LnSnXcH5HY"
              />
            </motion.div>
          </div>
          <div className="md:col-span-6 md:col-start-7 text-left space-y-6">
            <h2 className="font-serif text-3xl md:text-5xl text-[#26170c] mb-4">Nuestra Historia</h2>
            <p className="font-sans text-sm md:text-base text-[#4f453f] leading-relaxed">
              The Quiet Ritual nació de la creencia de que el café no es solo una bebida, sino un momento de introspección necesaria en un mundo acelerado.
            </p>
            <p className="font-sans text-sm md:text-base text-[#4f453f] leading-relaxed">
              Nuestra filosofía artesanal se basa en la transparencia radical y el respeto por el origen. Colaboramos directamente con agricultores de pequeñas parcelas para asegurar que cada grano cuente una historia de tierra, clima y dedicación absoluta.
            </p>
            <button
              onClick={() => setActiveTab('menu')}
              className="text-[#26170c] font-bold inline-flex items-center gap-2 border-b-2 border-[#d2c4bc] hover:border-[#26170c] transition-colors pb-1 cursor-pointer focus:outline-none uppercase text-xs tracking-wider"
            >
              Descubrir más <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="py-24 bg-[#f6f3f2]">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-5xl text-[#26170c]">Productos Destacados</h2>
            <div className="w-12 h-[1px] bg-[#26170c] mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dynamicFeaturedProducts.map((prod, index) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                onClick={() => handleFeatureClick(prod)}
                className="group cursor-pointer flex flex-col items-center text-center focus:outline-none"
              >
                <div className="overflow-hidden bg-[#fcf9f8] mb-6 relative aspect-square w-full shadow-sm hover:shadow-md transition-shadow">
                  <img
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={prod.image}
                  />
                  <div className="absolute inset-0 bg-[#26170c]/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-[#fcf9f8]/95 px-6 py-3 font-sans font-bold text-[10px] tracking-widest text-[#26170c] uppercase shadow">
                      {prod.customizable !== false ? "Personalizar" : "Ver Producto"}
                    </span>
                  </div>
                </div>
                <h3 className="font-serif text-xl md:text-2xl text-[#26170c] mb-1 group-hover:underline underline-offset-4 decoration-[#26170c]/30">
                  {prod.name}
                </h3>
                <p className="font-sans text-xs tracking-widest text-[#4f453f] uppercase">
                  ${prod.price.toFixed(2)} USD
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Voces de Nuestra Comunidad */}
      <section className="py-24 bg-[#fcf9f8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12">
            <div className="max-w-lg text-left">
              <h2 className="font-serif text-3xl md:text-5xl text-[#26170c] mb-4">
                Voces de Nuestra Comunidad
              </h2>
              <p className="font-sans text-sm md:text-base text-[#4f453f]">
                La experiencia The Quiet Ritual a través de quienes nos visitan a diario de forma presencial.
              </p>
            </div>
            
            {/* Desktop Carousel Indicators */}
            <div className="hidden md:flex gap-3">
              <button
                onClick={prevReview}
                className="w-12 h-12 border border-[#d2c4bc] flex items-center justify-center hover:bg-[#26170c] hover:text-[#fcf9f8] transition-all cursor-pointer focus:outline-none"
                aria-label="Opinión anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextReview}
                className="w-12 h-12 border border-[#d2c4bc] flex items-center justify-center hover:bg-[#26170c] hover:text-[#fcf9f8] transition-all cursor-pointer focus:outline-none"
                aria-label="Siguiente opinión"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Review Grid on Large screens, interactive carousel transition on smaller screens */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev, index) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`p-8 border border-[#d2c4bc]/40 bg-[#fcf9f8] text-left flex flex-col justify-between h-full hover:border-[#d2c4bc] transition-all ${
                  reviewIndex === index ? 'ring-1 ring-[#26170c]/20 bg-[#f6f3f2]' : 'hidden md:flex'
                }`}
              >
                <div>
                  <div className="flex mb-4 text-[#26170c] gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current stroke-none" />
                    ))}
                  </div>
                  <p className="font-sans text-sm italic text-[#1c1b1b] mb-8 leading-relaxed">
                    {rev.text}
                  </p>
                </div>
                <div>
                  <p className="font-sans text-xs font-bold text-[#26170c] uppercase tracking-wider">
                    {rev.author}
                  </p>
                  <p className="font-sans text-[10px] uppercase text-[#4f453f] tracking-widest mt-0.5">
                    {rev.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile Buttons */}
          <div className="flex gap-4 mt-8 justify-center md:hidden">
            <button
              onClick={prevReview}
              className="w-10 h-10 border border-[#d2c4bc] flex items-center justify-center hover:bg-[#26170c] active:bg-[#26170c] hover:text-[#fcf9f8] transition-all cursor-pointer focus:outline-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextReview}
              className="w-10 h-10 border border-[#d2c4bc] flex items-center justify-center hover:bg-[#26170c] active:bg-[#26170c] hover:text-[#fcf9f8] transition-all cursor-pointer focus:outline-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
