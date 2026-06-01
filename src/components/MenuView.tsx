/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Coffee, 
  Sparkles, 
  Leaf, 
  Cookie, 
  Cake, 
  Calendar, 
  Search, 
  SlidersHorizontal,
  ChevronRight,
  Plus,
  Check,
  Flame,
  IceCream,
  Info,
  Sun,
  Snowflake,
  ShoppingBag,
  HelpCircle
} from 'lucide-react';
import { Product, CartItem } from '../types';
import { ALL_PRODUCTS } from '../data';

interface MenuViewProps {
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin') => void;
  onSelectProduct: (product: Product) => void;
  cartCount: number;
  onAddCartItem?: (item: CartItem) => void;
  products?: Product[];
  categories?: string[];
}

const CATEGORIES = [
  { id: 'Cafés Calientes', label: 'Cafés Calientes', icon: Coffee, desc: 'Espressos y lattes preparados al momento' },
  { id: 'Cafés Fríos', label: 'Cafés Fríos', icon: Snowflake, desc: 'Cold brew infusionado pacientemente e iced coffees frapu-smooth' },
  { id: 'Frappés', label: 'Frappés', icon: IceCream, desc: 'Bebidas granizadas premium coronadas con crema batida' },
  { id: 'Tés e Infusiones', label: 'Tés e Infusiones', icon: Leaf, desc: 'Matcha ceremonial y blends botánicos reconfortantes' },
  { id: 'Panadería', label: 'Panadería', icon: Cookie, desc: 'Hojaldres rústicos y muffins horneados cada mañana' },
  { id: 'Postres', label: 'Postres', icon: Cake, desc: 'Delicias dulces perfectas para maridar con tu café' },
  { id: 'Bebidas de Temporada', label: 'Bebidas de Temporada', icon: Calendar, desc: 'Creaciones exclusivas de temporada para celebrar' }
] as const;

export default function MenuView({ setActiveTab, onSelectProduct, cartCount, onAddCartItem, products, categories }: MenuViewProps) {
  const dynamicCategories = useMemo(() => {
    if (!categories || categories.length === 0) {
      return CATEGORIES;
    }
    return categories.map(catId => {
      const predefined = CATEGORIES.find(c => c.id === catId);
      if (predefined) {
        return predefined;
      }
      return {
        id: catId,
        label: catId,
        icon: Coffee,
        desc: `Nuestras especialidades artesanales de ${catId}`
      };
    });
  }, [categories]);

  const [activeCategory, setActiveCategory] = useState<string>('Cafés Calientes');

  useEffect(() => {
    if (dynamicCategories.length > 0) {
      const currentExists = dynamicCategories.some(c => c.id === activeCategory);
      if (!currentExists) {
        setActiveCategory(dynamicCategories[0].id);
      }
    }
  }, [dynamicCategories, activeCategory]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPreferences, setShowPreferences] = useState(false);
  
  // Interactive preference states
  const [tempFilter, setTempFilter] = useState<'All' | 'Hot' | 'Cold'>('All');
  const [sweetValue, setSweetValue] = useState<number>(50); // 0 (Bitter) to 100 (Sweet)
  
  // Instant add toast states
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [addedProductName, setAddedProductName] = useState<string>('');

  // Filter products based on search, category selection, and customized taste preferences
  const filteredProducts = useMemo(() => {
    const listToFilter = (products || ALL_PRODUCTS).filter(p => p.active !== false);
    return listToFilter.filter((prod) => {
      // 1. Check Category
      if (prod.category !== activeCategory) return false;

      // 2. Check Search Query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = prod.name.toLowerCase().includes(query);
        const matchesDesc = prod.description.toLowerCase().includes(query);
        const matchesSub = prod.subcategory?.toLowerCase().includes(query) || false;
        if (!matchesName && !matchesDesc && !matchesSub) return false;
      }

      // 3. Optional Temp filter (Hot vs Cold)
      if (tempFilter === 'Hot') {
        const isColdItem = prod.category === 'Cafés Fríos' || prod.category === 'Frappés' || prod.name.toLowerCase().includes('cold') || prod.name.toLowerCase().includes('iced') || prod.name.toLowerCase().includes('nitro');
        if (isColdItem) return false;
      } else if (tempFilter === 'Cold') {
        const isHotItem = prod.category === 'Cafés Calientes' && !prod.name.toLowerCase().includes('iced') && !prod.name.toLowerCase().includes('cold');
        if (isHotItem) return false;
      }

      // 4. Taste Filter Adjustments (Sweet/Bitter)
      if (sweetValue > 70) {
        // High sweetness selected: filter out ultra-bitter espresso shots/macchiatos (unless customizable where they can add sugar)
        if ((prod.name.includes('Espresso') || prod.name.includes('Puro') || prod.subcategory === 'Espresso') && prod.name !== 'Caramel Latte' && !prod.name.includes('Mocha')) {
          return false;
        }
      } else if (sweetValue < 30) {
        // Low sweetness / Bitter selected: filter out highly sweet syrups like Caramel Frappe / Cocoa Frappe (if not customizable, or as strict preference filtering)
        if (prod.name.includes('Frappé') || prod.name.includes('Caramel') || prod.name.includes('Mocha') || prod.name.includes('Pumpkin')) {
          return false;
        }
      }

      return true;
    });
  }, [activeCategory, searchQuery, tempFilter, sweetValue]);

  const handleProductSelect = (prod: Product) => {
    onSelectProduct(prod);
    if (prod.customizable !== false) {
      setActiveTab('customizer');
    } else {
      // Directly choose item configurations and transition cleanly
      setActiveTab('customizer');
    }
  };

  const handleInstantAdd = (prod: Product, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering full product select detail view
    
    // Create standard predefined choice
    const defaultItem: CartItem = {
      id: `instant-cart-item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      productId: prod.id,
      name: prod.customizable !== false ? `${prod.name} Receta Estándar` : prod.name,
      image: prod.image,
      descriptionSnippet: prod.customizable !== false 
        ? 'Mediano, Leche Entera, Standard Receta' 
        : 'Receta Clásica de Origen',
      basePrice: prod.price,
      totalUnitPrice: prod.price,
      quantity: 1,
      size: 'Mediano',
      milk: prod.customizable !== false ? 'Entera' : 'N/A',
      temp: prod.customizable !== false 
        ? (prod.category === 'Cafés Fríos' || prod.category === 'Frappés' ? 'Frío' : 'Caliente') 
        : 'N/A',
      intensity: 2,
      extras: []
    };

    if (onAddCartItem) {
      onAddCartItem(defaultItem);
      setAddedProductName(prod.name);
      setAddedProductId(prod.id);
      setTimeout(() => {
        setAddedProductId(null);
      }, 2500);
    } else {
      // Fallback if prop not provided
      handleProductSelect(prod);
    }
  };

  const activeCategoryInfo = useMemo(() => {
    return dynamicCategories.find(c => c.id === activeCategory);
  }, [activeCategory, dynamicCategories]);

  return (
    <div id="menu-view-container" className="pt-28 pb-20 px-4 md:px-12 max-w-7xl mx-auto min-h-screen text-left">
      {/* SUCCESS POPUP TOAST NOTIFICATION */}
      <AnimatePresence>
        {addedProductId && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#26170c] text-[#fcf9f8] px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-3 border border-[#dec1af]/20 max-w-sm sm:max-w-md"
          >
            <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <p className="font-sans text-xs font-semibold leading-snug tracking-wide">
              ¡<span className="text-[#dec1af]">{addedProductName}</span> añadido al carrito!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BREADCRUMBS OF THE NAVIGATION */}
      <nav id="breadcrumbs-nav" aria-label="Breadcrumb" className="mb-6 pt-2">
        <ol className="flex items-center space-x-2 font-sans text-[10px] sm:text-xs uppercase tracking-widest">
          <li>
            <button
              onClick={() => setActiveTab('home')}
              className="text-[#81756e] hover:text-[#26170c] cursor-pointer transition-colors focus:outline-none font-medium"
            >
              Inicio
            </button>
          </li>
          <li className="text-[#d2c4bc]">/</li>
          <li className="font-semibold text-[#26170c] tracking-widest pl-1">Menú</li>
        </ol>
      </nav>

      {/* SEARCH AND FILTERS HEADER ACTION ROW IN CAFFENIO-STYLE */}
      <div id="search-filter-action-row" className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between mb-8 pb-4 border-b border-[#d2c4bc]/20">
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#81756e] w-4.5 h-4.5" />
          <input
            type="text"
            placeholder="¿Qué deseas pedir hoy? Espresso, Matcha, Pan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-[#fcf9f8] hover:bg-[#f6f3f2] focus:bg-white border border-[#d2c4bc]/40 rounded-xl font-sans text-sm text-[#26170c] placeholder-[#81756e] outline-none focus:ring-1 focus:ring-[#26170c] focus:border-[#26170c] transition-all"
          />
        </div>

        <div className="flex gap-2.5 items-center justify-end">
          <button
            onClick={() => setShowPreferences(!showPreferences)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl font-sans text-xs font-semibold uppercase tracking-wider transition-all border ${
              showPreferences 
                ? 'bg-[#26170c] text-[#fcf9f8] border-[#26170c]'
                : 'bg-white text-[#4f453f] border-[#d2c4bc]/40 hover:bg-[#fcf9f8] text-[#26170c]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Configurar de Sabor
            { (tempFilter !== 'All' || sweetValue !== 50) && (
              <span className="w-2 h-2 rounded-full bg-[#dec1af]" />
            )}
          </button>
        </div>
      </div>

      {/* EXPANDABLE taste / interactive configurator drawer */}
      <AnimatePresence>
        {showPreferences && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden mb-8"
          >
            <div className="p-5 sm:p-6 bg-[#fcf9f8] rounded-2xl border border-[#d2c4bc]/30 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] mb-3 flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-amber-600" /> / <Snowflake className="w-3.5 h-3.5 text-sky-500" />
                  Preferencia de Temperatura
                </h4>
                <div className="grid grid-cols-3 gap-2 bg-[#f6f3f2] rounded-xl p-1 border border-[#d2c4bc]/20">
                  {(['All', 'Hot', 'Cold'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setTempFilter(mode)}
                      className={`py-2 px-1 rounded-lg text-center font-sans text-xs font-semibold transition-all cursor-pointer ${
                        tempFilter === mode
                          ? 'bg-[#26170c] text-white shadow-xs'
                          : 'text-[#4f453f] hover:text-[#26170c] hover:bg-white/40'
                      }`}
                    >
                      {mode === 'All' ? 'Todos' : mode === 'Hot' ? 'Calientes' : 'Fríos'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-3">
                  <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] flex items-center gap-1.5">
                    Perfil Dulzor Preferido
                  </h4>
                  <span className="font-sans text-[11px] font-bold text-[#81756e]">
                    {sweetValue < 35 ? 'Amargo / Intenso' : sweetValue > 65 ? 'Dulce / Suave' : 'Balanceado'}
                  </span>
                </div>
                
                <div className="flex flex-col bg-[#f6f3f2] rounded-xl p-4 border border-[#d2c4bc]/20 space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sweetValue}
                    onChange={(e) => setSweetValue(Number(e.target.value))}
                    className="w-full accent-[#26170c] cursor-pointer h-1.5 rounded-lg bg-[#d2c4bc]/40"
                  />
                  <div className="flex justify-between text-[10px] font-sans font-semibold uppercase text-[#81756e] tracking-wider">
                    <span>Amargo</span>
                    <span>Tradicional</span>
                    <span>Sensación Dulce</span>
                  </div>
                </div>
              </div>

              <div className="col-span-1 md:col-span-2 pt-2 flex justify-between items-center text-[11px] font-sans text-[#81756e] border-t border-[#d2c4bc]/20 mt-1">
                <span>*Ajusta estos controles para filtrar automáticamente tus bebidas ideales.</span>
                <button 
                  onClick={() => {
                    setTempFilter('All');
                    setSweetValue(50);
                  }}
                  className="font-bold underline text-[#26170c] hover:text-[#4f453f] focus:outline-none"
                >
                  Restablecer
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SWIPE HORIZONTAL TABS FOR PREMIUM PREMIUM MOBILE/DESKTOP QUICK HOPPING */}
      <div id="horizontal-tabs-container" className="block w-full mb-10">
        <div className="flex overflow-x-auto scrollbar-none pb-2 space-x-2 sm:space-x-3 snap-x focus:outline-none">
          {dynamicCategories.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`snap-start flex-shrink-0 flex items-center gap-2.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full font-sans text-xs font-semibold uppercase tracking-wider transition-all duration-300 transform active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-[#26170c] text-[#fcf9f8] shadow-md border-transparent scale-102 font-bold'
                    : 'bg-[#fcf9f8] text-[#4f453f] border border-[#d2c4bc]/30 hover:bg-[#f6f3f2] hover:text-[#26170c]'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isSelected ? 'text-[#dec1af]' : 'text-[#81756e]'}`} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* CORE SPLIT SCREEN LAYOUT: DESKTOP SIDEBAR + HIGH GRAPHICS GRID */}
      <div id="split-layout-grid" className="flex flex-col lg:flex-row gap-10 items-start">
        
        {/* DESKTOP SIDEBAR NAVIGATION BRAND-STYLE */}
        <aside id="desktop-category-sidebar" className="hidden lg:block w-72 flex-shrink-0 bg-[#fcf9f8] p-6 rounded-2xl border border-[#d2c4bc]/30 sticky top-32">
          <h3 className="font-serif text-lg font-semibold text-[#26170c] tracking-tight pb-3 border-b border-[#d2c4bc]/30 mb-4">
            Categorías
          </h3>
          <ul className="space-y-1">
            {dynamicCategories.map((cat) => {
              const IconComponent = cat.icon;
              const isSelected = activeCategory === cat.id;
              return (
                <li key={cat.id}>
                  <button
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full flex items-center justify-between text-left font-sans text-xs py-3 px-3 transition-all duration-200 rounded-xl focus:outline-none cursor-pointer hover:font-semibold ${
                      isSelected
                        ? 'bg-[#26170c] font-bold text-[#fcf9f8] pl-4 shadow-xs'
                        : 'text-[#4f453f] hover:text-[#26170c] hover:bg-[#f6f3f2]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <IconComponent className={`w-4 h-4 ${isSelected ? 'text-[#dec1af]' : 'text-[#81756e]'}`} />
                      <span>{cat.label}</span>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-[#fcf9f8] rotate-90' : 'text-[#81756e]/55'}`} />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 pt-5 border-t border-[#d2c4bc]/30 text-center">
            <span className="font-serif italic text-[#81756e] text-xs">
              Molinillo de Especialidad artesana desde la raíz.
            </span>
          </div>
        </aside>

        {/* HIGH REVERB GRID AREA */}
        <div id="product-list-pane" className="flex-grow w-full">
          
          {/* CATEGORY HEADER WITH INTENTIONAL SUBTITLE */}
          <div id="category-details-header" className="mb-8 border-l-4 border-[#26170c] pl-4 py-1.5">
            <h2 className="font-serif text-2xl md:text-3xl text-[#26170c] tracking-tight font-bold mb-1">
              {activeCategoryInfo?.label}
            </h2>
            <p className="font-sans text-xs text-[#81756e] font-medium max-w-xl">
              {activeCategoryInfo?.desc}
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-[#fcf9f8] rounded-2xl border border-dashed border-[#d2c4bc]/60 px-6"
            >
              <HelpCircle className="w-12 h-12 text-[#81756e]/50 mx-auto mb-4" />
              <p className="font-sans text-[#26170c] font-bold text-sm mb-1.5">
                No hay productos que coincidan con la búsqueda o tus filtros
              </p>
              <p className="font-sans text-[#81756e] text-xs max-w-sm mx-auto mb-6">
                Hemos ajustado este catálogo según tus selecciones. Intenta limpiar la barra de búsqueda o relajar las preferencias de dulzor de tu café.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setTempFilter('All');
                  setSweetValue(50);
                }}
                className="px-6 py-2.5 bg-[#26170c] text-white font-sans text-xs font-bold tracking-wider uppercase rounded-xl hover:bg-[#4f453f] transition-all cursor-pointer focus:outline-none"
              >
                Restaurar Catálogo
              </button>
            </motion.div>
          ) : (
            <motion.div 
              id="grid-layout-view"
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-7"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((prod) => {
                  const isInstantSuccess = addedProductId === prod.id;
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3 }}
                      key={prod.id}
                      onClick={() => handleProductSelect(prod)}
                      className="group flex flex-col justify-between bg-white rounded-2xl border border-[#d2c4bc]/25 hover:border-[#26170c]/25 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden relative cursor-pointer"
                    >
                      {/* INTENTIONAL ORIGIN BADGES */}
                      {prod.origin && (
                        <div className="absolute top-3 left-3 z-15 bg-[#26170c]/90 text-[#fcf9f8] px-2.5 py-1 rounded-full text-[9px] font-mono tracking-widest font-semibold uppercase backdrop-blur-xs">
                          {prod.origin}
                        </div>
                      )}

                      {/* PRODUCT COMPONENT TOP STYLING HERO BANNER */}
                      <div className="relative aspect-video sm:aspect-square overflow-hidden bg-[#f6f3f2]">
                        <img
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
                          src={prod.image}
                          alt={prod.name}
                        />
                        <div className="absolute inset-0 bg-[#26170c]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        
                        {/* REWARD OR TAG SPECIALTY */}
                        {prod.customizable !== false && (
                          <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-xs text-[#26170c] text-[9px] px-2 py-0.5 rounded-md font-sans font-bold uppercase tracking-wider border border-[#d2c4bc]/30">
                            Receta Personalizable
                          </div>
                        )}
                      </div>

                      {/* PRODUCT CARD BODY INFO */}
                      <div className="p-4 flex-grow flex flex-col justify-between">
                        <div className="mb-4">
                          <div className="flex justify-between items-start gap-1 pb-1">
                            <h4 className="font-serif text-base font-bold text-[#26170c] group-hover:text-[#4f453f] transition-colors leading-tight">
                              {prod.name}
                            </h4>
                            <span className="font-sans text-sm font-extrabold text-[#26170c] shrink-0">
                              ${prod.price.toFixed(2)}
                            </span>
                          </div>
                          
                          <p className="font-sans text-xs text-[#4f453f] line-clamp-2 leading-relaxed mt-1.5">
                            {prod.description}
                          </p>

                          {/* Extra Specialty details if they exist in cards */}
                          {(prod.roast || prod.bodyDetail) && (
                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {prod.roast && (
                                <span className="bg-[#fcf9f8] text-[#81756e] font-sans text-[9px] px-1.5 py-0.5 rounded-sm border border-[#d2c4bc]/20">
                                  Tueste: {prod.roast}
                                </span>
                              )}
                              {prod.bodyDetail && (
                                <span className="bg-[#fcf9f8] text-[#81756e] font-sans text-[9px] px-1.5 py-0.5 rounded-sm border border-[#d2c4bc]/20">
                                  Cuerpo: {prod.bodyDetail}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* REVEAL CUSTOMIZATION CTA AT BOTTOM */}
                        <div className="mt-4 pt-3 border-t border-[#d2c4bc]/20 flex items-center justify-between">
                          <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#81756e] group-hover:text-[#26170c] transition-colors">
                            {prod.category === 'Panadería' || prod.category === 'Postres' ? 'Configurar y Agregar' : 'Personalizar Bebida'}
                          </span>
                          <span className="text-[#81756e] group-hover:text-[#26170c] font-bold text-xs uppercase tracking-wider group-hover:translate-x-1.5 transition-transform duration-300">
                            →
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          {/* EXPLORAR MAS / REAL COFFEE COMPULSION CAPTION */}
          {filteredProducts.length > 0 && (
            <div className="mt-12 text-center border-t border-[#d2c4bc]/20 pt-10">
              <p className="font-serif text-[#26170c] italic text-sm mb-4">
                "Disfruta del auténtico sabor en cada taza."
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setTempFilter('All');
                  setSweetValue(50);
                }}
                className="px-8 py-3.5 bg-transparent border border-[#26170c] hover:bg-[#20130a] text-[#26170c] hover:text-white rounded-xl font-sans text-xs tracking-widest uppercase transition-all duration-300 focus:outline-none cursor-pointer"
              >
                Ver todo el catálogo
              </button>
            </div>
          )}

        </div>
      </div>

      {/* FLOAT ACTION MOBILE STUDS REVERB BUTTONS */}
      {cartCount > 0 && (
        <div className="fixed bottom-8 right-8 z-55">
          <button
            onClick={() => setActiveTab('cart')}
            className="flex items-center space-x-2 bg-[#20130a] text-white px-5 py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform cursor-pointer focus:outline-none border border-[#dec1af]/20"
          >
            <ShoppingBag className="w-4.5 h-4.5 text-[#dec1af]" />
            <span className="font-sans text-[10px] sm:text-xs font-bold tracking-widest uppercase">
              Ver Carrito ({cartCount})
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
