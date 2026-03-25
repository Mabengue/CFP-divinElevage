import React from 'react';
import { motion } from 'motion/react';
import { Package, Search, Plus, ArrowDown, ArrowUp } from 'lucide-react';

const StockItem = ({ name, category, quantity, unit, status }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col justify-between">
    <div>
      <div className="flex justify-between items-start mb-4">
        <div className="bg-stone-50 p-3 rounded-xl text-stone-400">
          <Package className="w-6 h-6" />
        </div>
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
          status === 'OK' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
        }`}>
          {status}
        </span>
      </div>
      <h3 className="font-bold text-stone-900 text-lg">{name}</h3>
      <p className="text-stone-500 text-sm">{category}</p>
    </div>
    
    <div className="mt-8 flex justify-between items-end">
      <div>
        <p className="text-3xl font-bold text-stone-900">{quantity}</p>
        <p className="text-xs text-stone-400 font-bold uppercase tracking-widest">{unit}</p>
      </div>
      <div className="flex gap-2">
        <button className="p-2 bg-stone-50 text-stone-600 rounded-lg hover:bg-stone-100 transition-all">
          <ArrowDown className="w-4 h-4" />
        </button>
        <button className="p-2 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-all">
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

export default function Stocks() {
  const inventory = [
    { name: "Fourrage Sec", category: "Alimentation", quantity: "1,200", unit: "kg", status: "OK" },
    { name: "Mélange Céréales", category: "Alimentation", quantity: "150", unit: "kg", status: "Bas" },
    { name: "Vaccins Grippe", category: "Médical", quantity: "45", unit: "unités", status: "OK" },
    { name: "Seringues 10ml", category: "Matériel", quantity: "200", unit: "unités", status: "OK" },
    { name: "Sel à lécher", category: "Compléments", quantity: "12", unit: "blocs", status: "Bas" },
    { name: "Paille litière", category: "Matériel", quantity: "800", unit: "kg", status: "OK" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Gestion des Stocks</h2>
          <p className="text-stone-500 mt-1">Inventaire complet du matériel et des consommables.</p>
        </div>
        <button className="bg-[#1A3026] text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/10">
          <Plus className="w-5 h-5" />
          Nouvelle entrée
        </button>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input 
            type="text" 
            placeholder="Rechercher un article..." 
            className="w-full bg-white border border-stone-200 rounded-xl py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
          />
        </div>
        <select className="bg-white border border-stone-200 rounded-xl px-4 py-3 text-sm font-bold text-stone-600 outline-none focus:ring-2 focus:ring-emerald-500">
          <option>Toutes les catégories</option>
          <option>Alimentation</option>
          <option>Médical</option>
          <option>Matériel</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {inventory.map((item, idx) => (
          <StockItem key={idx} {...item} />
        ))}
      </div>
    </div>
  );
}
