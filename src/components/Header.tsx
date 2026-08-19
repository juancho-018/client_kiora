import React from 'react';
import { X } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export const Header: React.FC = () => {
  const { items, setAppStarted, searchQuery, setSearchQuery } = useCartStore();
  const itemCount = items.reduce((acc, item) => acc + item.cantidad, 0);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 py-3 sm:px-6 sm:py-6 bg-cream/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
        {/* Top row on mobile: logo + exit */}
        <div className="flex items-center justify-between w-full sm:w-auto">
          <div className="flex items-center">
            <img 
              src="/logo-kiora-vectorizado.png" 
              alt="Kiora" 
              className="w-10 h-10 sm:w-16 sm:h-16 object-contain"
            />
          </div>
          
          {/* Exit button - icon only on mobile */}
          <button
            onClick={() => setAppStarted(false)}
            className="sm:hidden bg-neutral-200/50 backdrop-blur-md text-neutral-600 p-2.5 rounded-xl active:scale-95 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex-1 w-full sm:max-w-xl relative group">
          <svg className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-strawberry-red transition-colors w-4 h-4 sm:w-5 sm:h-5 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="¿Qué se te antoja hoy?"
            className="w-full pl-10 sm:pl-14 pr-4 sm:pr-6 py-2.5 sm:py-4 bg-white/50 backdrop-blur-md border-2 border-transparent focus:border-strawberry-red/20 focus:bg-white rounded-xl sm:rounded-[2rem] outline-none transition-all text-sm sm:text-lg placeholder:text-neutral-400 shadow-sm"
          />
        </div>

        {/* Cancel Button - Desktop only (mobile version is in the top row) */}
        <button
          onClick={() => setAppStarted(false)}
          className="hidden sm:flex bg-neutral-200/50 backdrop-blur-md text-neutral-600 px-6 py-3 rounded-xl font-bold items-center gap-2 hover:bg-neutral-200 transition-all border border-transparent active:scale-95"
        >
          <X className="w-5 h-5" />
          <span className="text-sm uppercase tracking-wider">Salir</span>
        </button>
      </div>
    </header>
  );
};
