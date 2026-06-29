import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import MyContext from "../../context/MyContext";
import { FiMenu, FiX, FiShoppingCart, FiSun, FiMoon, FiLogIn, FiLogOut, FiUser, FiChevronRight } from "react-icons/fi";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const context = useContext(MyContext);
  const { mode, toggleMode } = context;
  const isDark = mode === 'dark';

  const user = JSON.parse(localStorage.getItem('user'));

  const adminEmails = ['bhuvanesh.m444@gmail.com', 'navaneethkichu46@gmail.com'];
  const isAdmin = adminEmails.includes(user?.email) || adminEmails.includes(user?.user?.email);

  // Extract first name or fallback gracefully
  // Replace your current userName variable line with this robust checklist fallback:
const userName = 
  user?.displayName?.split(" ")[0] || 
  user?.user?.displayName?.split(" ")[0] ||
  user?.name?.split(" ")[0] || 
  "users"; // Global fallback if no name property is found anywhere

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
    toast.success("Logout successful  ")
  };
    const cartItems = useSelector((state) => state.cart)

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className={`sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 ${
      isDark ? 'bg-zinc-950/80 border-zinc-800/80 text-white' : 'bg-white/80 border-gray-200/80 text-gray-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* LOGO BRANDING */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-black tracking-tighter bg-gradient-to-r from-purple-600 to-indigo-500 dark:from-purple-400 dark:to-indigo-300 bg-clip-text text-transparent">
              ShopHub
            </Link>
          </div>

          {/* DESKTOP NAVIGATION VIEW */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8 ml-auto">
            <div className="flex items-center space-x-6 lg:space-x-8 border-r pr-6 border-gray-200 dark:border-zinc-800">
              <Link to="/products" className="text-sm font-semibold tracking-tight hover:text-purple-500 transition-colors">All Products</Link>
              {user ?
              <Link to="/order" className="text-sm font-semibold tracking-tight hover:text-purple-500 transition-colors">Orders</Link> : ''}
              {isAdmin && (
                <Link to="/dashboard" className="text-sm font-bold tracking-tight text-amber-500 hover:text-amber-400 transition-colors">Admin</Link>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <button onClick={toggleMode} className={`p-2.5 rounded-xl transition-all border ${isDark ? 'hover:bg-zinc-900 border-zinc-800 text-amber-400' : 'hover:bg-gray-50 border-gray-200 text-zinc-500'}`}>
                {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
              </button>

              <Link to="/cart" className={`p-2.5 rounded-xl transition-all border flex items-center gap-2 text-sm font-bold ${isDark ? 'hover:bg-zinc-900 border-zinc-800' : 'hover:bg-gray-50 border-gray-200'}`}>
                <FiShoppingCart size={18} className="text-purple-500" />
                <span className=" lg:inline">{cartItems.length}</span>
              </Link>

              {user ? (
                <div className="flex items-center space-x-4">
                  <button onClick={logout} className="text-sm font-bold text-red-500 hover:text-red-400 flex items-center gap-1.5 transition-colors">
                    <FiLogOut size={16} /> <span className="hidden lg:inline">Logout</span>
                  </button>
                  <img className="w-9 h-9 rounded-xl object-cover" src="https://overreacted.io/static/profile-pic-c715447ce38098828758e525a1128b87.jpg" alt="Avatar" />
                </div>
              ) : (
                <Link to="/login">
                  <button className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md">
                    <FiLogIn size={16} /> Login
                  </button>
                </Link>
              )}
            </div>
          </div>

          {/* FIXED MOBILE BAR CONTROLS */}
          <div className="flex items-center md:hidden space-x-1.5">
            <button onClick={toggleMode} className={`p-2.5 rounded-xl border ${isDark ? 'text-amber-400 border-zinc-800 bg-zinc-900' : 'text-zinc-600 border-gray-200 bg-gray-50'}`}>
              {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
            <Link to="/cart" className={`p-2.5 rounded-xl border flex items-center ${isDark ? 'border-zinc-800 bg-zinc-900 text-white' : 'border-gray-200 bg-gray-50 text-gray-800'}`}>
              <FiShoppingCart size={18} className="text-purple-500" />
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`p-2.5 rounded-xl border ${isDark ? 'hover:bg-zinc-900 border-zinc-800 bg-zinc-900' : 'hover:bg-gray-50 border-gray-200 bg-gray-50'}`}>
              <FiMenu size={18} />
            </button>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* UPGRADED MOBILE DRAWER SIDEBAR (Inspired by Screenshot 2026-06-23 145738.jpg) */}
      {/* ========================================================================= */}
      <div className={`md:hidden fixed inset-y-0 left-0 z-50 w-76 h-screen flex flex-col border-r shadow-2xl transition-transform duration-300 ease-in-out transform ${
        isMenuOpen ? "translate-x-0" : "-translate-x-full"
      } ${isDark ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-white border-gray-100 text-zinc-900'}`}>
        
        {/* Profile Header Banner: Dark, Premium slate look */}
        <div className="bg-[#1e2640] text-white p-6 pt-10 flex items-center justify-between border-b border-white/5 relative overflow-hidden">
          {/* Ambient background decoration */}
          <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-purple-500/10 rounded-full blur-xl" />
          
          <div className="flex items-center space-x-3.5 z-10">
            <div className="bg-white/10 p-2.5 rounded-xl text-white backdrop-blur-sm border border-white/10 shadow-inner">
              <FiUser size={24} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs opacity-60 font-medium tracking-wide uppercase">Welcome</span>
              <span className="text-lg font-bold tracking-tight">Hello, {userName}</span>
            </div>
          </div>

          <button 
            onClick={closeMenu} 
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5 z-10"
            aria-label="Close Menu"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Categories Section Label */}
        <div className="px-6 pt-6 pb-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-zinc-500">Trending Areas</p>
        </div>

        {/* Clean, High-End Navigation Stack list */}
        <div className="flex flex-col flex-grow px-4 pb-8 justify-between">
          <div className="flex flex-col space-y-1">
            
            <Link 
              to="/products" 
              onClick={closeMenu} 
              className={`text-[15px] font-semibold py-3.5 px-4 rounded-xl flex items-center justify-between group transition-all duration-150 ${
                isDark 
                  ? 'hover:bg-zinc-900 hover:text-purple-400 text-zinc-300' 
                  : 'hover:bg-gray-50 hover:text-purple-600 text-gray-700'
              }`}
            >
              <span>All Products</span>
              <FiChevronRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" size={16} />
            </Link>

            <Link 
              to="/order" 
              onClick={closeMenu} 
              className={`text-[15px] font-semibold py-3.5 px-4 rounded-xl flex items-center justify-between group transition-all duration-150 ${
                isDark 
                  ? 'hover:bg-zinc-900 hover:text-purple-400 text-zinc-300' 
                  : 'hover:bg-gray-50 hover:text-purple-600 text-gray-700'
              }`}
            >
              <span>Orders</span>
              <FiChevronRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" size={16} />
            </Link>
            
            {isAdmin && (
              <Link 
                to="/dashboard" 
                onClick={closeMenu} 
                className={`text-[15px] font-bold py-3.5 px-4 rounded-xl flex items-center justify-between group transition-all duration-150 ${
                  isDark 
                    ? 'hover:bg-amber-500/5 text-amber-400' 
                    : 'hover:bg-amber-50 text-amber-700'
                }`}
              >
                <span className="flex items-center gap-1.5">★ Admin Control</span>
                <FiChevronRight size={16} />
              </Link>
            )}

          </div>

          {/* Clean Logout / Account Action Footnote Area */}
          <div className="pt-4 px-2 border-t border-gray-100 dark:border-zinc-900">
            {user ? (
              <button 
                onClick={() => { logout(); closeMenu(); }}
                className="w-full bg-red-500/5 hover:bg-red-500/10 text-red-500 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-colors border border-red-500/10"
              >
                <FiLogOut size={14} /> Log Out Account
              </button>
            ) : (
              <Link to="/login" onClick={closeMenu}>
                <button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all">
                  <FiLogIn size={14} /> Sign In
                </button>
              </Link>
            )}
          </div>
        </div>

      </div>

      {/* Dimmed Background Overlay Mask */}
      {isMenuOpen && (
        <div 
          onClick={closeMenu} 
          className="md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs transition-opacity"
        />
      )}
    </nav>
  );
};

export default Navbar;