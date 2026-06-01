/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  Filter, 
  LayoutDashboard, 
  Receipt, 
  BarChart3, 
  Settings, 
  LogOut, 
  Check, 
  X, 
  Coffee, 
  Eye, 
  EyeOff,
  Sliders,
  Store,
  MapPin,
  Clock,
  Phone,
  AlertCircle,
  TrendingDown,
  TrendingUp,
  Award,
  Calendar,
  Layers,
  Tag
} from 'lucide-react';
import { Product } from '../types';

interface CafeInfo {
  name: string;
  description: string;
  status: 'Abierto' | 'Cerrado';
  announcement: string;
  address: string;
  phone: string;
  schedule: string;
}

interface AdminDashboardViewProps {
  products: Product[];
  onAddProduct: (prod: Product) => void;
  onEditProduct: (prod: Product) => void;
  onDeleteProduct: (id: string) => void;
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin') => void;
  onLogout: () => void;
  cafeInfo: CafeInfo;
  setCafeInfo: (info: CafeInfo) => void;
  categories: string[];
  onAddCategory: (name: string) => void;
  onEditCategory: (oldName: string, newName: string) => void;
  onDeleteCategory: (name: string) => void;
}

export default function AdminDashboardView({
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  setActiveTab,
  onLogout,
  cafeInfo,
  setCafeInfo,
  categories: standardCategories,
  onAddCategory,
  onEditCategory,
  onDeleteCategory,
}: AdminDashboardViewProps) {
  // Navigation tabs inside the Admin Panel
  const [adminTab, setAdminTab] = useState<'inventory' | 'dashboard' | 'orders' | 'analytics' | 'cafe_info' | 'categories'>('inventory');

  // Search and filter state for product inventory
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Form overlay modal drawer state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form fields state
  const [fileName, setFileName] = useState(''); // Simulated image file selection
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formPrice, setFormPrice] = useState<number>(0);
  const [formCategory, setFormCategory] = useState<string>('Cafés Calientes');
  const [formSubcategory, setFormSubcategory] = useState<string>('Latte');
  const [formOrigin, setFormOrigin] = useState('');
  const [formRoast, setFormRoast] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formActive, setFormActive] = useState(true);
  
  // Customization checkboxes
  const [allowMilk, setAllowMilk] = useState(true);
  const [allowEspresso, setAllowEspresso] = useState(true);
  const [allowSyrups, setAllowSyrups] = useState(true);

  // Mock Orders state for visual realism in Orders Tab
  const [orders, setOrders] = useState([
    { id: 'ORD-8942', customer: 'Sofía Torres', items: '1x Velvet Latte Mediano, 1x Butter Croissants', total: 10.00, status: 'Preparando', time: 'Hace 5 min' },
    { id: 'ORD-8941', customer: 'Mateo Ruíz', items: '2x Signature Cold Brew Grande, 1x Trufas Rituales', total: 24.00, status: 'Listo para Entrega', time: 'Hace 12 min' },
    { id: 'ORD-8940', customer: 'Elena Ramos', items: '1x Pumpkin Spice Ritual Chico (Leche Almendra)', total: 6.75, status: 'Entregado', time: 'Hace 28 min' },
    { id: 'ORD-8939', customer: 'Carlos Vega', items: '1x Espresso Ritual, 1x Cheesecake de Espresso Origen', total: 11.00, status: 'Entregado', time: 'Hace 45 min' },
  ]);

  // Toast simple feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Custom confirmation and alert dialogue states to bypass blocked window.confirm in sandbox iframes
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type: 'danger' | 'info' | 'warning';
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    type: 'info'
  });

  const [alertDialog, setAlertDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
  }>({
    isOpen: false,
    title: '',
    message: '',
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryName, setEditingCategoryName] = useState<string | null>(null);
  const [editingCategoryValue, setEditingCategoryValue] = useState<string>('');

  // Get dynamic unique categories
  const categoriesList = useMemo(() => {
    const list = new Set(products.map(p => p.category));
    return ['all', ...Array.from(list)];
  }, [products]);

  // Filtered products list
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (p.origin && p.origin.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchCategory = categoryFilter === 'all' || p.category === categoryFilter;
      return matchSearch && matchCategory;
    });
  }, [products, searchTerm, categoryFilter]);

  // Pagination simulation
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Trigger modal for creating a new product
  const handleOpenCreateModal = () => {
    setEditingProduct(null);
    setFormName('');
    setFormDescription('');
    setFormPrice(4.50);
    setFormCategory('Cafés Calientes');
    setFormSubcategory('Latte');
    setFormOrigin('Oaxaca, MX');
    setFormRoast('Medio');
    setFileName('');
    // Use an attractive default coffee unsplash image if none provided
    setFormImage('https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600');
    setAllowMilk(true);
    setAllowEspresso(true);
    setAllowSyrups(true);
    setFormActive(true);
    setIsModalOpen(true);
  };

  // Trigger modal for editing a product
  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormDescription(p.description);
    setFormPrice(p.price);
    setFormCategory(p.category);
    setFormSubcategory(p.subcategory || 'Latte');
    setFormOrigin(p.origin || '');
    setFormRoast(p.roast || '');
    setFormImage(p.image);
    setFileName('');
    setAllowMilk(p.customizable !== false);
    setAllowEspresso(p.customizable !== false);
    setAllowSyrups(p.customizable !== false);
    setFormActive(p.active !== false);
    setIsModalOpen(true);
  };

  // Submit product form
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) {
      alert('Por favor ingrese un nombre de producto.');
      return;
    }
    if (formPrice <= 0) {
      alert('Por favor ingrese un precio mayor a 0.');
      return;
    }

    const compiledProduct: Product = {
      id: editingProduct ? editingProduct.id : `prod-dynamic-${Date.now()}`,
      name: formName,
      price: Number(formPrice),
      image: formImage || 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=600',
      description: formDescription,
      category: formCategory as any,
      subcategory: formSubcategory as any,
      origin: formOrigin || undefined,
      roast: formRoast || undefined,
      customizable: allowMilk || allowEspresso || allowSyrups,
      active: formActive,
    };

    if (editingProduct) {
      onEditProduct(compiledProduct);
      showToast('¡Producto actualizado con éxito!');
    } else {
      onAddProduct(compiledProduct);
      showToast('¡Nuevo producto gastronómico creado!');
    }

    setIsModalOpen(false);
  };

  // Toggle order status in simulated Orders tab
  const handleToggleOrderStatus = (orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const nextStatus = o.status === 'Preparando' ? 'Listo para Entrega' : o.status === 'Listo para Entrega' ? 'Entregado' : 'Preparando';
        return { ...o, status: nextStatus };
      }
      return o;
    }));
    showToast(`Estado del pedido ${orderId} actualizado.`);
  };

  // Analytics helper stats
  const totalStockCount = products.length;
  const coffeeCategoriesCount = products.filter(p => p.category.includes('Café') || p.category.includes('Bebida') || p.category.includes('Frappé')).length;
  const foodsCategoriesCount = products.filter(p => p.category.includes('Panadería') || p.category.includes('Postre') || p.category.includes('Comida')).length;

  return (
    <div id="admin-dashboard-container" className="pt-0 min-h-screen bg-[#fcf9f8] text-[#1c1b1b] flex flex-col md:flex-row relative">
      
      {/* Dynamic Toast simple feedback banner */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#26170c] text-[#fcf9f8] px-5 py-4 rounded-xl border border-[#d2c4bc]/40 shadow-xl flex items-center gap-3 animate-slide-in">
          <Check className="w-5 h-5 text-emerald-400 stroke-[3]" />
          <span className="font-sans text-xs uppercase tracking-widest font-bold">{toastMessage}</span>
        </div>
      )}

      {/* 2. SIDEBAR - Based on authentic luxury layout */}
      <aside className="w-full md:w-64 bg-[#f6f3f2] border-b md:border-b-0 md:border-r border-[#d2c4bc]/30 flex flex-col py-8 px-4 space-y-7 z-30 md:fixed md:left-0 md:top-0 md:h-screen">
        
        {/* Brand Header */}
        <div className="px-3">
          <h1 className="font-serif text-xl sm:text-2xl text-[#26170c] tracking-tight font-bold">Admin Panel</h1>
          <p className="font-sans text-[10px] uppercase tracking-widest text-[#81756e] font-bold mt-1">Coffee Manager</p>
        </div>

        {/* Navigation Actions */}
        <nav className="flex-grow flex flex-row md:flex-col overflow-x-auto md:overflow-x-visible space-x-2 md:space-x-0 md:space-y-1.5 py-2 md:py-0">
          <button
            onClick={() => setAdminTab('inventory')}
            className={`flex items-center space-x-3 rounded-full px-4 py-3 text-xs uppercase tracking-widest font-bold font-sans transition-all w-full text-left whitespace-nowrap cursor-pointer focus:outline-none ${
              adminTab === 'inventory'
                ? 'bg-[#26170c] text-[#fcf9f8] shadow-sm'
                : 'text-[#4f453f] hover:bg-[#eae7e7]'
            }`}
          >
            <Sliders className="w-4 h-4 flex-shrink-0" />
            <span>Inventario</span>
          </button>

          <button
            onClick={() => setAdminTab('categories')}
            className={`flex items-center space-x-3 rounded-full px-4 py-3 text-xs uppercase tracking-widest font-bold font-sans transition-all w-full text-left whitespace-nowrap cursor-pointer focus:outline-none ${
              adminTab === 'categories'
                ? 'bg-[#26170c] text-[#fcf9f8] shadow-sm'
                : 'text-[#4f453f] hover:bg-[#eae7e7]'
            }`}
          >
            <Layers className="w-4 h-4 flex-shrink-0" />
            <span>Categorías</span>
          </button>

          <button
            onClick={() => setAdminTab('dashboard')}
            className={`flex items-center space-x-3 rounded-full px-4 py-3 text-xs uppercase tracking-widest font-bold font-sans transition-all w-full text-left whitespace-nowrap cursor-pointer focus:outline-none ${
              adminTab === 'dashboard'
                ? 'bg-[#26170c] text-[#fcf9f8] shadow-sm'
                : 'text-[#4f453f] hover:bg-[#eae7e7]'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
            <span>Resumen</span>
          </button>

          <button
            onClick={() => setAdminTab('orders')}
            className={`flex items-center space-x-3 rounded-full px-4 py-3 text-xs uppercase tracking-widest font-bold font-sans transition-all w-full text-left whitespace-nowrap cursor-pointer focus:outline-none ${
              adminTab === 'orders'
                ? 'bg-[#26170c] text-[#fcf9f8] shadow-sm'
                : 'text-[#4f453f] hover:bg-[#eae7e7]'
            }`}
          >
            <Receipt className="w-4 h-4 flex-shrink-0" />
            <span>Pedidos</span>
          </button>

          <button
            onClick={() => setAdminTab('analytics')}
            className={`flex items-center space-x-3 rounded-full px-4 py-3 text-xs uppercase tracking-widest font-bold font-sans transition-all w-full text-left whitespace-nowrap cursor-pointer focus:outline-none ${
              adminTab === 'analytics'
                ? 'bg-[#26170c] text-[#fcf9f8] shadow-sm'
                : 'text-[#4f453f] hover:bg-[#eae7e7]'
            }`}
          >
            <BarChart3 className="w-4 h-4 flex-shrink-0" />
            <span>Métricas</span>
          </button>

          <button
            onClick={() => setAdminTab('cafe_info')}
            className={`flex items-center space-x-3 rounded-full px-4 py-3 text-xs uppercase tracking-widest font-bold font-sans transition-all w-full text-left whitespace-nowrap cursor-pointer focus:outline-none ${
              adminTab === 'cafe_info'
                ? 'bg-[#26170c] text-[#fcf9f8] shadow-sm'
                : 'text-[#4f453f] hover:bg-[#eae7e7]'
            }`}
          >
            <Store className="w-4 h-4 flex-shrink-0" />
            <span>Info Operativa</span>
          </button>
        </nav>

        {/* Sidebar Footer Control & Profile */}
        <div className="pt-4 border-t border-[#d2c4bc]/40 space-y-4">
          
          {/* Quick Create Button in Sidebar */}
          <button
            onClick={handleOpenCreateModal}
            className="w-full bg-[#5e604d] text-white hover:bg-[#474836] py-3.5 px-4 rounded-xl font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer focus:outline-none"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Producto</span>
          </button>

          {/* Core Logout */}
          <div className="space-y-1">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-[#4f453f] hover:text-[#ba1a1a] text-xs font-bold font-sans uppercase tracking-wider transition-colors cursor-pointer focus:outline-none"
            >
              <LogOut className="w-4 h-4 text-[#81756e]" />
              <span>Cerrar Sesión</span>
            </button>
          </div>

          {/* Alex Rivera Admin Profile Headshot */}
          <div className="flex items-center p-3 rounded-xl bg-white/60 border border-[#d2c4bc]/20 select-none">
            <img 
              alt="Alex Rivera" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAveD7l2jh4YykY5XVoHu_xSq-bwiBxMeTtyYCrrGp3k1tG-iPBndiO3N5pgZU2TE0IslSz75Gjxw6xnFhCnjrFzbCDZBeK6KikCb6CkxnzptmLeADco-iL-tuxCaZXa5foMGtBi4lMwlER8EtoBXT1j_LT_Xkl3xNoo7GKd80hIjUJPcdIc1cLS81gXOY6BCowh_DbQ41TJPCAV0g7g0a95SUrk5suyiV0PWD9yMB1uCsXYxIxU6mz-5zlKkCk9sCF4W8H4Cpt6jI" 
              className="w-9 h-9 rounded-full object-cover mr-3 border border-[#d2c4bc]/40"
            />
            <div className="text-left overflow-hidden">
              <p className="font-sans text-xs font-bold text-[#26170c] truncate">Alex Rivera</p>
              <p className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-semibold">Lead Barista</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 3. MAIN CANVAS AREA */}
      <main className="flex-grow md:ml-64 min-h-screen px-6 md:px-12 py-10 flex flex-col justify-start">
        
        {/* Dynamic Inner Tab Header */}
        <header className="mb-8 select-none">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <nav aria-label="breadcrumb" className="mb-2">
                <ol className="flex items-center space-x-1 font-sans text-[10px] tracking-widest uppercase text-[#81756e] font-bold">
                  <li>Admin</li>
                  <li className="text-[#d2c4bc]">/</li>
                  <li className="text-[#26170c] font-black">
                    {adminTab === 'inventory' && 'Gestión de Inventario'}
                    {adminTab === 'dashboard' && 'Resumen Operativo'}
                    {adminTab === 'orders' && 'Pedidos Activos'}
                    {adminTab === 'analytics' && 'Métricas del Café'}
                    {adminTab === 'cafe_info' && 'Información de Cafetería'}
                  </li>
                </ol>
              </nav>
              <h1 className="font-serif text-3xl md:text-4xl text-[#26170c] font-bold tracking-tight">
                {adminTab === 'inventory' && 'Gestión de Inventario'}
                {adminTab === 'dashboard' && 'Resumen del Negocio'}
                {adminTab === 'orders' && 'Pedidos de la Barra'}
                {adminTab === 'analytics' && 'Análisis de Barista'}
                {adminTab === 'cafe_info' && 'Información de la Boutique'}
              </h1>
            </div>

            {/* General state of cafe indicator */}
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${cafeInfo.status === 'Abierto' ? 'bg-emerald-500 animate-pulse' : 'bg-red-400'}`} />
              <span className="font-sans text-xs uppercase tracking-widest font-black text-[#26170c]">
                Café: {cafeInfo.status}
              </span>
            </div>
          </div>
        </header>

        {/* ======================= TAB: INVENTORY ======================= */}
        {adminTab === 'inventory' && (
          <section className="space-y-6">
            
            {/* SEARCH AND FILTERS PANEL */}
            <div className="bg-[#f6f3f2] p-4.5 rounded-2xl border border-[#d2c4bc]/20 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xs">
              
              {/* Search */}
              <div className="relative w-full sm:max-w-md">
                <input
                  type="text"
                  placeholder="Buscar ritos o productos..."
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full bg-white border border-[#d2c4bc]/40 rounded-xl py-2.5 pl-10 pr-4 text-xs font-sans font-semibold text-[#26170c] placeholder-[#81756e]/50 focus:ring-1 focus:ring-[#26170c] focus:outline-none transition-all"
                />
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#81756e]" />
              </div>

              {/* Category selector */}
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <Filter className="w-4 h-4 text-[#81756e]" />
                <select
                  aria-label="Filtrar por categoría"
                  value={categoryFilter}
                  onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
                  className="bg-white border border-[#d2c4bc]/40 px-3.5 py-2.5 rounded-xl font-sans text-xs font-bold text-[#26170c] cursor-pointer focus:outline-none hover:border-[#26170c] transition-colors"
                >
                  <option value="all">Todas las Categorías</option>
                  {standardCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* INVENTORY TABLE PANEL */}
            <div className="bg-white border border-[#d2c4bc]/25 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#f6f3f2]/60 border-b border-[#d2c4bc]/30 uppercase tracking-widest font-sans text-[10px] font-black text-[#81756e]">
                    <tr>
                      <th className="px-5 py-4 w-1/12 text-center">Imagen</th>
                      <th className="px-6 py-4 w-4/12">Nombre / Origen</th>
                      <th className="px-6 py-4 w-3/12">Categoría</th>
                      <th className="px-6 py-4 w-2/12">Precio Base</th>
                      <th className="px-6 py-4 w-2/12 text-center">Estado</th>
                      <th className="px-6 py-4 w-1/12 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d2c4bc]/10 text-xs text-[#26170c] font-sans">
                    {paginatedProducts.length > 0 ? (
                      paginatedProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-[#f6f3f2]/30 transition-colors">
                          <td className="px-5 py-3">
                            <img
                              alt={p.name}
                              src={p.image}
                              className="w-11 h-11 rounded-lg object-cover border border-[#d2c4bc]/25 mx-auto shadow-2xs"
                            />
                          </td>
                          <td className="px-6 py-3">
                            <span className="font-serif text-[14px] font-bold text-[#26170c] block">
                              {p.name}
                            </span>
                            {p.origin && (
                              <span className="text-[10px] text-[#81756e] block font-mono mt-0.5">
                                Origen: {p.origin} {p.roast ? `(${p.roast})` : ''}
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-3">
                            <span className="inline-block px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-widest bg-[#5e604d]/10 text-[#474836] rounded-md">
                              {p.category}
                            </span>
                          </td>
                          <td className="px-6 py-3 font-mono font-bold text-sm">
                            ${p.price.toFixed(2)} USD
                          </td>
                          <td className="px-6 py-3 text-center select-none">
                            <button
                              onClick={() => {
                                onEditProduct({ ...p, active: p.active === false ? true : false });
                                showToast(`"${p.name}" se ha ${p.active === false ? 'activado' : 'desactivado'}`);
                              }}
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest cursor-pointer transition-all ${
                                p.active !== false 
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100' 
                                  : 'bg-red-50 text-red-800 border border-red-200 hover:bg-red-100'
                              }`}
                              title={p.active !== false ? "Haga clic para Desactivar" : "Haga clic para Activar"}
                            >
                              {p.active !== false ? 'Activo' : 'Inactivo'}
                            </button>
                          </td>
                          <td className="px-6 py-3">
                            <div className="flex gap-2.5 justify-end">
                              <button
                                onClick={() => handleOpenEditModal(p)}
                                className="p-2 border border-[#d2c4bc]/30 text-[#4f453f] hover:text-[#26170c] hover:bg-[#f6f3f2] rounded-lg transition-colors cursor-pointer"
                                title="Editar"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  setConfirmDialog({
                                    isOpen: true,
                                    title: 'Confirmar Eliminación',
                                    message: `¿Estás seguro de que deseas eliminar "${p.name}" permanentemente del menú?`,
                                    onConfirm: () => {
                                      onDeleteProduct(p.id);
                                      showToast('Producto eliminado del menú principal');
                                    },
                                    type: 'danger'
                                  });
                                }}
                                className="p-2 border border-red-150 text-red-750 hover:text-white hover:bg-red-600 rounded-lg transition-colors cursor-pointer"
                                title="Eliminar"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-[#81756e] italic">
                          No se encontraron productos en el inventario que coincidan con los filtros.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* PAGINATION FOOTER */}
              <div className="bg-[#f6f3f2]/30 px-6 py-4 border-t border-[#d2c4bc]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-sans text-xs text-[#81756e] font-semibold">
                  Mostrando {paginatedProducts.length} de {filteredProducts.length} productos
                </span>
                
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-2.5 py-1.5 border border-[#d2c4bc]/30 rounded text-xs hover:bg-[#eae7e7] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    Anterior
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                    <button
                      key={pg}
                      onClick={() => handlePageChange(pg)}
                      className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                        currentPage === pg
                          ? 'bg-[#26170c] text-white'
                          : 'border border-[#d2c4bc]/30 hover:bg-[#eae7e7]'
                      }`}
                    >
                      {pg}
                    </button>
                  ))}

                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-2.5 py-1.5 border border-[#d2c4bc]/30 rounded text-xs hover:bg-[#eae7e7] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            </div>

          </section>
        )}

        {/* ======================= TAB: DASHBOARD SUMMARY ======================= */}
        {adminTab === 'dashboard' && (
          <section className="space-y-8 select-none">
            
            {/* Quick stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white p-5 border border-[#d2c4bc]/25 rounded-2xl shadow-2xs space-y-3">
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#81756e] font-bold block">
                  Catálogo General
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-black text-[#26170c]">
                    {totalStockCount}
                  </span>
                  <span className="font-sans text-[10px] text-emerald-600 font-bold flex items-center">
                    <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> Activos
                  </span>
                </div>
                <p className="font-sans text-[10px] text-[#81756e]">
                  Variedades de especialidad
                </p>
              </div>

              <div className="bg-white p-5 border border-[#d2c4bc]/25 rounded-2xl shadow-2xs space-y-3">
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#81756e] font-bold block">
                  Bebidas y Cafés
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-black text-[#26170c]">
                    {coffeeCategoriesCount}
                  </span>
                  <span className="font-sans text-[10px] text-[#5e604d] font-bold">
                    86% del consumo
                  </span>
                </div>
                <p className="font-sans text-[10px] text-[#81756e]">
                  Calientes, Fríos y Tés
                </p>
              </div>

              <div className="bg-white p-5 border border-[#d2c4bc]/25 rounded-2xl shadow-2xs space-y-3">
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#81756e] font-bold block">
                  Acompañamientos
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-3xl font-black text-[#26170c]">
                    {foodsCategoriesCount}
                  </span>
                  <span className="font-sans text-[10px] text-amber-600 font-bold">
                    Hechos en casa
                  </span>
                </div>
                <p className="font-sans text-[10px] text-[#81756e]">
                  Repostería y pan del día
                </p>
              </div>

              <div className="bg-white p-5 border border-[#d2c4bc]/25 rounded-2xl shadow-2xs space-y-3">
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#81756e] font-bold block">
                  Estado Operativo
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-xl font-bold uppercase text-emerald-700">
                    {cafeInfo.status}
                  </span>
                </div>
                <p className="font-sans text-[10px] text-[#81756e]">
                  Mesa de Baristas en Marcha
                </p>
              </div>

            </div>

            {/* Quick Activity Lists split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Recent Orders snippet */}
              <div className="lg:col-span-7 bg-white border border-[#d2c4bc]/25 p-6 rounded-2xl shadow-2xs space-y-4 text-left">
                <div className="flex justify-between items-center border-b border-[#d2c4bc]/20 pb-3">
                  <h3 className="font-serif text-lg font-bold text-[#26170c]">Pedidos Recientes de la Barra</h3>
                  <button onClick={() => setAdminTab('orders')} className="font-sans text-[10px] uppercase font-bold text-[#5e604d] tracking-widest hover:underline">
                    Ver todos
                  </button>
                </div>

                <div className="space-y-3">
                  {orders.slice(0, 3).map((o) => (
                    <div key={o.id} className="flex justify-between items-center p-3 rounded-xl bg-[#f6f3f2]/30 border border-[#d2c4bc]/10">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-sans text-xs font-bold text-[#26170c]">{o.customer}</span>
                          <span className="text-[10px] text-[#81756e] font-mono">{o.id}</span>
                        </div>
                        <p className="font-sans text-[11px] text-[#4f453f] mt-1 truncate max-w-sm">{o.items}</p>
                      </div>
                      <div className="text-right flex items-center gap-3">
                        <span className="font-mono text-xs font-black text-[#26170c]">${o.total.toFixed(2)}</span>
                        <span className="px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-[#5e604d]/10 text-[#474836]">
                          {o.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Cafe info overview */}
              <div className="lg:col-span-5 bg-[#f6f3f2] border border-[#d2c4bc]/30 p-6 rounded-2xl text-left space-y-4.5">
                <h3 className="font-serif text-lg font-bold text-[#26170c] border-b border-[#d2c4bc]/30 pb-3">Resumen de la Boutique</h3>
                
                <div className="space-y-3.5 text-xs text-[#4f453f]">
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Nombre Comercial</span>
                    <p className="font-serif font-bold text-[#26170c] text-sm mt-0.5">{cafeInfo.name}</p>
                  </div>

                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Aviso Zonal</span>
                    <p className="font-sans italic text-xs mt-0.5 leading-relaxed text-[#26170c]">"{cafeInfo.announcement}"</p>
                  </div>

                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Sede</span>
                    <p className="font-sans font-bold mt-0.5 text-[#26170c]">{cafeInfo.address}</p>
                  </div>
                </div>

                <button 
                  onClick={() => setAdminTab('cafe_info')} 
                  className="w-full bg-[#26170c] text-white hover:bg-[#3e2b0e] py-2 px-4 rounded-xl font-sans text-[10px] font-black uppercase tracking-widest transition-all"
                >
                  Editar Ajustes
                </button>
              </div>

            </div>

          </section>
        )}

        {/* ======================= TAB: ORDERS PROCESSOR ======================= */}
        {adminTab === 'orders' && (
          <section className="space-y-6">
            
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex gap-3 text-left">
              <AlertCircle className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-sans text-xs font-bold text-amber-900 uppercase tracking-wider">Flujo de Barra en Tiempo Real</p>
                <p className="font-sans text-[11px] text-amber-800 leading-relaxed mt-0.5">
                  Haga clic en el estado de cada pedido para avanzar en la línea de elaboración. Al alertar "Listo para Entrega", el usuario recibe notificación de recogida.
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#d2c4bc]/25 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#f6f3f2] border-b border-[#d2c4bc]/20 uppercase tracking-widest font-sans text-[10px] font-bold text-[#81756e]">
                    <tr>
                      <th className="px-5 py-4 w-2/12">ID</th>
                      <th className="px-5 py-4 w-3/12">Usuario</th>
                      <th className="px-5 py-4 w-4/12">Ritual de Consumo</th>
                      <th className="px-5 py-4 w-1/12">Total</th>
                      <th className="px-5 py-4 w-2/12 text-right">Estado (Tap Toggles)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d2c4bc]/10 text-xs text-[#26170c] font-sans">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-[#f6f3f2]/20 transition-all">
                        <td className="px-5 py-3.5 font-mono text-xs font-black text-[#5e604d]">
                          {o.id}
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="font-bold text-[#26170c] block">{o.customer}</span>
                          <span className="text-[10px] text-[#81756e] font-mono">{o.time}</span>
                        </td>
                        <td className="px-5 py-3.5 italic text-[#4f453f] text-[11px]">
                          {o.items}
                        </td>
                        <td className="px-5 py-3.5 font-mono font-bold text-sm">
                          ${o.total.toFixed(2)}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            onClick={() => handleToggleOrderStatus(o.id)}
                            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer ${
                              o.status === 'Preparando'
                                ? 'bg-amber-150 text-amber-905 border border-amber-300'
                                : o.status === 'Listo para Entrega'
                                ? 'bg-emerald-150 text-emerald-905 border border-emerald-300 animate-pulse'
                                : 'bg-gray-150 text-gray-700 border border-gray-300 opacity-60'
                            }`}
                          >
                            {o.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </section>
        )}

        {/* ======================= TAB: ANALYTICS ======================= */}
        {adminTab === 'analytics' && (
          <section className="space-y-8 select-none">
            
            {/* Sourcing credentials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="p-6 bg-[#f6f3f2] rounded-2xl border border-[#d2c4bc]/30 text-left space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#26170c]" />
                  <h3 className="font-serif text-lg font-bold text-[#26170c]">Distribución de Orígenes</h3>
                </div>
                
                <p className="font-sans text-[11px] text-[#4f453f] leading-relaxed">
                  Composición de granos actualmente en tolva de molienda artesanal.
                </p>

                <div className="space-y-2.5">
                  {[
                    { source: 'Oaxaca, MX', percent: 45, color: 'bg-[#26170c]' },
                    { source: 'Chiapas, MX', percent: 35, color: 'bg-[#5e604d]' },
                    { source: 'Huehuetenango, GT', percent: 20, color: 'bg-[#dec1af]' },
                  ].map((orig) => (
                    <div key={orig.source} className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-bold text-[#26170c]">
                        <span>{orig.source}</span>
                        <span>{orig.percent}%</span>
                      </div>
                      <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#d2c4bc]/10">
                        <div className={`${orig.color} h-full`} style={{ width: `${orig.percent}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-[#d2c4bc]/25 text-left space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#5e604d]" />
                  <h3 className="font-serif text-lg font-bold text-[#26170c]">Ritual de Consumo Diario</h3>
                </div>
                
                <p className="font-sans text-[11px] text-[#4f453f] leading-relaxed">
                  Volumen promedio estimado de pedidos por franja horaria.
                </p>

                <div className="grid grid-cols-4 gap-2.5 items-end h-32 pt-4">
                  {[
                    { slot: '7-11am', height: 'h-4/5', count: '120 tazas', color: 'bg-[#26170c]' },
                    { slot: '11am-2pm', height: 'h-2/5', count: '60 tazas', color: 'bg-[#5e604d]' },
                    { slot: '2-6pm', height: 'h-3/5', count: '90 tazas', color: 'bg-[#dec1af]' },
                    { slot: '6-9pm', height: 'h-1/5', count: '30 tazas', color: 'bg-[#3d2b1f]' },
                  ].map((h) => (
                    <div key={h.slot} className="flex flex-col items-center gap-2">
                      <span className="font-mono text-[8px] font-bold text-[#81756e]">{h.count}</span>
                      <div className={`${h.color} w-full rounded-t-md ${h.height}`} />
                      <span className="font-sans text-[9px] uppercase tracking-wider text-[#26170c] font-bold leading-none">{h.slot}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </section>
        )}

        {/* ======================= TAB: CAFE GENERAL SETTINGS (READ ONLINE ONLY) ======================= */}
        {adminTab === 'cafe_info' && (
          <section className="space-y-6 max-w-4xl text-left select-none">
            
            {/* Locked announcement card as security feedback */}
            <div className="p-4.5 bg-[#eae7e7]/50 rounded-2xl border border-[#d2c4bc]/40 flex gap-3 text-left">
              <AlertCircle className="w-5 h-5 text-[#4f453f] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-sans text-xs font-bold text-[#26170c] uppercase tracking-wider">Identidad de Marca Protegida</p>
                <p className="font-sans text-[11px] text-[#4f453f] leading-relaxed mt-0.5">
                  El panel operativo de administrador tiene restricciones de edición en esta sección con la finalidad de preservar el branding culinario y consistencia estructural del Home. Use este panel para consultar los datos comerciales actualmente sincronizados.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Card 1: Brand & Sliders */}
              <div className="bg-white border border-[#d2c4bc]/25 p-6 rounded-2xl shadow-2xs space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#d2c4bc]/10">
                  <Coffee className="w-5 h-5 text-[#26170c]" />
                  <span className="font-serif text-base font-bold text-[#26170c]">Datos de Marca</span>
                </div>
                
                <div className="space-y-3.5">
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Nombre General</span>
                    <p className="font-serif font-black text-lg text-[#26170c] mt-0.5">{cafeInfo.name}</p>
                  </div>
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Eslogan Principal</span>
                    <p className="font-sans text-xs font-medium text-[#4f453f] mt-0.5 leading-relaxed">{cafeInfo.description}</p>
                  </div>
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Aviso Superior</span>
                    <p className="font-sans text-xs italic text-[#4f453f] bg-[#fdfaf8] p-3 border border-[#d2c4bc]/20 rounded-xl mt-0.5 leading-relaxed">"{cafeInfo.announcement}"</p>
                  </div>
                </div>
              </div>

              {/* Card 2: Contact & Schedules */}
              <div className="bg-white border border-[#d2c4bc]/25 p-6 rounded-2xl shadow-2xs space-y-4">
                <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#d2c4bc]/10">
                  <MapPin className="w-5 h-5 text-[#26170c]" />
                  <span className="font-serif text-base font-bold text-[#26170c]">Ubicación y Operación</span>
                </div>
                
                <div className="space-y-3.5">
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Dirección Principal</span>
                    <p className="font-sans text-xs font-bold text-[#26170c] mt-0.5">{cafeInfo.address}</p>
                  </div>
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Teléfono de Control</span>
                    <p className="font-sans text-xs font-bold text-[#26170c] mt-0.5">{cafeInfo.phone}</p>
                  </div>
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Horario de Servicio</span>
                    <p className="font-sans text-xs font-bold text-[#26170c] mt-0.5">{cafeInfo.schedule}</p>
                  </div>
                  <div>
                    <span className="font-sans text-[9px] uppercase tracking-wider text-[#81756e] font-bold block">Estado Técnico</span>
                    <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Sincronizado {cafeInfo.status}
                    </span>
                  </div>
                </div>
              </div>

            </div>

          </section>
        )}

        {/* ======================= TAB: CATEGORY MANAGEMENT ======================= */}
        {adminTab === 'categories' && (
          <section className="space-y-6 max-w-4xl text-left">
            
            <div className="p-4.5 bg-[#f6f3f2] border border-[#d2c4bc]/30 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="text-left">
                <h3 className="font-serif text-base font-bold text-[#26170c]">Agregar Nueva Categoría</h3>
                <p className="font-sans text-[11px] text-[#81756e] mt-0.5">Defina etiquetas de menú personalizadas para clasificar sus ritos de especialidad.</p>
              </div>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newCategoryName.trim()) return;
                  if (standardCategories.includes(newCategoryName.trim())) {
                    setAlertDialog({
                      isOpen: true,
                      title: 'Categoría Duplicada',
                      message: `La categoría "${newCategoryName.trim()}" ya existe en el sistema de especialidades.`,
                    });
                    return;
                  }
                  onAddCategory(newCategoryName.trim());
                  showToast(`Categoría "${newCategoryName}" agregada con éxito`);
                  setNewCategoryName('');
                }}
                className="flex items-center gap-2 w-full sm:w-auto"
              >
                <input
                  type="text"
                  placeholder="Por ejemplo, Pastelería Fina"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  className="bg-white border border-[#d2c4bc]/50 text-xs py-2 px-3 rounded-xl focus:ring-1 focus:ring-[#26170c] focus:outline-none text-[#26170c] font-sans h-10 w-full sm:w-64"
                />
                <button
                  type="submit"
                  className="bg-[#26170c] text-white hover:bg-[#3d2514] duration-150 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-xl font-sans h-10 flex items-center justify-center cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  Crear
                </button>
              </form>
            </div>

            <div className="bg-white border border-[#d2c4bc]/25 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#f6f3f2]/60 border-b border-[#d2c4bc]/30 uppercase tracking-widest font-sans text-[10px] font-black text-[#81756e]">
                    <tr>
                      <th className="px-6 py-4 w-6/12 animate-fade">Nombre de la Categoría</th>
                      <th className="px-6 py-4 w-4/12 text-center">Productos Asociados</th>
                      <th className="px-6 py-4 w-2/12 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d2c4bc]/10 text-xs text-[#26170c] font-sans">
                    {standardCategories.map((cat) => {
                      const associatedCount = products.filter(p => p.category === cat).length;
                      const isEditing = editingCategoryName === cat;
                      return (
                        <tr key={cat} className="hover:bg-[#f6f3f2]/30 transition-colors">
                          <td className="px-6 py-4 font-serif text-sm font-bold text-[#26170c]">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editingCategoryValue}
                                onChange={(e) => setEditingCategoryValue(e.target.value)}
                                className="bg-white border border-[#d2c4bc]/50 text-xs py-1.5 px-3 rounded-lg focus:ring-1 focus:ring-[#26170c] focus:outline-none text-[#26170c] font-sans w-full max-w-sm"
                                required
                              />
                            ) : (
                              cat
                            )}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-block px-2.5 py-1 text-[11px] font-mono font-bold bg-[#eae7e7]/60 border border-[#d2c4bc]/20 rounded-md">
                              {associatedCount} {associatedCount === 1 ? 'producto' : 'productos'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {isEditing ? (
                                <>
                                  <button
                                    onClick={() => {
                                      const newVal = editingCategoryValue.trim();
                                      if (!newVal) return;
                                      if (newVal !== cat && standardCategories.includes(newVal)) {
                                        setAlertDialog({
                                          isOpen: true,
                                          title: 'Nombre Duplicado',
                                          message: `La categoría "${newVal}" ya existe.`,
                                        });
                                        return;
                                      }
                                      onEditCategory(cat, newVal);
                                      setEditingCategoryName(null);
                                      showToast('Categoría actualizada con éxito');
                                    }}
                                    className="p-1.5 border border-emerald-500 text-emerald-600 hover:text-white hover:bg-emerald-600 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center h-8 w-8"
                                    title="Guardar Cambios"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => setEditingCategoryName(null)}
                                    className="p-1.5 border border-gray-300 text-gray-500 hover:text-white hover:bg-gray-500 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center h-8 w-8"
                                    title="Cancelar"
                                  >
                                    <X className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => {
                                      setEditingCategoryName(cat);
                                      setEditingCategoryValue(cat);
                                    }}
                                    className="p-1.5 border border-[#d2c4bc]/50 text-[#81756e] hover:text-[#26170c] hover:bg-[#f6f3f2] rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center h-8 w-8"
                                    title="Editar Categoría"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      setConfirmDialog({
                                        isOpen: true,
                                        title: 'Confirmar Eliminación',
                                        message: associatedCount > 0 
                                          ? `¿Estás seguro de que deseas eliminar permanentemente la categoría "${cat}"? En cumplimiento de las directivas operacionales, los ${associatedCount} productos vinculados serán asignados de forma automática a la categoría "${standardCategories.filter(c => c !== cat)[0] || 'Otros'}".`
                                          : `¿Estás seguro de que deseas eliminar permanentemente la categoría "${cat}"? Esta acción se reflejará inmediatamente en el catálogo.`,
                                        onConfirm: () => {
                                          onDeleteCategory(cat);
                                          showToast('Categoría eliminada con éxito');
                                        },
                                        type: 'danger'
                                      });
                                    }}
                                    className="p-1.5 border border-red-200 text-red-700 hover:text-white hover:bg-red-600 rounded-lg transition-colors cursor-pointer inline-flex items-center justify-center h-8 w-8"
                                    title="Eliminar Categoría"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </section>
        )}

      </main>

      {/* ========================================================================= */}
      {/* 4. MODAL SLIDE-OVER DRAWER (Agregar/Editar Producto) */}
      {/* ========================================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end pointer-events-none select-none">
          
          {/* Backdrop blur overlay */}
          <div 
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-[#26170c]/25 backdrop-blur-xs pointer-events-auto"
          />

          {/* Drawer content box */}
          <div className="relative w-full max-w-lg h-full bg-white border-l border-[#d2c4bc]/40 shadow-2xl pointer-events-auto flex flex-col justify-between z-10 animate-slide-in-right">
            
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-[#d2c4bc]/25 flex items-center justify-between bg-[#fcf9f8]">
              <h2 className="font-serif text-lg font-bold text-[#26170c]">
                {editingProduct ? 'Editar Producto' : 'Agregar Producto'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-[#81756e] hover:text-[#26170c] transition-colors cursor-pointer focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer form body */}
            <form onSubmit={handleFormSubmit} className="flex-grow overflow-y-auto p-6 space-y-5 text-left select-text">
              
              {/* Image Input Selection simulator */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f]">
                  Imagen del Producto
                </label>
                
                <div className="border border-dashed border-[#d2c4bc] rounded-xl p-6 text-center bg-[#f6f3f2]/30 space-y-3 flex flex-col items-center justify-center select-none">
                  <Coffee className="w-9 h-9 text-[#81756e]/60" />
                  <p className="font-sans text-[11px] text-[#4f453f] max-w-xs leading-relaxed">
                    Personalice la URL de la imagen del producto para una presentación culinaria adecuada.
                  </p>
                  
                  <input
                    aria-label="URL de la imagen"
                    type="text"
                    placeholder="https://images.unsplash.com/..."
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    className="w-full bg-white border border-[#d2c4bc]/50 text-xs py-2 px-3 rounded-lg focus:ring-1 focus:ring-[#26170c] focus:outline-none text-[#26170c]"
                  />
                </div>
              </div>

              {/* Form inputs grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Product Name */}
                <div className="sm:col-span-2">
                  <label htmlFor="product-name" className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f] mb-1">
                    Nombre del Producto
                  </label>
                  <input
                    id="product-name"
                    type="text"
                    required
                    placeholder="Por ejemplo, Ritual Mocha Latte"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/40 rounded-xl px-3 py-2.5 text-xs font-sans text-[#26170c] focus:ring-1 focus:ring-[#26170c] focus:outline-none"
                  />
                </div>

                {/* Description */}
                <div className="sm:col-span-2">
                  <label htmlFor="product-desc" className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f] mb-1">
                    Descripción Culinaria Sensorial
                  </label>
                  <textarea
                    id="product-desc"
                    rows={3}
                    placeholder="Describa la textura, dulzor, cuerpo aromático, granos, etc."
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/40 rounded-xl px-3 py-2.5 text-xs font-sans text-[#26170c] focus:ring-1 focus:ring-[#26170c] focus:outline-none resize-none"
                  />
                </div>

                {/* Price */}
                <div>
                  <label htmlFor="product-price" className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f] mb-1">
                    Precio ($ USD)
                  </label>
                  <input
                    id="product-price"
                    type="number"
                    step="0.01"
                    required
                    placeholder="4.50"
                    value={formPrice || ''}
                    onChange={(e) => setFormPrice(Number(e.target.value))}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/40 rounded-xl px-3 py-2.5 text-xs font-sans text-[#26170c] focus:ring-1 focus:ring-[#26170c] focus:outline-none"
                  />
                </div>

                {/* Category Selection */}
                <div>
                  <label htmlFor="product-category" className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f] mb-1">
                    Categoría del Menú
                  </label>
                  <select
                    id="product-category"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/40 rounded-xl px-3 py-2.5 text-xs font-sans text-[#26170c] focus:ring-1 focus:ring-[#26170c] focus:outline-none cursor-pointer"
                  >
                    {standardCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Origin details */}
                <div>
                  <label htmlFor="product-origin" className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f] mb-1">
                    Finca de Origen (Opcional)
                  </label>
                  <input
                    id="product-origin"
                    type="text"
                    placeholder="Chiapas, MX or Sidamo, ET"
                    value={formOrigin}
                    onChange={(e) => setFormOrigin(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/40 rounded-xl px-3 py-2.5 text-xs font-sans text-[#26170c] focus:ring-1 focus:ring-[#26170c] focus:outline-none"
                  />
                </div>

                {/* Roast Level */}
                <div>
                  <label htmlFor="product-roast" className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f] mb-1">
                    Grado de Tueste (Opcional)
                  </label>
                  <input
                    id="product-roast"
                    type="text"
                    placeholder="Tueste Claro, Tueste Medio"
                    value={formRoast}
                    onChange={(e) => setFormRoast(e.target.value)}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc]/40 rounded-xl px-3 py-2.5 text-xs font-sans text-[#26170c] focus:ring-1 focus:ring-[#26170c] focus:outline-none"
                  />
                </div>

              </div>

              {/* Estatus de Disponibilidad */}
              <div className="pt-2.5 space-y-3">
                <span className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f]">
                  Estatus de Disponibilidad
                </span>
                
                <label className="flex items-center space-x-3 p-3 rounded-xl border border-emerald-300 text-emerald-800 bg-emerald-50/40 hover:border-emerald-400 transition-colors cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formActive !== false}
                    onChange={(e) => setFormActive(e.target.checked)}
                    className="rounded border-[#d2c4bc] text-[#26170c] focus:ring-0 cursor-pointer w-4 h-4"
                  />
                  <div>
                    <span className="font-sans text-xs font-bold text-[#26170c] block">Producto Disponible / Activo</span>
                    <span className="font-sans text-[10px] text-[#81756e] block">Si se desmarca, los clientes no podrán ver ni ordenar este artículo en la tienda.</span>
                  </div>
                </label>
              </div>

              {/* Customizations check list */}
              <div className="pt-2.5 space-y-3">
                <span className="block text-[10px] uppercase font-sans tracking-widest font-extrabold text-[#4f453f]">
                  Personalizaciones Habilitadas
                </span>
                
                <div className="space-y-2">
                  
                  <label className="flex items-center space-x-3 p-3 rounded-xl border border-[#d2c4bc]/30 hover:border-[#d2c4bc] bg-[#f6f3f2]/10 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowMilk}
                      onChange={(e) => setAllowMilk(e.target.checked)}
                      className="rounded border-[#d2c4bc] text-[#26170c] focus:ring-0 cursor-pointer"
                    />
                    <span className="font-sans text-xs font-bold text-[#26170c]">Leches Alternativas (Avena, Coco, Almendra)</span>
                  </label>

                  <label className="flex items-center space-x-3 p-3 rounded-xl border border-[#d2c4bc]/30 hover:border-[#d2c4bc] bg-[#f6f3f2]/10 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowEspresso}
                      onChange={(e) => setAllowEspresso(e.target.checked)}
                      className="rounded border-[#d2c4bc] text-[#26170c] focus:ring-0 cursor-pointer"
                    />
                    <span className="font-sans text-xs font-bold text-[#26170c]">Cargas Extras de Espresso Corto</span>
                  </label>

                  <label className="flex items-center space-x-3 p-3 rounded-xl border border-[#d2c4bc]/30 hover:border-[#d2c4bc] bg-[#f6f3f2]/10 transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allowSyrups}
                      onChange={(e) => setAllowSyrups(e.target.checked)}
                      className="rounded border-[#d2c4bc] text-[#26170c] focus:ring-0 cursor-pointer"
                    />
                    <span className="font-sans text-xs font-bold text-[#26170c]">Aditamentos y Toppings de Especialidad</span>
                  </label>

                </div>
              </div>

            </form>

            {/* Drawer Actions Footer */}
            <div className="p-6 border-t border-[#d2c4bc]/25 bg-[#fcf9f8] flex space-x-4 select-none">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3.5 border border-[#26170c] text-[#26170c] font-sans font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#26170c]/5 transition-colors cursor-pointer focus:outline-none"
              >
                Cancelar
              </button>
              
              <button
                onClick={handleFormSubmit}
                className="flex-1 py-3.5 bg-[#26170c] text-white font-sans font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-[#3d2514] hover:scale-101 active:scale-99 transition-all cursor-pointer focus:outline-none"
              >
                {editingProduct ? 'Guardar Cambios' : 'Crear Receta'}
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Custom Confirmation Dialogue Modal */}
      {confirmDialog.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none select-none">
          {/* Backdrop */}
          <div 
            onClick={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
            className="absolute inset-0 bg-[#26170c]/45 backdrop-blur-xs pointer-events-auto transition-opacity"
          />
          
          {/* Dialog Container */}
          <div className="relative bg-white border border-[#d2c4bc]/60 rounded-2xl p-6.5 max-w-sm w-[90%] shadow-2xl pointer-events-auto z-55 text-left select-text">
            <div className="flex items-start space-x-4">
              <div className="p-2.5 bg-red-50 text-red-700 rounded-xl border border-red-100 flex-shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-base font-bold text-[#26170c]">
                  {confirmDialog.title}
                </h3>
                <p className="font-sans text-[11px] text-[#4f453f] leading-relaxed">
                  {confirmDialog.message}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 mt-6">
              <button
                type="button"
                onClick={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
                className="px-4 py-2 border border-[#d2c4bc] bg-white text-[#4f453f] font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg hover:bg-[#eae7e7]/40 hover:text-[#26170c] transition-colors cursor-pointer focus:outline-none"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmDialog.onConfirm();
                  setConfirmDialog(prev => ({ ...prev, isOpen: false }));
                }}
                className="px-4 py-2 bg-red-600 text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg hover:bg-red-700 hover:scale-102 active:scale-98 transition-all cursor-pointer focus:outline-none"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Alert Dialogue Modal */}
      {alertDialog.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none select-none">
          {/* Backdrop */}
          <div 
            onClick={() => setAlertDialog(prev => ({ ...prev, isOpen: false }))}
            className="absolute inset-0 bg-[#26170c]/45 backdrop-blur-xs pointer-events-auto transition-opacity"
          />
          
          {/* Dialog Container */}
          <div className="relative bg-white border border-[#d2c4bc]/60 rounded-2xl p-6.5 max-w-sm w-[90%] shadow-2xl pointer-events-auto z-55 text-left select-text">
            <div className="flex items-start space-x-4">
              <div className="p-2.5 bg-[#f6f3f2] text-[#4f453f] rounded-xl border border-[#d2c4bc]/30 flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-[#81756e]" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-base font-bold text-[#26170c]">
                  {alertDialog.title}
                </h3>
                <p className="font-sans text-[11px] text-[#4f453f] leading-relaxed">
                  {alertDialog.message}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end mt-6">
              <button
                type="button"
                onClick={() => setAlertDialog(prev => ({ ...prev, isOpen: false }))}
                className="px-4 py-2 bg-[#26170c] text-white font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg hover:bg-[#3d2514] duration-150 cursor-pointer focus:outline-none"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
