import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, UserCircle } from 'lucide-react';
import api from '../../../services/api';

export default function EmployeesIndex() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        api.get('/users')
            .then(res => {
                setEmployees(res.data.filter((u: any) => u.role !== 'user'));
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (slug: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
            try {
                await api.delete(`/users/${slug}`);
                setEmployees(employees.filter((e: any) => e.slug !== slug));
            } catch (err) {
                console.error(err);
            }
        }
    };

    const filteredEmployees = employees.filter((emp: any) =>
        emp.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.role?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-emerald-950">Gestion du Personnel</h1>
                    <p className="text-emerald-700/60 text-sm mt-1">Liste des collaborateurs et intervenants.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600/50" />
                        <input
                            type="text"
                            placeholder="Rechercher un membre..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Link
                        to="/dashboard/employes/create"
                        className="bg-emerald-600 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-emerald-700 transition shadow-sm"
                    >
                        <Plus className="w-5 h-5" />
                        Ajouter
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-emerald-50 text-emerald-900 border-b border-emerald-100 uppercase text-xs tracking-wider">
                                <th className="p-4 font-bold">Collaborateur</th>
                                <th className="p-4 font-bold">Rôle</th>
                                <th className="p-4 font-bold">Téléphone</th>
                                <th className="p-4 font-bold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmployees.map((emp: any) => (
                                <tr key={emp.id} className="border-b border-emerald-50 hover:bg-emerald-50/50 transition">
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                                                <UserCircle className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-emerald-950 font-medium">{emp.name}</p>
                                                <p className="text-emerald-700/50 text-xs">{emp.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider
                                        ${emp.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                                                emp.role === 'veterinaire' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-emerald-100 text-emerald-700'}`}>
                                            {emp.role}
                                        </span>
                                    </td>
                                    <td className="p-4 text-emerald-800 text-sm">{emp.phone || '-'}</td>
                                    <td className="p-4 flex justify-end gap-2">
                                        <Link to={`/dashboard/employes/update/${emp.slug}`} className="text-emerald-600 hover:text-emerald-800 p-2 bg-emerald-50 rounded-lg transition-colors">
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button onClick={() => handleDelete(emp.slug)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredEmployees.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={4} className="p-12 text-center text-emerald-950/40 italic">
                                        Aucun membre ne correspond à votre recherche.
                                    </td>
                                </tr>
                            )}
                            {loading && (
                                <tr>
                                    <td colSpan={4} className="p-12 text-center text-emerald-900/30">Chargement...</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
