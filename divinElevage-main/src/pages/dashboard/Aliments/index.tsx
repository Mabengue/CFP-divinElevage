import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Utensils, Search } from 'lucide-react';
import api from '../../../services/api';

export default function AlimentsIndex() {
    const [aliments, setAliments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        api.get('/aliments')
            .then(res => setAliments(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (slug: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet aliment ?')) {
            try {
                await api.delete(`/aliments/${slug}`);
                setAliments(aliments.filter((a: any) => a.slug !== slug));
            } catch (err) {
                console.error(err);
            }
        }
    };

    const filteredAliments = aliments.filter((aliment: any) =>
        aliment.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        aliment.fournisseur?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-3xl font-bold text-stone-900">Catalogue des Aliments</h2>
                    <p className="text-stone-500 mt-1">Gérez vos types de nourriture, prix et stocks minimums.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                            type="text"
                            placeholder="Rechercher un aliment..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Link
                        to="/dashboard/aliments/create"
                        className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/10 whitespace-nowrap"
                    >
                        <Plus className="w-5 h-5" />
                        Ajouter
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-stone-50 text-stone-500 border-b border-stone-200 uppercase text-[10px] font-bold tracking-widest">
                                <th className="p-6">Nom / Fournisseur</th>
                                <th className="p-6">Unité</th>
                                <th className="p-6">Prix Unitaire</th>
                                <th className="p-6">Stock Min.</th>
                                <th className="p-6">Péremption</th>
                                <th className="p-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                            {filteredAliments.map((aliment: any) => (
                                <tr key={aliment.id} className="hover:bg-stone-50/50 transition">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600">
                                                <Utensils className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-stone-900">{aliment.nom}</p>
                                                <p className="text-xs text-stone-500">{aliment.fournisseur || 'N/A'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6 font-bold text-stone-600 text-sm uppercase">{aliment.unite}</td>
                                    <td className="p-6">
                                        <span className="bg-stone-50 px-3 py-1 rounded-lg text-sm font-bold text-stone-900 border border-stone-200">
                                            {aliment.prix_unit ? `${Number(aliment.prix_unit).toLocaleString()} FCFA` : 'N/A'}
                                        </span>
                                    </td>
                                    <td className="p-6 text-stone-600 font-bold">{aliment.min_stock}</td>
                                    <td className="p-6 text-stone-500 text-sm">{aliment.date_peremption || 'Non définie'}</td>
                                    <td className="p-6">
                                        <div className="flex justify-end gap-2">
                                            <Link to={`/dashboard/aliments/update/${aliment.slug}`} className="p-2 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                                                <Edit className="w-4 h-4" />
                                            </Link>
                                            <button onClick={() => handleDelete(aliment.slug)} className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredAliments.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-stone-400 font-medium">
                                        Aucun aliment ne correspond à votre recherche.
                                    </td>
                                </tr>
                            )}
                            {loading && (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-stone-400 text-sm italic">Chargement...</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
