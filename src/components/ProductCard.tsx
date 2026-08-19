import React from 'react';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/cartStore';
import { type Product } from '../services/ProductService';
import { getImageUrl } from '../utils/getImageUrl';


interface Props {
  product: Product;
  onSelect: (p: Product) => void;
}

const Plus = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

export const ProductCard: React.FC<Props> = ({ product, onSelect }) => {
  const addItem = useCartStore((state) => state.addItem);
  const isAgotado = (product.stock_actual || 0) <= 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAgotado) {
      addItem(product);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => !isAgotado && onSelect(product)}
      className={`bg-white rounded-2xl sm:rounded-[2rem] overflow-hidden shadow-sm transition-all duration-300 flex flex-col p-0 border border-slate-200/60 ring-1 ring-slate-900/5 ${
        isAgotado ? 'cursor-not-allowed bg-slate-50 opacity-90' : 'hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer group'
      }`}
    >
      <div className="relative w-full h-[120px] sm:h-[180px] overflow-hidden bg-[#f5f0eb] mb-0 p-4 sm:p-6 flex items-center justify-center border-b border-slate-100/80">
        {isAgotado && (
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-slate-800/80 text-white text-[10px] sm:text-xs font-black uppercase tracking-wider px-3 sm:px-4 py-1 sm:py-1.5 rounded-full backdrop-blur-md shadow-lg border border-white/10">
            Agotado
          </div>
        )}
        <img
          src={getImageUrl(product.imagen_prod) || '/placeholder.png'}
          alt={product.nom_prod}
          className={`w-full h-full object-contain mix-blend-multiply transition-transform duration-500 ${isAgotado ? 'grayscale opacity-60' : 'group-hover:scale-110'}`}
        />
      </div>

      <div className="p-3 sm:p-5 pt-2 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-sm sm:text-lg font-black text-slate-800 line-clamp-2 leading-tight mb-2 sm:mb-3">{product.nom_prod}</h3>
        </div>

        <div className="flex items-center justify-between">
          <span className={`text-base sm:text-xl font-bold ${isAgotado ? 'text-slate-500' : 'text-strawberry-red'}`}>
            ${product.precio_prod.toLocaleString()}
          </span>

          <button
            onClick={handleAdd}
            disabled={isAgotado}
            className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-all duration-300 ${
              isAgotado 
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                : 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:-translate-y-1 hover:scale-110 active:scale-95'
            }`}
          >
            <Plus className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
