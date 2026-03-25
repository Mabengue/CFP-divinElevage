import React from 'react';
import { motion } from 'motion/react';
import { Stethoscope, Calendar, FileText, Activity } from 'lucide-react';

const MedicalRecord = ({ date, animalId, treatment, doctor }: any) => (
  <div className="flex items-center justify-between p-6 bg-white rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-6">
      <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-700">
        <FileText className="w-6 h-6" />
      </div>
      <div>
        <p className="font-bold text-stone-900">{treatment}</p>
        <p className="text-sm text-stone-500">Animal #{animalId} • Par {doctor}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-bold text-stone-900">{date}</p>
      <p className="text-xs text-stone-400 uppercase tracking-widest mt-1">Effectué</p>
    </div>
  </div>
);

export default function Veterinary() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Suivi Vétérinaire</h2>
          <p className="text-stone-500 mt-1">Historique médical et interventions prévues.</p>
        </div>
        <button className="bg-[#1A3026] text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/10">
          <Calendar className="w-5 h-5" />
          Prendre RDV
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-stone-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-700" />
            Dernières interventions
          </h3>
          <div className="space-y-4">
            <MedicalRecord date="20 Fév 2024" animalId="B-402" treatment="Vaccination annuelle" doctor="Dr. Martin" />
            <MedicalRecord date="18 Fév 2024" animalId="O-112" treatment="Contrôle parasitaire" doctor="Dr. Martin" />
            <MedicalRecord date="15 Fév 2024" animalId="B-398" treatment="Soin podologique" doctor="Dr. Martin" />
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm h-fit">
          <h3 className="text-xl font-bold text-stone-900 mb-6">Prochains Rappels</h3>
          <div className="space-y-6">
            {[
              { date: "25 Fév", label: "Vaccination Veaux", status: "Urgent" },
              { date: "02 Mar", label: "Visite Sanitaire", status: "Prévu" },
              { date: "10 Mar", label: "Tonte de printemps", status: "Prévu" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="bg-stone-50 px-3 py-2 rounded-xl text-center min-w-[60px]">
                  <p className="text-xs font-bold text-stone-400 uppercase">{item.date.split(' ')[1]}</p>
                  <p className="text-lg font-bold text-stone-900 leading-none">{item.date.split(' ')[0]}</p>
                </div>
                <div>
                  <p className="font-bold text-stone-900">{item.label}</p>
                  <p className={`text-xs font-bold uppercase tracking-widest mt-0.5 ${item.status === 'Urgent' ? 'text-red-500' : 'text-stone-400'}`}>
                    {item.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
