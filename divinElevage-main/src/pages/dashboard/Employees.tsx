import React from 'react';
import { motion } from 'motion/react';
import { Plus, Phone, Mail } from 'lucide-react';

const EmployeeCard = ({ name, role, salary, phone, email, tags, initials }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
  >
    <div className="flex justify-between items-start mb-6">
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700 font-bold text-lg border border-emerald-100">
          {initials}
        </div>
        <div>
          <h3 className="font-bold text-stone-900 text-lg">{name}</h3>
          <p className="text-stone-500 text-sm">{role}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-bold text-emerald-900">{salary} €/mois</p>
      </div>
    </div>

    <div className="space-y-3 mb-6">
      <div className="flex items-center gap-3 text-stone-600">
        <Phone className="w-4 h-4" />
        <span className="text-sm">{phone}</span>
      </div>
      <div className="flex items-center gap-3 text-stone-600">
        <Mail className="w-4 h-4" />
        <span className="text-sm">{email}</span>
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      {tags.map((tag: string) => (
        <span key={tag} className="px-3 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-medium border border-stone-200">
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

export default function Employees() {
  const employees = [
    {
      name: "Jean Dupont",
      role: "Chef de ranch",
      salary: "2 800",
      phone: "+33 6 12 34 56 78",
      email: "jean@divin-elevage.fr",
      initials: "JD",
      tags: ["Supervision", "Alimentation bovins"]
    },
    {
      name: "Marie Laurent",
      role: "Palefrenier",
      salary: "2 200",
      phone: "+33 6 98 76 54 32",
      email: "marie@divin-elevage.fr",
      initials: "ML",
      tags: ["Soins chevaux", "Exercice"]
    },
    {
      name: "Paul Moreau",
      role: "Berger",
      salary: "2 000",
      phone: "+33 6 55 44 33 22",
      email: "paul@divin-elevage.fr",
      initials: "PM",
      tags: ["Pâturage", "Tonte"]
    },
    {
      name: "Dr. Martin",
      role: "Vétérinaire",
      salary: "3 500",
      phone: "+33 6 11 22 33 44",
      email: "dr.martin@vet.fr",
      initials: "DM",
      tags: ["Consultations", "Vaccinations"]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-stone-900">Gestion des employés</h2>
          <p className="text-stone-500 mt-1">4 membres de l'équipe</p>
        </div>
        <button className="bg-[#1A3026] text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/10">
          <Plus className="w-5 h-5" />
          Ajouter un employé
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {employees.map((emp, idx) => (
          <EmployeeCard key={idx} {...emp} />
        ))}
      </div>
    </div>
  );
}
