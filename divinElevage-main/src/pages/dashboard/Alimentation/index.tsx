import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import api from '../../../services/api';

export default function AlimentationIndex() {
    const [alimentations, setAlimentations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        api.get('/alimentations')
            .then(res => setAlimentations(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (slug: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet aliméntation ?')) {
            try {
                await api.delete(`/alimentations/${slug}`);
                setAlimentations(alimentations.filter((a: any) => a.slug !== slug));
            } catch (err) {
                console.error(err);
            }
        }
    };

    const filteredAlimentations = alimentations.filter((alim: any) =>
        alim.animal?.numero_identification?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alim.type_nourriture?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-emerald-950">Gestion de l'Alimentation</h1>
                    <p className="text-emerald-700/60 text-sm mt-1">Suivi des distributions alimentaires.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600/50" />
                        <input
                            type="text"
                            placeholder="Chercher animal ou nourriture..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Link
                        to="/dashboard/alimentation/create"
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
                                <th className="p-4 font-bold">Date Distribution</th>
                                <th className="p-4 font-bold">Animal</th>
                                <th className="p-4 font-bold">Type de Nourriture</th>
                                <th className="p-4 font-bold">Quantité</th>
                                <th className="p-4 font-bold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAlimentations.map((alim: any) => (
                                <tr key={alim.id} className="border-b border-emerald-50 hover:bg-emerald-50/50 transition">
                                    <td className="p-4 text-emerald-950 font-medium">{alim.date_distribution}</td>
                                    <td className="p-4">
                                        <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-xs font-mono font-bold">
                                            {alim.animal?.numero_identification || alim.animal_id}
                                        </span>
                                    </td>
                                    <td className="p-4 text-emerald-800">{alim.type_nourriture}</td>
                                    <td className="p-4 text-emerald-800">{alim.quantite}</td>
                                    <td className="p-4 flex justify-end gap-2">
                                        <Link to={`/dashboard/alimentation/update/${alim.slug}`} className="text-emerald-600 hover:text-emerald-800 p-2 bg-emerald-50 rounded-lg transition-colors">
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button onClick={() => handleDelete(alim.slug)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredAlimentations.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={5} className="p-12 text-center text-emerald-950/40 italic">
                                        Aucune distribution ne correspond à votre recherche.
                                    </td>
                                </tr>
                            )}
                            {loading && (
                                <tr>
                                    <td colSpan={5} className="p-12 text-center text-emerald-900/30">Chargement...</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
