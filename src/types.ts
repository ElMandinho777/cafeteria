/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: 'Bebidas' | 'Comida' | 'Temporada' | 'Cafés Calientes' | 'Cafés Fríos' | 'Frappés' | 'Tés e Infusiones' | 'Panadería' | 'Postres' | 'Bebidas de Temporada' | string;
  subcategory?: 'Espresso' | 'Latte' | 'Cappuccino' | 'Cold Brew' | 'Frappé' | 'Té' | 'Panadería' | 'Postre' | string;
  origin?: string;
  roast?: string;
  bodyDetail?: string;
  aromaDetail?: string;
  customizable?: boolean;
  active?: boolean;
}

export interface CartItem {
  id: string; // unique cart instance id
  productId: string;
  name: string;
  image: string;
  descriptionSnippet: string; // e.g., "Mediano, Avena, Caliente, Canela"
  basePrice: number;
  totalUnitPrice: number; // basePrice + cost of extras
  quantity: number;
  
  // Customization choices
  size: 'Chico' | 'Mediano' | 'Grande';
  milk: 'Entera' | 'Deslactosada' | 'Almendra' | 'Avena' | 'N/A';
  temp: 'Caliente' | 'Frío' | 'N/A';
  intensity: number; // 1 for Suave, 2 for Normal, 3 for Extra shot
  extras: string[]; // e.g. ['Crema batida', 'Caramelo', 'Canela']
}

export interface Review {
  id: string;
  rating: number;
  text: string;
  author: string;
  role: string;
}
