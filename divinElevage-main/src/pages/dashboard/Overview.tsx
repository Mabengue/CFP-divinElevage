import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, PawPrint, Package, ArrowUpRight, ArrowDownRight, Activity, AlertCircle, Plus, Edit, Weight } from 'lucide-react';
import api from '../../services/api';

const StatCard = ({ title, value, change, isPositive, icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="bg-emerald-50 p-3 rounded-xl text-emerald-700">
        {icon}
      </div>
      {change && (
        <div className={`flex items-center gap-1 text-sm font-bold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {change}%
        </div>
      )}
    </div>
    <p className="text-stone-500 text-sm font-medium">{title}</p>
    <h3 className="text-2xl font-bold text-stone-900 mt-1">{value}</h3>
  </div>
);

export default function Overview() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(res => setData(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-center text-stone-500 font-bold">Chargement du tableau de bord...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Tableau de bord</h2>
          <p className="text-stone-500 mt-1">Bienvenue, voici un aperçu de votre ranch aujourd'hui.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/dashboard/animaux/create" className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-emerald-700 transition shadow-lg shadow-emerald-900/10">
            <Plus className="w-4 h-4" /> Animal
          </Link>
          <Link to="/dashboard/info-variable/create" className="bg-white text-emerald-600 border border-emerald-100 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-emerald-50 transition shadow-sm">
            <Activity className="w-4 h-4" /> Suivi Santé
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatCard
          title="Total Animaux"
          value={data?.stats?.total_animals || 0}
          icon={<PawPrint className="w-6 h-6" />}
        />
        <StatCard
          title="Personnel"
          value={data?.stats?.total_staff || 0}
          icon={<Users className="w-6 h-6" />}
        />
        <StatCard
          title="Catalogue Aliments"
          value={data?.stats?.total_aliments || 0}
          icon={<Package className="w-6 h-6" />}
        />
        <StatCard
          title="Poids Moyen"
          value={data?.stats?.avg_weight ? `${data.stats.avg_weight} kg` : 'N/A'}
          icon={<Weight className="w-6 h-6" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-emerald-600" />
              <h3 className="text-xl font-bold text-stone-900">Activité Récente</h3>
            </div>
          </div>
          <div className="space-y-6">
            {(data?.recent_activities || []).map((item: any, idx: number) => (
              <div key={idx} className="flex gap-4 items-start">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${item.type === 'animal' ? 'bg-blue-500' :
                  item.type === 'stock' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`} />
                <div>
                  <p className="text-stone-900 font-medium">{item.text}</p>
                  <p className="text-stone-400 text-xs mt-1 uppercase font-bold tracking-widest">{item.time}</p>
                </div>
              </div>
            ))}
            {(!data?.recent_activities || data.recent_activities.length === 0) && (
              <p className="text-stone-400 italic">Aucune activité récente enregistrée.</p>
            )}
          </div>
        </div>

        <div className="bg-[#1A3026] p-8 rounded-3xl text-white shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xl font-bold">Rendement</h3>
            </div>
            <div className="space-y-4">
              <div className="bg-white/10 p-5 rounded-2xl border border-white/10">
                <p className="text-sm text-white/60">Productivité Globale</p>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-3xl font-bold">{data?.stats?.productivity || '85%'}</span>
                  <span className="text-emerald-400 text-sm font-bold mb-1 mb-1">+8%</span>
                </div>
              </div>
            </div>
          </div>
          <Link to="/dashboard/animaux" className="w-full mt-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-400 transition-all text-center">
            Gérer mon troupeau
          </Link>
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 text-emerald-600" />
            <h3 className="text-xl font-bold text-stone-900">Derniers Suivis (Santé & Poids)</h3>
          </div>
          <Link to="/dashboard/info-variable" className="text-emerald-600 text-sm font-bold hover:underline">
            Voir tout
          </Link>
        </div>
        <div className="overflow-x-auto -mx-6 md:mx-0">
          <div className="inline-block min-w-full align-middle px-6 md:px-0">
            <table className="min-w-full text-left border-collapse">
              <thead>
                <tr className="text-stone-400 text-[10px] uppercase font-bold tracking-widest border-b border-stone-100">
                  <th className="pb-4">Animal</th>
                  <th className="pb-4">Date</th>
                  <th className="pb-4">Poids (kg)</th>
                  <th className="pb-4">État de Santé</th>
                  <th className="pb-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-50">
                {(data?.health_tracking || []).map((info: any) => (
                  <tr key={info.id} className="hover:bg-stone-50/50 transition">
                    <td className="py-4">
                      <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded text-xs font-mono font-bold">
                        {info.animal?.numero_identification || 'N/A'}
                      </span>
                    </td>
                    <td className="py-4 text-stone-600 text-sm">{info.date}</td>
                    <td className="py-4 font-bold text-stone-900">{info.poids || '-'}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                                      ${info.etats_sante === 'Bon' || info.etats_sante === 'Excellente' ? 'bg-green-100 text-green-700' :
                          info.etats_sante === 'Malade' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                        {info.etats_sante}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <Link to={`/dashboard/info-variable/update/${info.slug}`} className="text-stone-400 hover:text-emerald-600 transition-colors inline-block p-1">
                        <Edit className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
                {(!data?.health_tracking || data.health_tracking.length === 0) && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-stone-400 italic">Aucun suivi récent.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
