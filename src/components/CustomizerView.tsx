/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Minus,
  Check, 
  Info, 
  Award, 
  Settings, 
  Flame, 
  IceCream, 
  Sun, 
  Snowflake, 
  Coffee,
  HelpCircle,
  ChevronLeft,
  ShoppingBag
} from 'lucide-react';
import { Product, CartItem } from '../types';
import { ALL_PRODUCTS } from '../data';

interface CustomizerViewProps {
  selectedProduct: Product | null;
  onAddCartItem: (item: CartItem) => void;
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin') => void;
  onSelectProduct: (product: Product) => void;
  products?: Product[];
}

// Predict specific category behavior based on item values or name keywords
const getProductType = (prod: Product) => {
  const cat = prod.category;
  if (cat === 'Cafés Calientes') return 'hot_coffee';
  if (cat === 'Cafés Fríos' || cat === 'Frappés') return 'cold_coffee';
  if (cat === 'Tés e Infusiones') return 'tea';
  if (cat === 'Panadería' || cat === 'Postres') return 'pastry_dessert';
  
  // Seasonal fallback logic
  const name = prod.name.toLowerCase();
  if (name.includes('matcha') || name.includes('chai') || name.includes('té') || name.includes('infusión')) return 'tea';
  if (name.includes('frappé') || name.includes('iced') || name.includes('cold') || name.includes('nitro') || name.includes('shake')) return 'cold_coffee';
  if (name.includes('croissant') || name.includes('muffin') || name.includes('trufa') || name.includes('cheesecake') || name.includes('pan') || name.includes('postre')) return 'pastry_dessert';
  return 'hot_coffee';
};

export default function CustomizerView({
  selectedProduct,
  onAddCartItem,
  setActiveTab,
  onSelectProduct,
  products,
}: CustomizerViewProps) {
  
  const listToUse = products || ALL_PRODUCTS;
  
  // Fallback to first product if none selected
  const productToCustomise = selectedProduct || listToUse[0];
  const prodType = useMemo(() => getProductType(productToCustomise), [productToCustomise]);

  // Initial States
  const [size, setSize] = useState<'Chico' | 'Mediano' | 'Grande'>('Mediano');
  const [milk, setMilk] = useState<'Entera' | 'Deslactosada' | 'Almendra' | 'Avena' | 'N/A'>('Entera');
  const [temp, setTemp] = useState<'Caliente' | 'Frío' | 'N/A'>('Caliente');
  const [intensity, setIntensity] = useState<number>(2); // 1 = Suave, 2 = Normal, 3 = Extra shot
  const [sweetness, setSweetness] = useState<'Sin Azúcar' | 'Poco' | 'Regular' | 'Extra'>('Regular');
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Auto-sync sensible defaults dynamically whenever the product/type changes
  useEffect(() => {
    setSize('Mediano');
    setMilk((prodType === 'pastry_dessert' || (prodType === 'tea' && !productToCustomise.name.toLowerCase().includes('matcha') && !productToCustomise.name.toLowerCase().includes('chai'))) ? 'N/A' : 'Entera');
    setTemp(prodType === 'cold_coffee' ? 'Frío' : prodType === 'pastry_dessert' ? 'N/A' : 'Caliente');
    setIntensity(2);
    setSweetness('Regular');
    setQuantity(1);
    setSelectedExtras([]);
  }, [productToCustomise.id, prodType]);

  // Live premium price calculation based on custom parameters selected
  const getCalculatedPrice = () => {
    let basePrice = productToCustomise.price;

    if (prodType === 'pastry_dessert') {
      if (selectedExtras.includes('Topping Extra de Chocolate')) basePrice += 0.50;
      if (selectedExtras.includes('Topping de Nuez triturada')) basePrice += 0.75;
      return Number(basePrice.toFixed(2));
    }

    // Drinks calculation
    if (size === 'Chico') basePrice -= 0.50;
    if (size === 'Grande') basePrice += 1.00;

    // Premium plant milk fee
    if ((milk === 'Almendra' || milk === 'Avena') && milk !== 'N/A') {
      basePrice += 0.75;
    }

    // Extra coffee intensity fee
    if (intensity === 3) {
      basePrice += 1.00;
    }

    // Standard extras prices
    if (selectedExtras.includes('Crema batida')) basePrice += 0.60;
    if (selectedExtras.includes('Salsa de Caramelo')) basePrice += 0.80;
    if (selectedExtras.includes('Canela Orgánica')) basePrice += 0.40;
    if (selectedExtras.includes('Chispas de Chocolate')) basePrice += 0.50;
    if (selectedExtras.includes('Hielo Extra')) basePrice += 0.25;
    if (selectedExtras.includes('Endulzante de Miel')) basePrice += 0.50;

    return Number(basePrice.toFixed(2));
  };

  const unitPrice = getCalculatedPrice();
  const totalPrice = Number((unitPrice * quantity).toFixed(2));

  // Determine available extra options to show based on product type
  const extrasList = useMemo(() => {
    if (prodType === 'pastry_dessert') {
      return [
        { name: 'Calentar antes de servir', price: 0.00, desc: 'Servido calientito e ideal' },
        { name: 'Topping Extra de Chocolate', price: 0.50, desc: 'Sirope fudge espeso artesanal' },
        { name: 'Topping de Nuez triturada', price: 0.75, desc: 'Trozos crujientes seleccionados' },
        { name: 'Cubiertos ecológicos', price: 0.00, desc: 'Utensilio de fécula biodegradable' },
      ];
    }
    if (prodType === 'tea') {
      return [
        { name: 'Crema batida', price: 0.60, desc: 'Capa cremosa sobre tu té' },
        { name: 'Canela Orgánica', price: 0.40, desc: 'Toquecito de olor artesano' },
        { name: 'Endulzante de Miel', price: 0.50, desc: 'Miel de abeja 100% natural de bosque' },
      ];
    }
    // hot_coffee or cold_coffee
    return [
      { name: 'Crema batida', price: 0.60, desc: 'Cúpula dulce batida en frío' },
      { name: 'Salsa de Caramelo', price: 0.80, desc: 'Sirope casero de receta secreta' },
      { name: 'Canela Orgánica', price: 0.40, desc: 'Espolvoreado artesanal aromático' },
      { name: 'Chispas de Chocolate', price: 0.50, desc: 'Virutas de chocolate amargo' },
      ...(prodType === 'cold_coffee' ? [{ name: 'Hielo Extra', price: 0.25, desc: 'Burbujeante y refrescante' }] : []),
    ];
  }, [prodType]);

  const handleExtraToggle = (extraName: string) => {
    if (selectedExtras.includes(extraName)) {
      setSelectedExtras(selectedExtras.filter((e) => e !== extraName));
    } else {
      setSelectedExtras([...selectedExtras, extraName]);
    }
  };

  const handleProductChange = (prodId: string) => {
    const found = listToUse.find((p) => p.id === prodId);
    if (found) {
      onSelectProduct(found);
    }
  };

  const handleAddToCart = () => {
    // Generate precise description snippet describing the selections
    let descriptiveString = '';
    
    if (prodType === 'pastry_dessert') {
      const parts = [];
      parts.push(`Cantidad: ${quantity}`);
      if (selectedExtras.length > 0) {
        parts.push(`Con: ${selectedExtras.join(', ')}`);
      } else {
        parts.push('Receta Clásica');
      }
      descriptiveString = parts.join(', ');
    } else {
      const parts = [];
      parts.push(size);
      if (milk !== 'N/A') parts.push(`Leche ${milk}`);
      if (temp !== 'N/A') parts.push(temp);
      parts.push(`Dulzor: ${sweetness}`);
      if (prodType === 'hot_coffee' || prodType === 'cold_coffee') {
        parts.push(intensity === 1 ? 'Suave' : intensity === 2 ? 'Normal' : 'Extra Shot');
      }
      if (selectedExtras.length > 0) {
        parts.push(`+ ${selectedExtras.join(', ')}`);
      }
      descriptiveString = parts.join(', ');
    }

    const newCartItem: CartItem = {
      id: `custom-cart-item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      productId: productToCustomise.id,
      name: prodType === 'pastry_dessert'
        ? `${productToCustomise.name}`
        : `${productToCustomise.name} Personalizado`,
      image: productToCustomise.image,
      descriptionSnippet: descriptiveString,
      basePrice: productToCustomise.price,
      totalUnitPrice: unitPrice,
      quantity,
      size: prodType === 'pastry_dessert' ? 'N/A' : size,
      milk,
      temp,
      intensity: prodType === 'pastry_dessert' ? undefined : intensity,
      extras: selectedExtras,
    };

    onAddCartItem(newCartItem);
    
    setSuccessMessage(`¡Añadido con éxito!`);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 2500);
  };

  // Check if milk should be shown. Milk is for coffee or lattes/matchas
  const showMilkSelector = useMemo(() => {
    if (prodType === 'hot_coffee' || prodType === 'cold_coffee') return true;
    if (prodType === 'tea') {
      const name = productToCustomise.name.toLowerCase();
      return name.includes('matcha') || name.includes('chai') || name.includes('latte');
    }
    return false;
  }, [prodType, productToCustomise]);

  return (
    <div id="customizer-view-root" className="pt-28 pb-20 px-4 md:px-12 max-w-7xl mx-auto text-left min-h-screen">
      {/* SUCCESS POPUP TOAST NOTIFICATION */}
      <AnimatePresence>
        {successMessage && (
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
              ¡<span className="text-[#dec1af]">{productToCustomise.name}</span> añadido al carrito!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* BREADCRUMBS */}
      <nav aria-label="Breadcrumb" className="mb-6 pt-2">
        <ol className="flex items-center space-x-2 font-sans text-[10px] sm:text-xs uppercase tracking-widest">
          <li>
            <button
              onClick={() => setActiveTab('menu')}
              className="text-[#81756e] hover:text-[#26170c] cursor-pointer transition-colors focus:outline-none font-medium flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Menú de Cafetería
            </button>
          </li>
          <li className="text-[#d2c4bc]">/</li>
          <li className="font-semibold text-[#26170c] tracking-widest pl-1">Configuración</li>
        </ol>
      </nav>

      {/* Main Grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Side: interactive layout mockup */}
        <section className="lg:col-span-5 space-y-6">
          
          {/* Dropdown fast switch selector for easy coffeehop feeling */}
          <div className="bg-[#fcf9f8] p-5 border border-[#d2c4bc]/30 rounded-2xl shadow-xs">
            <label htmlFor="base-drink-select" className="block text-[10px] uppercase font-sans tracking-widest font-bold text-[#26170c] mb-2.5">
              Cambiar Producto a Personalizar
            </label>
            <select
              id="base-drink-select"
              value={productToCustomise.id}
              onChange={(e) => handleProductChange(e.target.value)}
              className="w-full bg-white border border-[#d2c4bc]/45 rounded-xl px-4 py-3 font-sans text-xs sm:text-sm font-semibold text-[#26170c] focus:ring-1 focus:ring-[#26170c] focus:outline-none transition-all cursor-pointer"
            >
              {listToUse.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (${p.price.toFixed(2)} USD)
                </option>
              ))}
            </select>
          </div>

          {/* Premium graphic display of the craft coffee card */}
          <div className="relative aspect-video sm:aspect-square overflow-hidden bg-[#f6f3f2] rounded-2xl border border-[#d2c4bc]/25 shadow-md">
            <AnimatePresence mode="wait">
              <motion.img
                key={productToCustomise.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
                src={productToCustomise.image}
                alt={productToCustomise.name}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {/* Dark elegant text protection gradient scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#20130a]/80 via-[#20130a]/20 to-transparent flex flex-col justify-end p-6 text-[#fcf9f8]">
              <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-[#dec1af] bg-[#26170c]/70 self-start px-2 py-0.5 rounded-sm mb-2 backdrop-blur-xs">
                {productToCustomise.category}
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight mb-2 leading-tight">
                {productToCustomise.name}
              </h2>
              <p className="font-sans text-xs text-[#fcf9f8]/85 max-w-sm line-clamp-2 leading-relaxed">
                {productToCustomise.description}
              </p>
            </div>

            {/* Unique coffee roast specifications tag if they exist */}
            {productToCustomise.origin && (
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-xs text-[#26170c] p-3 rounded-xl border border-[#d2c4bc]/30 shadow-sm text-right">
                <p className="font-sans font-extrabold text-[8px] uppercase tracking-wider text-[#81756e]">Origen Artesanal</p>
                <p className="font-serif font-bold text-xs text-[#26170c]">{productToCustomise.origin}</p>
                {productToCustomise.roast && (
                  <p className="font-sans text-[9px] text-[#4f453f] mt-1 border-t border-[#d2c4bc]/25 pt-1">
                    Tueste: <strong className="font-bold">{productToCustomise.roast}</strong>
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Sourcing pledge certificate */}
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-left flex gap-3">
            <Award className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-xs font-bold text-amber-900 uppercase tracking-wider">Molinillo Sustentable</p>
              <p className="font-sans text-[11px] text-amber-800 leading-relaxed mt-0.5">
                Nuestros granos provienen de cooperativas locales de comercio justo. Cada sorbo apoya a familias de caficultores mexicanos.
              </p>
            </div>
          </div>
        </section>

        {/* Right Side: Options Form customizer */}
        <section className="lg:col-span-7 bg-[#fcf9f8] p-6 sm:p-8 border border-[#d2c4bc]/30 rounded-2xl space-y-7 shadow-xs">
          
          <div>
            <span className="font-sans text-[10px] font-bold text-[#81756e] uppercase tracking-widest block mb-1">
              Personalización Inteligente
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#26170c] tracking-tight font-bold">
              {prodType === 'pastry_dessert' ? 'Prepara tu Comida' : 'Prepara tu Bebida'}
            </h1>
            <p className="font-sans text-xs text-[#81756e] leading-relaxed mt-1">
              {prodType === 'pastry_dessert' 
                ? 'Seleccione la cantidad de porciones frescas recién horneadas y añada complementos extras si lo desea.'
                : 'Ajuste la receta según sus gustos exclusivos. Evitamos de forma inteligente combinaciones inadecuadas.'}
            </p>
          </div>

          {/* QUANTITY PICKER (For ALL types of orders!) */}
          <div className="py-2.5 px-4 bg-white rounded-2xl border border-[#d2c4bc]/25 flex items-center justify-between">
            <div>
              <h4 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c]">
                Cantidad a Pedir
              </h4>
              <p className="font-sans text-[10px] text-[#81756e] mt-0.5">Porciones seleccionadas</p>
            </div>
            
            <div className="flex items-center space-x-3.5">
              <button
                type="button"
                disabled={quantity <= 1}
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                className="w-8 h-8 rounded-full border border-[#d2c4bc]/50 flex items-center justify-center text-[#26170c] hover:bg-[#f6f3f2] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer focus:outline-none"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              
              <span className="font-sans text-sm font-bold text-[#26170c] w-6 text-center select-none">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity(prev => Math.min(10, prev + 1))}
                className="w-8 h-8 rounded-full border border-[#d2c4bc]/50 flex items-center justify-center text-[#26170c] hover:bg-[#f6f3f2] transition-colors cursor-pointer focus:outline-none"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* SIZE SELECTION - For drinks only */}
          {prodType !== 'pastry_dessert' && (
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] mb-2.5">
                Tamaño de Taza
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Chico', desc: '8 oz (-$0.50)' },
                  { label: 'Mediano', desc: '12 oz (Base)' },
                  { label: 'Grande', desc: '16 oz (+$1.00)' },
                ].map((sz) => (
                  <button
                    type="button"
                    key={sz.label}
                    onClick={() => setSize(sz.label as any)}
                    className={`p-3 border rounded-xl text-center transition-all cursor-pointer focus:outline-none flex flex-col justify-center items-center ${
                      size === sz.label
                        ? 'border-[#26170c] bg-[#26170c] text-white font-bold shadow-sm'
                        : 'border-[#d2c4bc]/30 text-[#4f453f] bg-white hover:border-[#d2c4bc] hover:bg-[#fcf9f8]'
                    }`}
                  >
                    <p className="font-sans text-xs font-bold">{sz.label}</p>
                    <p className="font-sans text-[9px] opacity-75 mt-0.5">{sz.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* MILK OPTIONS - For Coffees or Tea-lattes (Matcha/Chai) */}
          {prodType !== 'pastry_dessert' && showMilkSelector && (
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] mb-2.5">
                Tipo de Leche
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { label: 'Entera', desc: 'Receta standard' },
                  { label: 'Deslactosada', desc: 'Sin costo' },
                  { label: 'Almendra', desc: '+$0.75' },
                  { label: 'Avena', desc: '+$0.75' },
                ].map((mk) => (
                  <button
                    type="button"
                    key={mk.label}
                    onClick={() => setMilk(mk.label as any)}
                    className={`p-2.5 border rounded-xl text-center transition-all cursor-pointer focus:outline-none flex flex-col justify-center items-center ${
                      milk === mk.label
                        ? 'border-[#26170c] bg-[#26170c] text-white font-bold shadow-sm'
                        : 'border-[#d2c4bc]/30 text-[#4f453f] bg-white hover:border-[#d2c4bc] hover:bg-[#fcf9f8]'
                    }`}
                  >
                    <p className="font-sans text-[11px] font-bold">{mk.label}</p>
                    <p className="font-sans text-[9px] opacity-75 mt-0.5">{mk.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TEMPERATURE SELECTOR - Smart conditional exclusions */}
          {prodType !== 'pastry_dessert' && (
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] mb-2.5 flex items-center justify-between">
                <span>Temperatura</span>
                {prodType === 'cold_coffee' && (
                  <span className="font-sans text-[9px] text-[#dec1af] bg-[#26170c] px-2 py-0.5 rounded-sm uppercase tracking-wide">
                    Consistencia Fría Exclusiva
                  </span>
                )}
              </h3>
              
              {prodType === 'cold_coffee' ? (
                // FRAPPE or COLD DRINK: Strictly iced flow (NO Caliente available)
                <div className="p-3 bg-white border border-sky-100 rounded-xl flex items-center justify-center gap-2.5 text-sky-800 font-sans text-xs font-semibold">
                  <Snowflake className="w-4 h-4 text-sky-500 animate-spin-slow" />
                  <span>Configurado como Frapu-Helado (Solo Frío)</span>
                </div>
              ) : (
                // HOT COFFEE or TEAS: Allow full selection between Hot & Cold!
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Caliente', icon: Sun, colorClass: 'text-amber-600' },
                    { label: 'Frío', icon: Snowflake, colorClass: 'text-sky-500' },
                  ].map((tp) => {
                    const StateIcon = tp.icon;
                    const isSelected = temp === tp.label;
                    return (
                      <button
                        type="button"
                        key={tp.label}
                        onClick={() => setTemp(tp.label as any)}
                        className={`p-3 border rounded-xl text-center flex items-center justify-center gap-2.5 transition-all cursor-pointer focus:outline-none ${
                          isSelected
                            ? 'border-[#26170c] bg-[#26170c] text-white font-bold shadow-sm'
                            : 'border-[#d2c4bc]/30 text-[#4f453f] bg-white hover:border-[#d2c4bc] hover:bg-[#fcf9f8]'
                        }`}
                      >
                        <StateIcon className={`w-4 h-4 ${isSelected ? 'text-white' : tp.colorClass}`} />
                        <span className="font-sans text-xs font-bold">{tp.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ESPRESSO INTENSITY - For coffees only (hot & cold) */}
          {(prodType === 'hot_coffee' || prodType === 'cold_coffee') && (
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] mb-2.5">
                Carga de Espresso (Shots)
              </h3>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { level: 1, label: 'Suave', desc: '1 shot corto' },
                  { level: 2, label: 'Normal', desc: '2 shots standard' },
                  { level: 3, label: 'Carga Extra', desc: '3 shots (+$1.00)' },
                ].map((it) => (
                  <button
                    type="button"
                    key={it.level}
                    onClick={() => setIntensity(it.level)}
                    className={`p-3 border rounded-xl text-center transition-all cursor-pointer focus:outline-none flex flex-col justify-center items-center ${
                      intensity === it.level
                        ? 'border-[#26170c] bg-[#26170c] text-white font-bold shadow-sm'
                        : 'border-[#d2c4bc]/30 text-[#4f453f] bg-white hover:border-[#d2c4bc] hover:bg-[#fcf9f8]'
                    }`}
                  >
                    <p className="font-sans text-xs font-bold">{it.label}</p>
                    <p className="font-sans text-[9px] opacity-75 mt-0.5">{it.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SUGAR / SWEETNESS LEVEL - Drinks only */}
          {prodType !== 'pastry_dessert' && (
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] mb-2.5">
                Nivel de Dulzor
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'Sin Azúcar', desc: 'Dietético' },
                  { label: 'Poco', desc: 'Sutil' },
                  { label: 'Regular', desc: 'Equilibrado' },
                  { label: 'Extra', desc: 'Goloso' },
                ].map((sw) => (
                  <button
                    type="button"
                    key={sw.label}
                    onClick={() => setSweetness(sw.label as any)}
                    className={`p-2.5 border rounded-xl text-center transition-all cursor-pointer focus:outline-none flex flex-col justify-center items-center ${
                      sweetness === sw.label
                        ? 'border-[#26170c] bg-[#26170c] text-white font-bold shadow-sm'
                        : 'border-[#d2c4bc]/30 text-[#4f453f] bg-white hover:border-[#d2c4bc] hover:bg-[#fcf9f8]'
                    }`}
                  >
                    <p className="font-sans text-[10px] font-bold leading-tight">{sw.label}</p>
                    <p className="font-sans text-[8px] opacity-75 mt-0.5">{sw.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DYNAMIC ADITAMENTOS EXTRAS (Adapted contextually by type) */}
          <div>
            <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-[#26170c] mb-2.5">
              {prodType === 'pastry_dessert' ? 'Preferencias y Toppings' : 'Aditamentos / Toppings de Especialidad'}
            </h3>
            <div className="space-y-2">
              {extrasList.map((ext) => {
                const isSelected = selectedExtras.includes(ext.name);
                return (
                  <button
                    type="button"
                    key={ext.name}
                    onClick={() => handleExtraToggle(ext.name)}
                    className={`w-full p-3 border rounded-xl flex items-center justify-between transition-all cursor-pointer focus:outline-none ${
                      isSelected
                        ? 'border-[#26170c] bg-[#26170c]/5 font-semibold text-[#26170c]'
                        : 'border-[#d2c4bc]/30 text-[#4f453f] bg-white hover:border-[#d2c4bc]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 border rounded-sm flex items-center justify-center transition-all ${
                        isSelected ? 'border-[#26170c] bg-[#26170c]' : 'border-[#d2c4bc] bg-white'
                      }`}>
                        {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                      </div>
                      <div className="text-left text-[#26170c]">
                        <p className="font-sans text-xs font-bold leading-tight">{ext.name}</p>
                        <p className="font-sans text-[10px] text-[#81756e] mt-0.5">{ext.desc}</p>
                      </div>
                    </div>
                    {ext.price > 0 ? (
                      <span className="font-mono text-xs font-bold text-[#81756e]">
                        +${ext.price.toFixed(2)} USD
                      </span>
                    ) : (
                      <span className="font-sans text-[10px] font-extrabold text-[#5e604d] bg-[#5e604d]/10 px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                        Gratis
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic footer confirmation actions */}
          <div className="pt-6 border-t border-[#d2c4bc]/30 flex flex-col md:flex-row justify-between items-center gap-5">
            <div className="text-left w-full md:w-auto">
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#81756e] block font-bold">Total del Pedido</span>
              <span className="font-serif text-3xl text-[#26170c] font-bold">
                ${totalPrice.toFixed(2)}{' '}
                <span className="text-xs uppercase font-sans text-[#81756e] font-bold">
                  ({quantity} {quantity === 1 ? 'unidad' : 'unidades'})
                </span>
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!!successMessage}
              className={`w-full md:w-auto px-8 py-4.5 rounded-xl font-sans font-bold text-xs uppercase tracking-widest transition-all cursor-pointer focus:outline-none relative overflow-hidden ${
                successMessage
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#26170c] text-white hover:bg-[#3d2514] active:scale-98 shadow-md'
              }`}
            >
              {successMessage ? (
                <span className="flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 stroke-[3]" /> ¡Receta en Camino!
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-[#dec1af]" />
                  Añadir al Carrito
                </span>
              )}
            </button>
          </div>

        </section>
      </div>

    </div>
  );
}
