
import React from 'react';
import { ShoppingCart, Star } from 'lucide-react';
import { PRODUCTS } from '../constants';

const ShopView: React.FC = () => {
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h2 className="text-4xl font-black italic tracking-tighter">MNFP STORE</h2>
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Premium Assets for Growth</p>
        </div>
        <div className="glass p-3 rounded-2xl flex items-center gap-2">
          <ShoppingCart size={18} className="text-indigo-400" />
          <span className="text-sm font-bold">2 Items</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="bg-zinc-900/40 border border-white/5 rounded-[2rem] overflow-hidden group hover:border-indigo-500/30 transition-all flex flex-col">
            <div className="aspect-square relative overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-[8px] font-bold uppercase text-indigo-300">
                {product.category}
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center gap-1 mb-1 text-yellow-500">
                <Star size={10} fill="currentColor" />
                <span className="text-[10px] font-bold text-zinc-400">4.9 (120+)</span>
              </div>
              <h3 className="font-bold text-xs uppercase tracking-tight mb-1 line-clamp-1">{product.name}</h3>
              <p className="text-[10px] text-zinc-500 line-clamp-2 mb-4 leading-tight">{product.description}</p>
              
              <div className="mt-auto flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[8px] text-zinc-500 uppercase font-black tracking-widest">Price</span>
                  <span className="text-lg font-black italic tracking-tighter text-indigo-400">${product.price}</span>
                </div>
                <button className="bg-white text-black px-4 py-2 rounded-2xl text-[10px] font-black hover:bg-zinc-200 active:scale-95 transition-all">
                  GET
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass p-6 rounded-[2.5rem] bg-indigo-600/10 border-indigo-500/20 mt-8">
        <h4 className="font-black italic text-xl mb-2">PARTNERSHIP PROGRAM</h4>
        <p className="text-zinc-400 text-xs mb-4">Join our global network of distributors and scale MNFP services in your region.</p>
        <button className="w-full bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 transition-colors">
          BECOME A PARTNER
        </button>
      </div>
    </div>
  );
};

export default ShopView;
