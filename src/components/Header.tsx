/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShoppingBag, User } from 'lucide-react';

interface HeaderProps {
  activeTab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin' | 'story';
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin' | 'story') => void;
  cartCount: number;
  user?: { name: string; email: string; isAdmin?: boolean } | null;
}

export default function Header({ activeTab, setActiveTab, cartCount, user }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fcf9f8]/95 backdrop-blur-md border-b border-[#d2c4bc]/30 transition-all duration-300">
      <nav className="flex justify-between items-center px-4 md:px-16 h-20 w-full max-w-7xl mx-auto">
        <button
          onClick={() => setActiveTab('home')}
          className="font-serif text-2xl md:text-4xl text-[#26170c] tracking-tighter hover:opacity-90 cursor-pointer focus:outline-none"
        >
          The Quiet Ritual
        </button>

        <div className="hidden md:flex space-x-12 items-center h-full">
          <button
            onClick={() => setActiveTab('home')}
            className={`font-sans tracking-widest text-[#26170c] text-xs uppercase transition-all duration-300 py-1 cursor-pointer focus:outline-none ${
              activeTab === 'home'
                ? 'font-bold border-b-2 border-[#26170c]'
                : 'text-[#4f453f] hover:text-[#26170c] font-medium'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`font-sans tracking-widest text-[#26170c] text-xs uppercase transition-all duration-300 py-1 cursor-pointer focus:outline-none ${
              activeTab === 'menu'
                ? 'font-bold border-b-2 border-[#26170c]'
                : 'text-[#4f453f] hover:text-[#26170c] font-medium'
            }`}
          >
            Menu
          </button>
          <button
            id="header-nav-story"
            onClick={() => setActiveTab('story')}
            className={`font-sans tracking-widest text-[#26170c] text-xs uppercase transition-all duration-300 py-1 cursor-pointer focus:outline-none ${
              activeTab === 'story'
                ? 'font-bold border-b-2 border-[#26170c]'
                : 'text-[#4f453f] hover:text-[#26170c] font-medium'
            }`}
          >
            Our Story
          </button>
        </div>

        <div className="flex items-center space-x-6">
          <button
            onClick={() => setActiveTab('cart')}
            className={`text-[#26170c] hover:opacity-80 transition-all cursor-pointer relative focus:outline-none ${
              activeTab === 'cart' ? 'text-[#81756e]' : ''
            }`}
            aria-label="Carrito"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#26170c] text-[#fcf9f8] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('login')}
            className={`text-[#26170c] hover:opacity-80 transition-all cursor-pointer focus:outline-none relative ${
              activeTab === 'login' ? 'text-[#81756e]' : ''
            }`}
            aria-label="Perfil"
          >
            <User className="w-5 h-5 stroke-[1.5]" />
            {user && (
              <span className="absolute -bottom-0.5 -right-0.5 bg-[#5e604d] w-2 h-2 rounded-full border border-[#fcf9f8]" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
