/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, Check, ArrowRight, Award, ShoppingBag, CreditCard, Lock, X, AlertCircle } from 'lucide-react';
import { CartItem, Product } from '../types';
import { ALL_PRODUCTS } from '../data';

interface CartViewProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onAddUpsellItem: (id: string, name: string, price: number, image: string) => void;
  onClearCart: () => void;
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart') => void;
  products?: Product[];
}

export default function CartView({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onAddUpsellItem,
  onClearCart,
  setActiveTab,
  products,
}: CartViewProps) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  
  // Fake store pickup form states for high impact flow
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sucursal, setSucursal] = useState('The Quiet Ritual - Centro (Calle de la Calma 12)');
  const [time, setTime] = useState('Lo antes posible');

  // Mandatory Payment method states
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [touched, setTouched] = useState({
    cardholderName: false,
    cardNumber: false,
    cardExpiry: false,
    cardCvv: false,
  });

  const [isPaymentSaved, setIsPaymentSaved] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [modalError, setModalError] = useState('');

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    const formatted = val.slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
    setCardNumber(formatted);
    setPaymentError('');
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 4) val = val.slice(0, 4);
    
    if (val.length > 2) {
      val = val.slice(0, 2) + '/' + val.slice(2);
    }
    setCardExpiry(val);
    setPaymentError('');
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, '');
    setCardCvv(val.slice(0, 4));
    setPaymentError('');
  };

  const getCardType = () => {
    const cleanNum = cardNumber.replace(/\s+/g, '');
    if (cleanNum.startsWith('4')) return 'Visa';
    if (/^5[1-5]/.test(cleanNum)) return 'Mastercard';
    if (/^3[47]/.test(cleanNum)) return 'Amex';
    return 'Card';
  };

  const isCardNumberValid = cardNumber.replace(/\s+/g, '').length >= 15 && cardNumber.replace(/\s+/g, '').length <= 16;
  const isExpiryValid = (() => {
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) return false;
    const [monthStr, yearStr] = cardExpiry.split('/');
    const month = parseInt(monthStr, 10);
    const year = parseInt(yearStr, 10) + 2000;
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    if (year < currentYear) return false;
    if (year === currentYear && month < currentMonth) return false;
    return true;
  })();
  const isCvvValid = /^\d{3,4}$/.test(cardCvv);
  const isCardholderValid = cardholderName.trim().length >= 3;

  const isPaymentValid = isCardholderValid && isCardNumberValid && isExpiryValid && isCvvValid;
  const isFormValid = name.trim().length > 0 && phone.trim().length > 0 && isPaymentSaved && isPaymentValid;

  // Compute values
  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => acc + item.totalUnitPrice * item.quantity, 0);
  };

  const subtotal = getSubtotal();
  const totalCost = Number(subtotal.toFixed(2));

  // Smart matching logic for recommended items strictly sourced from the active menu
  const recommendedItems = React.useMemo(() => {
    const listToQuery = (products || ALL_PRODUCTS).filter(p => p.active !== false);
    if (listToQuery.length === 0 || cartItems.length === 0) return [];

    // Identify what types of items are in the cart
    const cartProductIds = new Set(cartItems.map(item => item.productId));
    const cartCategories = new Set(
      cartItems.map(item => {
        const matchingProd = listToQuery.find(p => p.id === item.productId);
        return matchingProd ? matchingProd.category : '';
      }).filter(Boolean)
    );

    // Filter available candidates not already in the cart
    const candidates = listToQuery.filter(p => !cartProductIds.has(p.id));
    if (candidates.length === 0) return [];

    const BEVERAGE_CATEGORIES = ['Cafés Calientes', 'Cafés Fríos', 'Frappés', 'Tés e Infusiones', 'Bebidas de Temporada', 'Bebidas'];
    const FOOD_CATEGORIES = ['Panadería', 'Postres', 'Comida'];

    // Check what is in the cart
    const hasBeverageInCart = Array.from(cartCategories).some(cat => BEVERAGE_CATEGORIES.includes(cat));
    const hasFoodInCart = Array.from(cartCategories).some(cat => FOOD_CATEGORIES.includes(cat));

    let selectedRecommendations: Product[] = [];

    if (hasBeverageInCart && !hasFoodInCart) {
      // Primarily drinks in cart: recommend bakery or desserts!
      const foodCandidates = candidates.filter(p => FOOD_CATEGORIES.includes(p.category));
      selectedRecommendations = foodCandidates.slice(0, 4);
      // If we don't have enough food candidates, we can pad with seasonal or other popular beverages
      if (selectedRecommendations.length < 4) {
        const remaining = candidates.filter(p => !FOOD_CATEGORIES.includes(p.category));
        selectedRecommendations = [...selectedRecommendations, ...remaining].slice(0, 4);
      }
    } else if (hasFoodInCart && !hasBeverageInCart) {
      // Primarily food in cart: recommend hot/cold artisanal beverages!
      const beverageCandidates = candidates.filter(p => BEVERAGE_CATEGORIES.includes(p.category));
      selectedRecommendations = beverageCandidates.slice(0, 4);
      // Pad if less than 4
      if (selectedRecommendations.length < 4) {
        const remaining = candidates.filter(p => !BEVERAGE_CATEGORIES.includes(p.category));
        selectedRecommendations = [...selectedRecommendations, ...remaining].slice(0, 4);
      }
    } else {
      // Mixed or fallback: recommend a balanced variety (e.g., up to 2 food, up to 2 drinks)
      const foodCandidates = candidates.filter(p => FOOD_CATEGORIES.includes(p.category));
      const beverageCandidates = candidates.filter(p => BEVERAGE_CATEGORIES.includes(p.category));
      
      const mixed: Product[] = [];
      mixed.push(...foodCandidates.slice(0, 2));
      mixed.push(...beverageCandidates.slice(0, 4 - mixed.length));
      
      // Pad with any remaining candidates if we still don't have 4
      if (mixed.length < 4) {
        const addedIds = new Set(mixed.map(m => m.id));
        const remaining = candidates.filter(p => !addedIds.has(p.id));
        mixed.push(...remaining);
      }
      selectedRecommendations = mixed.slice(0, 4);
    }

    return selectedRecommendations;
  }, [products, cartItems]);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      cardholderName: true,
      cardNumber: true,
      cardExpiry: true,
      cardCvv: true,
    });

    if (!name.trim() || !phone.trim() || !sucursal) {
      setPaymentError('Por favor complete todos los datos de recogida.');
      return;
    }

    if (!isPaymentSaved || !isPaymentValid) {
      setPaymentError('Por favor agregue y guarde un método de pago válido antes de realizar el pedido.');
      return;
    }

    setPaymentError('');
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
      onClearCart();
      
      // Clear payment values
      setCardholderName('');
      setCardNumber('');
      setCardExpiry('');
      setCardCvv('');
      setIsPaymentSaved(false);
      setTouched({
        cardholderName: false,
        cardNumber: false,
        cardExpiry: false,
        cardCvv: false,
      });
    }, 2000);
  };

  return (
    <div className="pt-32 pb-16 px-6 md:px-16 max-w-7xl mx-auto text-left min-h-screen">
      {/* Checkout Success Screen Modal Overlay */}
      {checkoutComplete && (
        <div className="fixed inset-0 z-[100] bg-[#26170c]/60 backdrop-blur-md flex items-center justify-center p-6 animate-fade-in">
          <div className="bg-[#fcf9f8] p-8 md:p-12 max-w-lg w-full text-center border border-[#d2c4bc]/40 shadow-2xl relative">
            <div className="w-16 h-16 bg-[#5e604d] text-[#fcf9f8] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <h2 className="font-serif text-3xl text-[#26170c] mb-3">Pedido Recibido</h2>
            <p className="font-sans text-[11px] uppercase tracking-widest text-[#81756e] font-semibold mb-6">
              ¡The Quiet Ritual está en marcha!
            </p>
            <p className="font-sans text-sm text-[#4f453f] leading-relaxed mb-8">
              Su pedido sensorial ha sido procesado con éxito. Un barista experto preparará su café artesanal bajo los más altos estándares de calidad, y estará listo para pasar a recoger sin esperas ni colas.
            </p>
            <div className="bg-[#f6f3f2] p-4 text-xs font-sans text-left text-[#4f453f] space-y-2 mb-8 border border-[#d2c4bc]/20">
              <p>⏱️ <strong>Tiempo estimado:</strong> {time === 'Lo antes posible' ? '10 - 15 minutos' : time}</p>
              <p>📍 <strong>Lugar de recogida:</strong> {sucursal}</p>
              <p>☕ <strong>Barista asignado:</strong> Mateo H.</p>
              <p>🎫 <strong>Turno de recogida:</strong> #TR-{Math.floor(100 + Math.random() * 900)}</p>
            </div>
            <button
              onClick={() => {
                setCheckoutComplete(false);
                setName('');
                setActiveTab('home');
              }}
              className="w-full bg-[#26170c] text-[#fcf9f8] font-sans font-bold text-xs uppercase tracking-widest py-4 hover:bg-[#3e2b0e] transition-colors cursor-pointer"
            >
              Volver al inicio (Home)
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Payment Method Modal Overlay */}
      <AnimatePresence>
        {isPaymentModalOpen && (
          <div className="fixed inset-0 z-[100] bg-[#26170c]/70 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-[#fcf9f8] p-6 md:p-8 max-w-md w-full border border-[#d2c4bc]/45 shadow-2xl relative my-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsPaymentModalOpen(false)}
                className="absolute right-4 top-4 text-[#81756e] hover:text-[#26170c] cursor-pointer transition-colors p-1"
                aria-label="Cerrar modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <div className="bg-[#26170c]/5 p-2 rounded text-[#26170c]">
                  <CreditCard className="w-5 h-5 flex-shrink-0" />
                </div>
                <h3 className="font-serif text-xl text-[#26170c]">Método de Pago</h3>
              </div>
              <p className="font-sans text-xs text-[#81756e] mb-6 leading-relaxed">
                Ingrese la información de su tarjeta para asegurar y encriptar su pedido artesanal.
              </p>

              {/* Visa/Mastercard visual card simulator (live mirroring input states) */}
              <div className="bg-gradient-to-br from-[#26170c] to-[#3d2514] text-white p-5 rounded-xl shadow-lg border border-[#4a2e19]/35 relative overflow-hidden mb-6 select-none shadow-[#26170c]/20">
                <div className="absolute right-0 bottom-0 opacity-10 font-sans text-8xl font-black">☕</div>
                <div className="flex justify-between items-start mb-6">
                  <span className="font-serif italic text-xs font-bold tracking-tight opacity-90">The Quiet Ritual Club</span>
                  <span className="text-[10px] font-sans font-black tracking-widest bg-white/20 px-2 py-0.5 rounded text-white select-none">
                    {getCardType().toUpperCase()}
                  </span>
                </div>
                <div className="space-y-4">
                  <p className="font-mono text-base tracking-widest text-shadow-sm">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </p>
                  <div className="flex justify-between items-end">
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="text-[7px] uppercase tracking-wider text-white/50 mb-0.5">Titular</p>
                      <p className="font-serif text-[11px] font-semibold tracking-wide truncate">
                        {cardholderName.toUpperCase() || 'NOMBRE EN TARJETA'}
                      </p>
                    </div>
                    <div className="flex gap-4 flex-shrink-0">
                      <div>
                        <p className="text-[7px] uppercase tracking-wider text-white/50 mb-0.5">Vence</p>
                        <p className="font-mono text-[11px] font-semibold">{cardExpiry || 'MM/AA'}</p>
                      </div>
                      <div>
                        <p className="text-[7px] uppercase tracking-wider text-white/50 mb-0.5">CVV</p>
                        <p className="font-mono text-[11px] font-semibold">{cardCvv ? '•••' : 'CVV'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment inputs inside modal */}
              <div className="space-y-4">
                <div>
                  <label htmlFor="modal-card-name" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1 font-semibold">Nombre del Titular *</label>
                  <input
                    id="modal-card-name"
                    type="text"
                    required
                    value={cardholderName}
                    onChange={(e) => {
                      setCardholderName(e.target.value);
                      setModalError('');
                    }}
                    onBlur={() => setTouched(prev => ({ ...prev, cardholderName: true }))}
                    placeholder="Elena Ramos"
                    className={`w-full bg-[#f6f3f2] border rounded px-3 py-2 text-xs font-sans text-[#26170c] focus:outline-[#26170c] ${
                      touched.cardholderName && !isCardholderValid ? 'border-red-400 bg-red-50/10' : 'border-[#d2c4bc]/70'
                    }`}
                  />
                  {touched.cardholderName && !isCardholderValid && (
                    <p className="text-[10px] text-red-600 mt-1 font-sans">Escriba el nombre completo del titular.</p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-card-number" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1 font-semibold">Número de Tarjeta *</label>
                  <input
                    id="modal-card-number"
                    type="text"
                    required
                    placeholder="4000 1234 5678 9010"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    onBlur={() => setTouched(prev => ({ ...prev, cardNumber: true }))}
                    className={`w-full bg-[#f6f3f2] border rounded px-3 py-2 text-xs font-sans text-[#26170c] tracking-widest focus:outline-[#26170c] ${
                      touched.cardNumber && !isCardNumberValid ? 'border-red-400 bg-red-50/10' : 'border-[#d2c4bc]/70'
                    }`}
                  />
                  {touched.cardNumber && !isCardNumberValid && (
                    <p className="text-[10px] text-red-600 mt-1 font-sans">Ingrese un número de tarjeta de 15 o 16 dígitos.</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="modal-card-expiry" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1 font-semibold">Fecha de Expiración *</label>
                    <input
                      id="modal-card-expiry"
                      type="text"
                      required
                      placeholder="MM/AA"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      onBlur={() => setTouched(prev => ({ ...prev, cardExpiry: true }))}
                      className={`w-full bg-[#f6f3f2] border rounded px-3 py-2 text-xs font-sans text-[#26170c] text-center focus:outline-[#26170c] ${
                        touched.cardExpiry && !isExpiryValid ? 'border-red-400 bg-red-50/10' : 'border-[#d2c4bc]/70'
                      }`}
                    />
                    {touched.cardExpiry && !isExpiryValid && (
                      <p className="text-[10px] text-red-600 mt-1 font-sans">Vencimiento inválido/vencido.</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="modal-card-cvv" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1 font-semibold">Código CVV *</label>
                    <input
                      id="modal-card-cvv"
                      type="text"
                      required
                      placeholder="123"
                      value={cardCvv}
                      onChange={handleCvvChange}
                      onBlur={() => setTouched(prev => ({ ...prev, cardCvv: true }))}
                      className={`w-full bg-[#f6f3f2] border rounded px-3 py-2 text-xs font-sans text-[#26170c] text-center focus:outline-[#26170c] ${
                        touched.cardCvv && !isCvvValid ? 'border-red-400 bg-red-50/10' : 'border-[#d2c4bc]/70'
                      }`}
                    />
                    {touched.cardCvv && !isCvvValid && (
                      <p className="text-[10px] text-red-600 mt-1 font-sans">CVV de 3 o 4 dígitos.</p>
                    )}
                  </div>
                </div>

                {modalError && (
                  <div className="p-3 bg-red-50/50 border border-red-200 text-[#a72a2a] rounded text-[10px] font-sans leading-relaxed flex items-center gap-1.5 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {modalError}
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsPaymentModalOpen(false)}
                    className="flex-1 bg-transparent border border-[#d2c4bc] text-[#4f453f] hover:bg-[#f6f3f2] font-sans font-bold text-xs uppercase tracking-widest py-3 transition-all cursor-pointer text-center"
                  >
                    Salir
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (isPaymentValid) {
                        setIsPaymentSaved(true);
                        setIsPaymentModalOpen(false);
                        setModalError('');
                        setPaymentError('');
                      } else {
                        setTouched({
                          cardholderName: true,
                          cardNumber: true,
                          cardExpiry: true,
                          cardCvv: true,
                        });
                        setModalError('Ingrese todos los datos requeridos de forma correcta.');
                      }
                    }}
                    className="flex-grow bg-[#26170c] text-white hover:bg-[#3e2b0e] hover:scale-[1.01] active:scale-[0.99] font-sans font-bold text-xs uppercase tracking-widest py-3 transition-all cursor-pointer text-[#fcf9f8] text-center flex items-center justify-center gap-2"
                  >
                    Guardar Pago
                  </button>
                </div>

                <div className="flex justify-center items-center gap-4 text-[9px] text-[#81756e] font-sans pt-2 opacity-85 select-none">
                  <span className="flex items-center gap-0.5 font-bold"><Lock className="w-2.5 h-2.5" /> Encriptación SSL 256 bits</span>
                  <span>•</span>
                  <span>Sin Cargos</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex items-center space-x-2 font-sans text-xs uppercase tracking-wider">
          <li>
            <button
              onClick={() => setActiveTab('home')}
              className="text-[#4f453f] hover:text-[#26170c] cursor-pointer focus:outline-none"
            >
              Inicio
            </button>
          </li>
          <li className="text-[#81756e]/50">/</li>
          <li className="font-bold text-[#26170c]">Carrito</li>
        </ol>
      </nav>

      {/* Title */}
      <div className="border-b border-[#d2c4bc]/20 pb-4 mb-8">
        <h1 className="font-serif text-3xl md:text-5xl text-[#26170c] tracking-tight">
          Carrito de Compra
        </h1>
        <p className="font-sans text-xs text-[#81756e] mt-1">
          Verifique sus selecciones rituales antes de proceder con el pedido para recogida.
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-24 bg-[#fcf9f8] border border-dashed border-[#d2c4bc]/50 rounded-lg max-w-xl mx-auto">
          <ShoppingBag className="w-12 h-12 text-[#d2c4bc] mx-auto mb-4 stroke-[1]" />
          <h3 className="font-serif text-xl text-[#26170c] mb-2">Su carrito está vacío</h3>
          <p className="font-sans text-xs text-[#4f453f] mb-8 max-w-xs mx-auto">
            Añada un café de especialidad personalizado o nuestras delicias artesanales para comenzar el día.
          </p>
          <button
            onClick={() => setActiveTab('menu')}
            className="bg-[#26170c] text-[#fcf9f8] font-sans font-bold text-xs uppercase tracking-widest px-8 py-4 hover:bg-[#3e2b0e] transition-all cursor-pointer"
          >
            Explorar Menú
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Left Side Cart Items List */}
          <div className="lg:col-span-7 space-y-6">
            <div className="border-b border-[#d2c4bc]/30 pb-4 flex justify-between items-center">
              <span className="font-sans text-xs font-bold text-[#26170c] uppercase tracking-wider">
                Productos ({cartItems.reduce((a, b) => a + b.quantity, 0)})
              </span>
              <button
                onClick={onClearCart}
                className="font-sans text-xs text-[#81756e] hover:text-[#26170c] underline cursor-pointer focus:outline-none"
              >
                Vaciar Carrito
              </button>
            </div>

            <div className="divide-y divide-[#d2c4bc]/20">
              {cartItems.map((item) => (
                <div key={item.id} className="py-6 flex gap-4 first:pt-0 last:pb-0 text-left">
                  <div className="w-20 h-20 md:w-24 md:h-24 overflow-hidden bg-[#e5e2e1] flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-4 items-start">
                        <h3 className="font-serif text-base md:text-lg text-[#26170c] leading-tight font-semibold">
                          {item.name}
                        </h3>
                        <p className="font-mono text-sm font-semibold text-[#26170c]">
                          ${(item.totalUnitPrice * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <p className="font-sans text-xs text-[#4f453f] mt-1 leading-relaxed max-w-sm">
                        {item.descriptionSnippet}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Selectors */}
                      <div className="flex items-center border border-[#d2c4bc]/50 bg-[#f6f3f2]/30 px-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 flex items-center justify-center text-[#4f453f] hover:text-[#26170c] cursor-pointer focus:outline-none"
                          aria-label="Disminuir unidad"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-sans text-xs text-[#26170c] font-bold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#4f453f] hover:text-[#26170c] cursor-pointer focus:outline-none"
                          aria-label="Aumentar unidad"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#81756e] hover:text-[#c44949] p-2 transition-colors cursor-pointer focus:outline-none"
                        title="Eliminar producto"
                      >
                        <Trash2 className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recommended Cross-Sell / Upsell Area at bottom left */}
            {recommendedItems.length > 0 && (
              <div className="pt-8 border-t border-[#d2c4bc]/30">
                <h3 className="font-serif text-lg text-[#26170c] mb-1">
                  Acompañamientos Recomendados
                </h3>
                <p className="font-sans text-xs text-[#81756e] mb-6">
                  Completa tu ritual de café con estas opciones seleccionadas de nuestro menú artesanal.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {recommendedItems.map((prod) => (
                    <div
                      key={prod.id}
                      className="bg-[#fcf9f8] p-3 border border-[#d2c4bc]/30 relative group flex flex-col justify-between"
                    >
                      <div className="aspect-square bg-[#e5e2e1] overflow-hidden mb-3">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                      </div>
                      <div className="text-center">
                        <span className="block text-[8px] uppercase tracking-widest text-[#81756e] font-sans font-bold mb-1 truncate">
                          {prod.category}
                        </span>
                        <h4 className="font-sans text-xs font-bold text-[#26170c] truncate" title={prod.name}>
                          {prod.name}
                        </h4>
                        <p className="font-mono text-[11px] text-[#4f453f] mt-0.5">${prod.price.toFixed(2)}</p>
                        
                        <button
                          onClick={() => onAddUpsellItem(prod.id, prod.name, prod.price, prod.image)}
                          className="mt-3 w-full bg-[#26170c] text-[#fcf9f8] text-[9px] uppercase tracking-widest font-bold py-2 hover:bg-[#3e2b0e] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer focus:outline-none"
                        >
                          Añadir
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Checkout & Order Summary Card */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-32">
            <div className="bg-[#fcf9f8] p-6 border border-[#d2c4bc]/35">
              <h3 className="font-serif text-xl text-[#26170c] mb-4 pb-3 border-b border-[#d2c4bc]/20">
                Resumen de Orden
              </h3>

              {/* Subtotal line (Promo code form has been completely removed) */}
              <div className="space-y-3 font-sans text-xs text-[#4f453f] mb-6">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono">${subtotal.toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between">
                  <span>Recogida en Sucursal:</span>
                  <span className="text-[#5e604d] font-bold uppercase text-[11px] tracking-wider">¡Gratis!</span>
                </div>
                <p className="text-[10px] text-[#81756e] italic mt-1 leading-relaxed">
                  * Haz tu pedido en línea y tu café artesanal de especialidad estará listo para recoger sin colas en tu sucursal favorita.
                </p>
              </div>

              <div className="flex justify-between items-baseline pt-4 border-t border-[#d2c4bc]/40 mb-6">
                <span className="font-serif text-base text-[#26170c] font-bold">Total del Pedido:</span>
                <span className="font-serif text-2xl md:text-3xl text-[#26170c] font-bold font-mono">
                  ${totalCost.toFixed(2)} <span className="text-xs uppercase font-sans text-[#4f453f]">USD</span>
                </span>
              </div>

              {/* Secure Checkout Form fields */}
              <form onSubmit={handleCheckoutSubmit} className="space-y-5 pt-4 border-t border-[#d2c4bc]/20">
                <h4 className="font-sans text-[10px] font-bold text-[#81756e] uppercase tracking-widest">
                  Datos de Recogida en Sucursal
                </h4>

                <div>
                  <label htmlFor="checkout-name" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1">Nombre Completo *</label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Ramos"
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/70 rounded px-3 py-2 text-xs font-sans text-[#26170c] focus:outline-[#26170c]"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1">Teléfono Móvil *</label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+34 600 000 000"
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/70 rounded px-3 py-2 text-xs font-sans text-[#26170c] focus:outline-[#26170c]"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-sucursal" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1">Sucursal Elegida *</label>
                  <select
                    id="checkout-sucursal"
                    required
                    value={sucursal}
                    onChange={(e) => setSucursal(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/70 rounded px-3 py-2 text-xs font-sans text-[#26170c] focus:outline-[#26170c]"
                  >
                    <option value="The Quiet Ritual - Centro (Calle de la Calma 12)">The Quiet Ritual - Centro (Calle de la Calma 12, Madrid)</option>
                    <option value="The Quiet Ritual - Retiro (Calle del Silencio 5)">The Quiet Ritual - Retiro (Calle del Silencio 5, Madrid)</option>
                    <option value="The Quiet Ritual - Justicia (Paseo de la Armonía 18)">The Quiet Ritual - Justicia (Paseo de la Armonía 18, Madrid)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="checkout-time" className="block text-[10px] uppercase font-sans tracking-wide text-[#4f453f] mb-1">Hora de llegada estimada</label>
                  <select
                    id="checkout-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/70 rounded px-3 py-2 text-xs font-sans text-[#26170c] focus:outline-[#26170c]"
                  >
                    <option value="Lo antes posible">Lo antes posible (Listo en 10-15 min)</option>
                    <option value="En 20 minutos">En 20 minutos</option>
                    <option value="En 40 minutos">En 40 minutos</option>
                    <option value="En 1 hora">En 1 hora</option>
                    <option value="En 2 horas">En 2 horas</option>
                  </select>
                </div>

                {/* PAYMENT METHOD SECTION */}
                <div className="space-y-4 pt-5 border-t border-[#d2c4bc]/40">
                  <div className="flex items-center justify-between">
                    <h4 className="font-sans text-[10px] font-bold text-[#81756e] uppercase tracking-widest">
                      Método de Pago Obligatorio
                    </h4>
                    <span className="text-[9px] text-[#5e604d] font-sans font-bold flex items-center gap-1 select-none">
                      <Lock className="w-3 h-3" /> Pago Seguro SSL
                    </span>
                  </div>

                  {!isPaymentSaved ? (
                    <div className="bg-[#fcf9f8] border border-dashed border-[#d2c4bc] p-4 text-center rounded">
                      <p className="text-[11px] font-sans text-[#a72a2a] font-medium mb-3 flex items-center justify-center gap-1">
                        <AlertCircle className="w-4 h-4 text-[#a72a2a]" /> Falta ingresar método de pago
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setModalError('');
                          setIsPaymentModalOpen(true);
                        }}
                        className="w-full bg-[#26170c] text-white hover:bg-[#3e2b0e] hover:scale-[1.01] active:scale-[0.99] font-sans font-bold text-xs uppercase tracking-widest py-3 transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <CreditCard className="w-4 h-4" /> Ingresar datos de pago
                      </button>
                    </div>
                  ) : (
                    <div className="bg-[#fcf9f8] border border-[#5e604d] p-4 rounded flex items-center justify-between relative overflow-hidden">
                      <div className="absolute right-0 bottom-0 opacity-5 font-sans text-5xl font-black select-none pointer-events-none">☕</div>
                      <div className="flex items-center gap-3">
                        <div className="bg-[#5e604d] p-2 text-[#fcf9f8] rounded">
                          <Check className="w-4 h-4 flex-shrink-0" />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-widest font-bold text-[#4f453f]">Método de Pago</p>
                          <p className="text-xs font-mono text-[#26170c] font-semibold mt-0.5">
                            {getCardType()} •••• {cardNumber ? cardNumber.replace(/\s+/g, '').slice(-4) : '••••'}
                          </p>
                          <p className="text-[10px] text-[#81756e] font-sans">
                            {cardholderName.toUpperCase()}
                          </p>
                        </div>
                      </div>
                      
                      <button
                        type="button"
                        onClick={() => {
                          setModalError('');
                          setIsPaymentModalOpen(true);
                        }}
                        className="text-[10px] uppercase font-bold tracking-widest text-[#26170c] underline hover:text-[#5e604d] cursor-pointer"
                      >
                        Editar
                      </button>
                    </div>
                  )}

                  {paymentError && (
                    <div className="p-3 bg-red-50/50 border border-red-200 text-[#a72a2a] rounded text-[10px] font-sans leading-relaxed">
                      ⚠️ {paymentError}
                    </div>
                  )}
                </div>

                {/* Final Proceed Button (Realizar Pedido) */}
                <button
                  type="submit"
                  disabled={isCheckingOut || !isFormValid}
                  className="w-full bg-[#26170c] text-[#fcf9f8] font-sans font-bold text-xs uppercase tracking-widest py-4 mt-2 hover:bg-[#3e2b0e] disabled:bg-[#d2c4bc] disabled:text-[#81756e] disabled:cursor-not-allowed transition-all duration-300 cursor-pointer text-center select-none shadow hover:shadow-md flex items-center justify-center gap-2"
                >
                  {isCheckingOut ? (
                    <span className="flex items-center gap-2">
                       Generando Orden de Recogida...
                    </span>
                  ) : !name.trim() || !phone.trim() ? (
                    <span className="flex items-center gap-2">
                      Faltan Datos de Recogida
                    </span>
                  ) : !isPaymentSaved || !isPaymentValid ? (
                    <span className="flex items-center gap-2">
                      Ingresar Método de Pago
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Realizar Pedido <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </button>
              </form>

              <div className="flex gap-2 mt-4 items-center justify-center text-[10px] text-[#4f453f]/80 font-sans">
                <span>🔒 Compra 100% Protegida</span>
                <span>•</span>
                <span>☕ Recogida Express sin Colas</span>
              </div>
            </div>
          </div>
          
        </div>
      )}
    </div>
  );
}
