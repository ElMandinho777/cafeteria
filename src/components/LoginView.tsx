/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Eye, 
  EyeOff, 
  Sparkles, 
  Coffee, 
  LogOut, 
  Heart, 
  Award, 
  Clock, 
  ChevronRight, 
  Check, 
  User as UserIcon, 
  Mail, 
  Gift 
} from 'lucide-react';
import { motion } from 'motion/react';

interface UserData {
  email: string;
  name: string;
  tier: string;
  points: number;
  joinedDate: string;
  isAdmin?: boolean;
}

interface LoginViewProps {
  user: UserData | null;
  onLogin: (email: string, name: string, isAdmin?: boolean) => void;
  onLogout: () => void;
  setActiveTab: (tab: 'home' | 'menu' | 'customizer' | 'cart' | 'login' | 'admin') => void;
}

export default function LoginView({ user, onLogin, onLogout, setActiveTab }: LoginViewProps) {
  // Navigation inside Login/Register
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  
  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // UI States
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMess, setErrorMess] = useState('');
  const [successMess, setSuccessMess] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');

  // Handle standard login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMess('');
    setSuccessMess('');

    if (!email) {
      setErrorMess('Por favor ingresa tu correo electrónico.');
      return;
    }
    if (!password) {
      setErrorMess('Por favor introduce tu contraseña.');
      return;
    }

    const trimmedEmail = email.trim().toLowerCase();

    // Check for admin credentials
    if (trimmedEmail === 'admin@gmail.com') {
      if (password === 'admin1234') {
        setLoading(true);
        setTimeout(() => {
          setLoading(false);
          onLogin(email, 'Alex Rivera', true);
          setSuccessMess('¡Acceso concedido al panel de administración!');
          setTimeout(() => {
            setActiveTab('admin');
          }, 1000);
        }, 1200);
      } else {
        setErrorMess('Contraseña de administrador incorrecta.');
      }
      return;
    }

    if (password.length < 5) {
      setErrorMess('El ritual de seguridad requiere una contraseña de al menos 5 caracteres.');
      return;
    }

    setLoading(true);
    
    // Simulate natural premium espresso brewing authorization process
    setTimeout(() => {
      setLoading(false);
      // Derive a nice name from first part of email for personalization
      const derivedName = email.split('@')[0];
      const capitalizedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);
      
      onLogin(email, capitalizedName || 'Invitado Ritual');
      setSuccessMess('¡Bienvenido de vuelta a tu espacio de calma!');
      
      // Navigate to Home after successful login
      setTimeout(() => {
        setActiveTab('home');
      }, 1000);
    }, 1200);
  };

  // Handle standard register
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMess('');
    setSuccessMess('');

    if (!name) {
      setErrorMess('Por favor introduce tu nombre completo.');
      return;
    }
    if (!email) {
      setErrorMess('Por favor introduce tu correo electrónico.');
      return;
    }
    if (!password) {
      setErrorMess('Por favor crea una contraseña.');
      return;
    }

    if (password.length < 6) {
      setErrorMess('Por seguridad, la contraseña debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onLogin(email, name);
      setSuccessMess('¡Registro ritual completado con éxito! Bienvenido al club de la calma.');
      
      setTimeout(() => {
        setActiveTab('home');
      }, 1000);
    }, 1400);
  };

  // Handle simulated Google Single Sign-On
  const handleGoogleLogin = () => {
    setErrorMess('');
    setSuccessMess('');
    setLoading(true);

    // Beautiful premium loader simulation
    setTimeout(() => {
      setLoading(false);
      onLogin('elena.ramos@gmail.com', 'Elena Ramos');
      setSuccessMess('¡Conexión segura con Google establecida!');
      
      setTimeout(() => {
        setActiveTab('home');
      }, 800);
    }, 1000);
  };

  // Recover password
  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMess('');
    setSuccessMess('');

    if (!forgotEmail) {
      setErrorMess('Por favor introduce tu correo registrado.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMess('Hemos enviado un enlace de restablecimiento a tu bandeja de entrada para continuar el ritual sin prisas.');
      setForgotEmail('');
      setTimeout(() => {
        setMode('login');
        setSuccessMess('');
      }, 3000);
    }, 1100);
  };

  // Render Logged-in profile view with rich customized stats and favorites
  if (user) {
    return (
      <div className="w-full max-w-5xl mx-auto px-4 py-8 md:py-16 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left panel: Quick view profile card */}
          <div className="bg-[#fcf9f8] border border-[#d2c4bc]/40 rounded-xl p-6 text-center space-y-6 shadow-sm">
            <div className="relative w-24 h-24 mx-auto rounded-full bg-[#dec1af]/30 flex items-center justify-center border-2 border-[#26170c]/10">
              <span className="text-[#26170c] font-serif text-3xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </span>
              <div className="absolute -bottom-1 -right-1 bg-[#5e604d] text-[#fcf9f8] px-2 py-0.5 rounded-full text-[9px] tracking-wider uppercase font-bold">
                {user.tier}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-[#26170c] text-xl font-bold">{user.name}</h3>
              <p className="font-sans text-xs text-[#81756e] mt-1">{user.email}</p>
              <p className="font-sans text-[10px] text-[#81756e] italic mt-2">
                Ritualista desde: {user.joinedDate}
              </p>
            </div>

            <div className="border-t border-[#d2c4bc]/20 pt-4 grid grid-cols-2 gap-4">
              <div className="text-left bg-[#f6f3f2] p-3 rounded">
                <span className="block text-[10px] uppercase tracking-wider text-[#81756e] font-sans">Puntos Calma</span>
                <span className="font-serif text-lg font-bold text-[#26170c] flex items-center gap-1 mt-0.5">
                  <Gift className="w-4 h-4 text-[#5e604d]" />
                  {user.points} pt
                </span>
                <span className="text-[9px] text-[#5e604d] font-sans block mt-1">¡Listo para canjear!</span>
              </div>
              <div className="text-left bg-[#f6f3f2] p-3 rounded">
                <span className="block text-[10px] uppercase tracking-wider text-[#81756e] font-sans">Membresía</span>
                <span className="font-serif text-sm font-bold text-[#26170c] flex items-center gap-1 mt-1 uppercase tracking-wide">
                  <Award className="w-4 h-4 text-[#26170c]" />
                  {user.tier}
                </span>
                <span className="text-[9px] text-[#81756e] font-sans block mt-1">Beneficios activos</span>
              </div>
            </div>

            <button
              onClick={() => {
                onLogout();
                setActiveTab('home');
              }}
              className="w-full flex items-center justify-center gap-2 border border-[#d2c4bc] text-[#4f453f] hover:text-[#26170c] hover:bg-[#f6f3f2] transition-colors py-3 rounded text-xs font-sans uppercase tracking-widest font-bold"
            >
              <LogOut className="w-4 h-4" />
              Cerrar Sesión Ritual
            </button>
          </div>

          {/* Right panel: Active benefits & Recent choices list */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* VIP Rewards Bar */}
            <div className="bg-[#26170c] text-[#fcf9f8] p-6 rounded-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-[#dec1af]/10 rounded-full blur-2xl transform translate-x-12 -translate-y-6"></div>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#dec1af]" />
                  <span className="text-[10px] tracking-widest uppercase text-[#dec1af] font-bold font-sans">Estatus del Club de la Calma</span>
                </div>
                <h4 className="font-serif text-xl md:text-2xl font-bold text-[#fcf9f8] tracking-tight">
                  Disfruta de recogida express sin colas gratuita en todas nuestras sedes.
                </h4>
                <p className="font-sans text-xs text-[#fcf9f8]/80 leading-relaxed max-w-xl">
                  Como miembro de <strong className="text-[#dec1af]">{user.tier}</strong>, disfrutas de personalizaciones ilimitadas gratis y tu pedido se sitúa de manera prioritaria en la mesa de baristas locales.
                </p>
                <div className="pt-2">
                  <div className="w-full bg-[#fcf9f8]/20 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#dec1af] h-full w-4/5"></div>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-[#fcf9f8]/70 font-sans mt-2">
                    <span>Faltan 80 puntos para el nivel Ritual Diamante</span>
                    <span>80%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Favorite saved drinks and statistics */}
            <div className="bg-[#fcf9f8] border border-[#d2c4bc]/40 rounded-xl p-6 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b border-[#d2c4bc]/20 pb-4">
                <h4 className="font-serif text-lg font-bold text-[#26170c] flex items-center gap-2">
                  <Heart className="w-5 h-5 text-[#ba1a1a]" />
                  Tus Rituales Guardados
                </h4>
                <button 
                  onClick={() => setActiveTab('menu')}
                  className="text-xs text-[#26170c] hover:underline font-bold font-sans tracking-wide"
                >
                  Explorar menú a la medida
                </button>
              </div>

              <div className="space-y-4">
                {/* Ritual preference 1 */}
                <div className="flex justify-between items-start gap-4 p-4 rounded-lg bg-[#f6f3f2] border border-[#d2c4bc]/10 hover:border-[#d2c4bc]/40 transition-colors">
                  <div className="flex gap-3">
                    <div className="bg-[#dec1af]/20 p-2.5 rounded-md text-[#26170c] flex items-center justify-center">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-serif text-sm font-bold text-[#26170c]">El Momento del Despertar</h5>
                      <p className="font-sans text-xs text-[#4f453f] mt-0.5">
                        Doble Espresso • Leche de Avena • Caliente • Amargor balanceado • Canela extra
                      </p>
                      <div className="flex gap-2 items-center mt-2">
                        <span className="text-[9px] bg-[#dec1af]/40 text-[#26170c] px-2 py-0.5 rounded font-bold uppercase font-sans">Favorito Principal</span>
                        <span className="text-[10px] text-[#81756e] font-sans flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Diario
                        </span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('menu')}
                    className="text-[#fcf9f8] bg-[#26170c] hover:bg-[#3e2b0e] hover:scale-105 transition-all outline-none font-bold text-[10px] uppercase font-sans tracking-widest px-3 py-2 rounded"
                  >
                    Pedir
                  </button>
                </div>

                {/* Ritual preference 2 */}
                <div className="flex justify-between items-start gap-4 p-4 rounded-lg bg-[#f6f3f2] border border-[#d2c4bc]/10 hover:border-[#d2c4bc]/40 transition-colors">
                  <div className="flex gap-3">
                    <div className="bg-[#dec1af]/20 p-2.5 rounded-md text-[#26170c] flex items-center justify-center">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-serif text-sm font-bold text-[#26170c]">Ritual de la Tarde</h5>
                      <p className="font-sans text-xs text-[#4f453f] mt-0.5">
                        Nitro Cold Brew • Sin Leche • Helado • Intensidad Suave • Toque de Vainilla
                      </p>
                      <div className="flex gap-2 items-center mt-2">
                        <span className="text-[9px] bg-[#d2c4bc]/40 text-[#4f453f] px-2 py-0.5 rounded font-bold uppercase font-sans">Para Meditar</span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('menu')}
                    className="text-[#fcf9f8] bg-[#26170c] hover:bg-[#3e2b0e] hover:scale-105 transition-all outline-none font-bold text-[10px] uppercase font-sans tracking-widest px-3 py-2 rounded"
                  >
                    Pedir
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated active settings list */}
            <div className="bg-[#fcf9f8] border border-[#d2c4bc]/40 rounded-xl p-6 shadow-sm">
              <h4 className="font-serif text-lg font-bold text-[#26170c] mb-4">
                Preferencias de tu Cuenta
              </h4>
              <div className="space-y-4 text-xs font-sans text-[#4f453f]">
                <div className="flex items-center justify-between p-2 border-b border-[#d2c4bc]/20">
                  <span>Notificaciones de orden para recogida por SMS</span>
                  <input type="checkbox" defaultChecked className="rounded border-[#d2c4bc] text-[#26170c] focus:ring-0 cursor-pointer" />
                </div>
                <div className="flex items-center justify-between p-2 border-b border-[#d2c4bc]/20">
                  <span>Sonido de campana ritual zen al completar café</span>
                  <input type="checkbox" defaultChecked className="rounded border-[#d2c4bc] text-[#26170c] focus:ring-0 cursor-pointer" />
                </div>
                <div className="flex items-center justify-between p-2 border-b border-[#d2c4bc]/20">
                  <span>Recibir boletines informativos sobre cosechas exclusivas de origen</span>
                  <input type="checkbox" className="rounded border-[#d2c4bc] text-[#26170c] focus:ring-0 cursor-pointer" />
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // Render Login forms
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-16 mt-20 py-8 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch min-h-[600px] bg-transparent">
        
        {/* Left column: Cozy high-fidelity visual matching image & overlay */}
        <div className="hidden md:block relative overflow-hidden rounded-xl group select-none">
          <div className="absolute inset-0 bg-[#26170c]/20 z-10 transition-opacity duration-500 group-hover:opacity-10"></div>
          
          <img 
            alt="Café artesanal premium de The Quiet Ritual" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUNBdX0n9RB8EA35C4ZUPjmctTEnPUNElKFRoxGsi0onwDFd5-ximDuelXrKVX6J9lORSCjCUrW04UfKn5QU3W1bLlZgWgHdY-OoJoM-mXYYkwUq224kJikcjvfy5-E8Twy7wI16DIY5wSBhcogNFMugJ72poSHGhtecwHfC_6rjMODrqsp0At5ht_ONGwO2astIhP__86CzghB6QjY_M8yPQFAVArrv3Q3yxw3HdhlOhAplqcjqPhbX9y0AVzAa551aHqp_CP91U"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          
          <div className="absolute bottom-12 left-12 z-20 max-w-xs select-text">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 leading-tight font-bold tracking-tight">
              El arte de la pausa.
            </h2>
            <p className="font-sans text-sm text-white/80 leading-relaxed">
              Descubre la esencia de cada grano en un espacio diseñado para tu tranquilidad.
            </p>
          </div>
        </div>

        {/* Right column: Form Box (Login / Signup) */}
        <div className="flex flex-col justify-center bg-[#fcf9f8] p-8 md:p-12 lg:p-16 border border-[#d2c4bc]/30 rounded-xl relative">
          
          {/* Alerts Feedback */}
          {errorMess && (
            <div className="absolute top-4 left-4 right-4 bg-[#ffdad6] text-[#93000a] text-xs font-sans p-3 rounded border border-[#ba1a1a]/20">
              ⚠️ {errorMess}
            </div>
          )}
          {successMess && (
            <div className="absolute top-4 left-4 right-4 bg-[#e4e4cc] text-[#1b1d0e] text-xs font-sans p-3 rounded border border-[#5e604d]/20 flex items-center gap-2">
              <Check className="w-4 h-4 text-[#5e604d]" />
              {successMess}
            </div>
          )}

          <div className="max-w-md w-full mx-auto">
            
            {/* Header Text */}
            <div className="mb-10 text-center md:text-left">
              {mode === 'login' && (
                <>
                  <h1 className="font-serif text-[#26170c] text-3xl md:text-4xl font-bold mb-2 tracking-tight">
                    Bienvenido de nuevo
                  </h1>
                  <p className="font-sans text-sm text-[#4f453f]">
                    Accede a tu ritual diario.
                  </p>
                </>
              )}
              {mode === 'register' && (
                <>
                  <h1 className="font-serif text-[#26170c] text-3xl md:text-4xl font-bold mb-2 tracking-tight">
                    Crea tu cuenta ritual
                  </h1>
                  <p className="font-sans text-sm text-[#4f453f]">
                    Únete para guardar favoritos y agendar recogida express.
                  </p>
                </>
              )}
              {mode === 'forgot' && (
                <>
                  <h1 className="font-serif text-[#26170c] text-3xl md:text-4xl font-bold mb-2 tracking-tight">
                    Recuperar contraseña
                  </h1>
                  <p className="font-sans text-sm text-[#4f453f]">
                    Introduce tu email para continuar sin prisas.
                  </p>
                </>
              )}
            </div>

            {/* Sign In Mode */}
            {mode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-6">
                
                {/* Email field */}
                <div className="relative">
                  <label 
                    htmlFor="login-email" 
                    className="block font-sans text-[10px] tracking-wider text-[#4f453f] mb-1 uppercase font-bold select-none"
                  >
                    Email
                  </label>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-[#d2c4bc] py-3 px-1 focus:ring-0 focus:border-[#26170c] transition-all font-sans text-sm outline-none placeholder:text-[#d2c4bc]/60 text-[#26170c]"
                  />
                </div>

                {/* Password field */}
                <div className="relative">
                  <div className="flex justify-between items-center mb-1">
                    <label 
                      htmlFor="login-password" 
                      className="block font-sans text-[10px] tracking-wider text-[#4f453f] uppercase font-bold select-none"
                    >
                      Contraseña
                    </label>
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="font-sans text-[11px] text-[#26170c] hover:underline underline-offset-4 font-semibold mr-1 focus:outline-none"
                    >
                      Recuperar contraseña
                    </button>
                  </div>
                  
                  <div className="relative flex items-center">
                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-[#d2c4bc] py-3 pr-10 pl-1 focus:ring-0 focus:border-[#26170c] transition-all font-sans text-sm outline-none placeholder:text-[#d2c4bc]/60 text-[#26170c]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 text-[#4f453f] hover:text-[#26170c] select-none focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#26170c] text-[#fcf9f8] hover:bg-[#3e2b0e] transition-colors py-4 rounded font-sans text-xs uppercase tracking-widest font-bold mt-4 shadow-sm focus:outline-none flex justify-center items-center gap-2 cursor-pointer disabled:opacity-80"
                >
                  {loading ? 'Preparando Acceso...' : 'Iniciar Sesión'}
                </button>

                {/* Decorative or divider */}
                <div className="relative flex items-center py-4 select-none">
                  <div className="flex-grow border-t border-[#d2c4bc]/30"></div>
                  <span className="flex-shrink mx-4 font-sans text-xs text-[#81756e]">o</span>
                  <div className="flex-grow border-t border-[#d2c4bc]/30"></div>
                </div>

                {/* Social Google option */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-transparent border border-[#26170c] text-[#26170c] font-sans font-bold text-xs py-4 rounded hover:bg-[#26170c]/5 transition-colors uppercase tracking-widest focus:outline-none cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 1.16-4.53z" fill="#EA4335"></path>
                  </svg>
                  Continuar con Google
                </button>
              </form>
            )}

            {/* Register Mode */}
            {mode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                
                {/* Full name field */}
                <div className="relative">
                  <label 
                    htmlFor="reg-name" 
                    className="block font-sans text-[10px] tracking-wider text-[#4f453f] mb-1 uppercase font-bold select-none"
                  >
                    Nombre Completo
                  </label>
                  <input
                    id="reg-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Ramos"
                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-[#d2c4bc] py-3 px-1 focus:ring-0 focus:border-[#26170c] transition-all font-sans text-sm outline-none placeholder:text-[#d2c4bc]/60 text-[#26170c]"
                  />
                </div>

                {/* Email field */}
                <div className="relative">
                  <label 
                    htmlFor="reg-email" 
                    className="block font-sans text-[10px] tracking-wider text-[#4f453f] mb-1 uppercase font-bold select-none"
                  >
                    Email
                  </label>
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-[#d2c4bc] py-3 px-1 focus:ring-0 focus:border-[#26170c] transition-all font-sans text-sm outline-none placeholder:text-[#d2c4bc]/60 text-[#26170c]"
                  />
                </div>

                {/* Password field */}
                <div className="relative">
                  <label 
                    htmlFor="reg-password" 
                    className="block font-sans text-[10px] tracking-wider text-[#4f453f] mb-1 uppercase font-bold select-none"
                  >
                    Crear Contraseña
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="reg-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-[#d2c4bc] py-3 pr-10 pl-1 focus:ring-0 focus:border-[#26170c] transition-all font-sans text-sm outline-none placeholder:text-[#d2c4bc]/60 text-[#26170c]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 text-[#4f453f] hover:text-[#26170c] select-none focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#26170c] text-[#fcf9f8] hover:bg-[#3e2b0e] transition-colors py-4 rounded font-sans text-xs uppercase tracking-widest font-bold mt-4 shadow-sm focus:outline-none flex justify-center items-center gap-2 cursor-pointer disabled:opacity-80"
                >
                  {loading ? 'Creando ritual de bienvenida...' : 'Crear una Cuenta'}
                </button>

                {/* Decorative or divider */}
                <div className="relative flex items-center py-4 select-none">
                  <div className="flex-grow border-t border-[#d2c4bc]/30"></div>
                  <span className="flex-shrink mx-4 font-sans text-xs text-[#81756e]">o</span>
                  <div className="flex-grow border-t border-[#d2c4bc]/30"></div>
                </div>

                {/* Google option */}
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-transparent border border-[#26170c] text-[#26170c] font-sans font-bold text-xs py-4 rounded hover:bg-[#26170c]/5 transition-colors uppercase tracking-widest focus:outline-none cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 1.16-4.53z" fill="#EA4335"></path>
                  </svg>
                  Registrarse con Google
                </button>
              </form>
            )}

            {/* Forgot Password Mode */}
            {mode === 'forgot' && (
              <form onSubmit={handleForgotSubmit} className="space-y-6">
                
                {/* Email field */}
                <div className="relative">
                  <label 
                    htmlFor="forgot-email" 
                    className="block font-sans text-[10px] tracking-wider text-[#4f453f] mb-1 uppercase font-bold select-none"
                  >
                    Email Registrado
                  </label>
                  <input
                    id="forgot-email"
                    name="email"
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="w-full bg-transparent border-t-0 border-l-0 border-r-0 border-b border-[#d2c4bc] py-3 px-1 focus:ring-0 focus:border-[#26170c] transition-all font-sans text-sm outline-none placeholder:text-[#d2c4bc]/60 text-[#26170c]"
                  />
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <button
                    type="submit"
                    className="w-full bg-[#26170c] text-[#fcf9f8] hover:bg-[#3e2b0e] transition-colors py-4 rounded font-sans text-xs uppercase tracking-widest font-bold focus:outline-none cursor-pointer"
                  >
                    Enviar instrucciones
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="w-full bg-[#f6f3f2] border border-[#d2c4bc] text-[#4f453f] hover:text-[#26170c] transition-colors py-4 rounded font-sans text-xs uppercase tracking-widest font-bold focus:outline-none cursor-pointer"
                  >
                    Volver al login
                  </button>
                </div>
              </form>
            )}

            {/* Footer switcher links */}
            <div className="mt-8 text-center select-none">
              {mode === 'login' && (
                <p className="font-sans text-sm text-[#4f453f]">
                  ¿No tienes una cuenta?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('register');
                      setErrorMess('');
                      setSuccessMess('');
                    }}
                    className="text-[#26170c] font-bold hover:underline underline-offset-4 decoration-[#5e604d] focus:outline-none cursor-pointer ml-1"
                  >
                    Crear una cuenta
                  </button>
                </p>
              )}
              {mode === 'register' && (
                <p className="font-sans text-sm text-[#4f453f]">
                  ¿Ya tienes una cuenta?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMess('');
                      setSuccessMess('');
                    }}
                    className="text-[#26170c] font-bold hover:underline underline-offset-4 decoration-[#5e604d] focus:outline-none cursor-pointer ml-1"
                  >
                    Iniciar Sesión
                  </button>
                </p>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
