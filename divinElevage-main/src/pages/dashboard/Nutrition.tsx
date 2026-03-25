import React from 'react';
import { motion } from 'motion/react';
import { Soup, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

const FeedingSchedule = ({ time, group, type, status }: any) => (
  <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-stone-100 shadow-sm">
    <div className="flex items-center gap-4">
      <div className="bg-stone-50 p-3 rounded-xl text-stone-400">
        <Clock className="w-5 h-5" />
      </div>
      <div>
        <p className="font-bold text-stone-900">{time}</p>
        <p className="text-sm text-stone-500">{group} • {type}</p>
      </div>
    </div>
    <div className={`flex items-center gap-2 ${status === 'Terminé' ? 'text-emerald-600' : 'text-orange-600'}`}>
      {status === 'Terminé' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
      <span className="text-sm font-bold">{status}</span>
    </div>
  </div>
);

export default function Nutrition() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-stone-900">Alimentation</h2>
        <p className="text-stone-500 mt-1">Gestion des rations et planning de nourrissage.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-stone-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-700" />
            Planning du jour
          </h3>
          <div className="space-y-4">
            <FeedingSchedule time="06:30" group="Bovins Secteur A" type="Fourrage Sec" status="Terminé" />
            <FeedingSchedule time="07:00" group="Ovins" type="Mélange Céréales" status="Terminé" />
            <FeedingSchedule time="12:00" group="Bovins Secteur B" type="Ensilage" status="En attente" />
            <FeedingSchedule time="18:00" group="Tous les secteurs" type="Compléments" status="Prévu" />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
          <h3 className="text-xl font-bold text-stone-900 mb-6">Stocks Critiques</h3>
          <div className="space-y-6">
            {[
              { label: "Fourrage Sec", level: 85, color: "bg-emerald-500" },
              { label: "Mélange Céréales", level: 12, color: "bg-red-500" },
              { label: "Compléments Vitamines", level: 45, color: "bg-yellow-500" },
              { label: "Ensilage Maïs", level: 60, color: "bg-emerald-500" }
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-bold text-stone-700">{item.label}</span>
                  <span className="text-stone-500">{item.level}%</span>
                </div>
                <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.level}%` }}
                    className={`h-full ${item.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-4 border-2 border-stone-100 text-stone-600 rounded-2xl font-bold hover:bg-stone-50 transition-all">
            Commander du stock
          </button>
        </div>
      </div>
    </div>
  );
}
