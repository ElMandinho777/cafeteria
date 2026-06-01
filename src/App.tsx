/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import CustomizerView from './components/CustomizerView';
import CartView from './components/CartView';
import LoginView from './components/LoginView';
import AdminDashboardView from './components/AdminDashboardView';
import StoryView from './components/StoryView';
import { Product, CartItem } from './types';
import { ALL_PRODUCTS, INITIAL_CART_ITEMS } from './data';
import { AnimatePresence, motion } from 'motion/react';

interface UserData {
  email: string;
  name: string;
  tier: string;
  points: number;
  joinedDate: string;
  isAdmin?: boolean;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin' | 'story'>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>(() => ALL_PRODUCTS);
  const [categories, setCategories] = useState<string[]>(() => [
    'Cafés Calientes',
    'Cafés Fríos',
    'Frappés',
    'Tés e Infusiones',
    'Panadería',
    'Postres',
    'Bebidas de Temporada',
  ]);
  const [cafeInfo, setCafeInfo] = useState({
    name: 'The Quiet Ritual',
    description: 'Elevando los momentos cotidianos a través del arte del café de especialidad y rituales de calma con intención.',
    status: 'Abierto' as 'Abierto' | 'Cerrado',
    announcement: 'Disfruta de recogida express sin colas gratuita en todas nuestras sedes.',
    address: 'Calle de la Calma 12, Madrid',
    phone: '+34 912 345 678',
    schedule: 'Abierto de Lunes a Domingo - 7:00 AM a 9:00 PM',
  });
  
  // Real active user state for state persistence
  const [user, setUser] = useState<UserData | null>(null);

  const handleAddCategory = (newCat: string) => {
    setCategories((prev) => [...prev, newCat]);
  };

  const handleEditCategory = (oldCat: string, newCat: string) => {
    setCategories((prev) => prev.map((c) => (c === oldCat ? newCat : c)));
    setProducts((prev) =>
      prev.map((p) => (p.category === oldCat ? { ...p, category: newCat } : p))
    );
  };

  const handleDeleteCategory = (catToDelete: string) => {
    setCategories((prev) => {
      const remaining = prev.filter((c) => c !== catToDelete);
      const fallbackCat = remaining[0] || 'Otros';
      setProducts((prevProds) =>
        prevProds.map((p) =>
          p.category === catToDelete ? { ...p, category: fallbackCat } : p
        )
      );
      return remaining;
    });
  };

  // Exclusive admin session lock: redirects administrator users back if they try to access public views
  useEffect(() => {
    if (user?.isAdmin && activeTab !== 'admin') {
      setActiveTab('admin');
    }
  }, [user, activeTab]);

  const handleLogin = (email: string, name: string, isAdmin?: boolean) => {
    setUser({
      email,
      name,
      tier: isAdmin ? 'Staff Barista Elite' : 'Ritual Oro',
      points: isAdmin ? 9999 : 240,
      joinedDate: new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }),
      isAdmin,
    });
    if (isAdmin) {
      setActiveTab('admin');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('home');
  };

  const handleAddProduct = (newProd: Product) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  const handleEditProduct = (updatedProd: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProd.id ? updatedProd : p))
    );
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };
  
  // Real active state initialized with mock items from screenshot to increase realism
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleAddCartItem = (newItem: CartItem) => {
    setCartItems((prevItems) => {
      // If exactly identical custom item already exists, increment quantity
      const existingIndex = prevItems.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.size === newItem.size &&
          item.milk === newItem.milk &&
          item.temp === newItem.temp &&
          item.intensity === newItem.intensity &&
          JSON.stringify(item.extras.sort()) === JSON.stringify(newItem.extras.sort())
      );

      if (existingIndex > -1) {
        const copy = [...prevItems];
        copy[existingIndex].quantity += 1;
        return copy;
      }
      return [...prevItems, newItem];
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Cross sell items addition
  const handleAddUpsellItem = (id: string, name: string, price: number, image: string) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.productId === id);
      if (existing) {
        return prevItems.map((item) =>
          item.productId === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      const freshItem: CartItem = {
        id: `upsell-${id}-${Date.now()}`,
        productId: id,
        name,
        image,
        descriptionSnippet: 'Accesorios / Acompañamientos premium',
        basePrice: price,
        totalUnitPrice: price,
        quantity: 1,
        size: 'Mediano' as const,
        milk: 'N/A' as const,
        temp: 'N/A' as const,
        intensity: 2,
        extras: [],
      };
      return [...prevItems, freshItem];
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, current) => acc + current.quantity, 0);

  return (
    <div className="font-sans antialiased text-[#1c1b1b] min-h-screen bg-[#fcf9f8] flex flex-col justify-between">
      {/* Dynamic Header */}
      {activeTab !== 'admin' && (
        <Header
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          cartCount={totalCartCount}
          user={user}
        />
      )}

      {/* Elegant Main Content space with fading motion animation transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <HomeView
                setActiveTab={setActiveTab}
                onSelectProduct={handleSelectProduct}
                products={products}
              />
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <MenuView
                setActiveTab={setActiveTab}
                onSelectProduct={handleSelectProduct}
                cartCount={totalCartCount}
                onAddCartItem={handleAddCartItem}
                products={products}
                categories={categories}
              />
            </motion.div>
          )}

          {activeTab === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <StoryView setActiveTab={setActiveTab} />
            </motion.div>
          )}

          {activeTab === 'customizer' && (
            <motion.div
              key="customizer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <CustomizerView
                selectedProduct={selectedProduct}
                onAddCartItem={handleAddCartItem}
                setActiveTab={setActiveTab}
                onSelectProduct={handleSelectProduct}
                products={products}
              />
            </motion.div>
          )}

          {activeTab === 'cart' && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <CartView
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onAddUpsellItem={handleAddUpsellItem}
                onClearCart={handleClearCart}
                setActiveTab={setActiveTab}
                products={products}
              />
            </motion.div>
          )}

          {activeTab === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <LoginView
                user={user}
                onLogin={handleLogin}
                onLogout={handleLogout}
                setActiveTab={setActiveTab}
              />
            </motion.div>
          )}

          {activeTab === 'admin' && user?.isAdmin && (
            <motion.div
              key="admin"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AdminDashboardView
                products={products}
                onAddProduct={handleAddProduct}
                onEditProduct={handleEditProduct}
                onDeleteProduct={handleDeleteProduct}
                setActiveTab={setActiveTab}
                onLogout={handleLogout}
                cafeInfo={cafeInfo}
                setCafeInfo={setCafeInfo}
                categories={categories}
                onAddCategory={handleAddCategory}
                onEditCategory={handleEditCategory}
                onDeleteCategory={handleDeleteCategory}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      {activeTab !== 'admin' && <Footer setActiveTab={setActiveTab} />}
    </div>
  );
}
