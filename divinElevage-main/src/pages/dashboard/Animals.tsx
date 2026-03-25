import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Plus, Heart, Activity } from 'lucide-react';

const AnimalRow = ({ id, type, breed, age, status, health }: any) => (
  <tr className="border-b border-stone-100 hover:bg-stone-50 transition-colors">
    <td className="py-4 px-4 font-bold text-stone-900">#{id}</td>
    <td className="py-4 px-4 text-stone-600">{type}</td>
    <td className="py-4 px-4 text-stone-600">{breed}</td>
    <td className="py-4 px-4 text-stone-600">{age}</td>
    <td className="py-4 px-4">
      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
        status === 'Actif' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'
      }`}>
        {status}
      </span>
    </td>
    <td className="py-4 px-4">
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${health === 'Excellent' ? 'bg-emerald-500' : 'bg-yellow-500'}`} />
        <span className="text-sm text-stone-600">{health}</span>
      </div>
    </td>
  </tr>
);

export default function Animals() {
  const animals = [
    { id: "B-402", type: "Bovin", breed: "Charolaise", age: "3 ans", status: "Actif", health: "Excellent" },
    { id: "B-405", type: "Bovin", breed: "Limousine", age: "2 ans", status: "Repos", health: "Stable" },
    { id: "O-112", type: "Ovin", breed: "Mérinos", age: "1 an", status: "Actif", health: "Excellent" },
    { id: "C-089", type: "Caprin", breed: "Alpine", age: "4 ans", status: "Actif", health: "Excellent" },
    { id: "B-398", type: "Bovin", breed: "Aubrac", age: "5 ans", status: "Actif", health: "Stable" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Gestion des animaux</h2>
          <p className="text-stone-500 mt-1">Suivi en temps réel de votre cheptel.</p>
        </div>
        <button className="bg-[#1A3026] text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/10">
          <Plus className="w-5 h-5" />
          Enregistrer un animal
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-stone-100 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input 
              type="text" 
              placeholder="Rechercher par ID ou race..." 
              className="w-full bg-stone-50 border-none rounded-xl py-3 pl-11 pr-4 text-sm focus:ring-2 focus:ring-emerald-500 transition-all"
            />
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-3 bg-stone-50 text-stone-600 rounded-xl text-sm font-bold hover:bg-stone-100 transition-all">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
            <button className="flex items-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-bold hover:bg-emerald-100 transition-all">
              <Activity className="w-4 h-4" />
              Stats Santé
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50/50">
                <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">ID</th>
                <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Type</th>
                <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Race</th>
                <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Âge</th>
                <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Statut</th>
                <th className="py-4 px-4 text-xs font-bold text-stone-400 uppercase tracking-widest">Santé</th>
              </tr>
            </thead>
            <tbody>
              {animals.map((animal) => (
                <AnimalRow key={animal.id} {...animal} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
