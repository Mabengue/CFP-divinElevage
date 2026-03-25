import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, PackageCheck, Search, ArrowUpRight, ArrowDownRight, RefreshCcw } from 'lucide-react';
import api from '../../../services/api';

export default function StocksIndex() {
    const [movements, setMovements] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        api.get('/stock-movements')
            .then(res => setMovements(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (slug: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce mouvement de stock ?')) {
            try {
                await api.delete(`/stock-movements/${slug}`);
                setMovements(movements.filter((m: any) => m.slug !== slug));
            } catch (err) {
                console.error(err);
            }
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'entre': return <ArrowUpRight className="w-4 h-4 text-emerald-600" />;
            case 'sorti': return <ArrowDownRight className="w-4 h-4 text-red-600" />;
            case 'ajustement': return <RefreshCcw className="w-4 h-4 text-amber-600" />;
            default: return null;
        }
    };

    const getTypeStyle = (type: string) => {
        switch (type) {
            case 'entre': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
            case 'sorti': return 'bg-red-50 text-red-700 border-red-100';
            case 'ajustement': return 'bg-amber-50 text-amber-700 border-amber-100';
            default: return 'bg-stone-50 text-stone-700 border-stone-100';
        }
    };

    const filteredMovements = movements.filter((mov: any) =>
        mov.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mov.statut?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mov.aliments?.some((a: any) => a.nom?.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="space-y-8 p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-3xl font-bold text-stone-900">Mouvements de Stock</h2>
                    <p className="text-stone-500 mt-1">Historique des entrées, sorties et ajustements d'aliments.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                            type="text"
                            placeholder="Chercher type ou aliment..."
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white text-sm"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Link
                        to="/dashboard/stocks/create"
                        className="bg-[#1A3026] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-900 transition-all flex items-center gap-2 shadow-lg shadow-emerald-900/10 whitespace-nowrap"
                    >
                        <Plus className="w-5 h-5" />
                        Nouveau Mouvement
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[900px]">
                        <thead>
                            <tr className="bg-stone-50 text-stone-500 border-b border-stone-200 uppercase text-[10px] font-bold tracking-widest">
                                <th className="p-6">Date & Statut</th>
                                <th className="p-6">Type</th>
                                <th className="p-6">Aliment(s)</th>
                                <th className="p-6">Quantité</th>
                                <th className="p-6">Stock Après</th>
                                <th className="p-6 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-100">
                            {filteredMovements.map((mov: any) => (
                                <tr key={mov.id} className="hover:bg-stone-50/50 transition">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-stone-50 p-2.5 rounded-xl text-stone-400 border border-stone-200">
                                                <PackageCheck className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-stone-900">{new Date(mov.date_mouvement).toLocaleDateString()}</p>
                                                <p className="text-xs text-stone-500 font-medium uppercase tracking-tighter">{mov.statut || 'Terminé'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${getTypeStyle(mov.type)}`}>
                                            {getTypeIcon(mov.type)}
                                            {mov.type}
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex flex-wrap gap-1">
                                            {mov.aliments?.map((a: any) => (
                                                <span key={a.id} className="bg-stone-100 text-stone-600 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
                                                    {a.nom}
                                                </span>
                                            )) || <span className="text-stone-300 italic text-xs font-bold uppercase">Aucun</span>}
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <p className={`font-bold ${mov.type === 'entre' ? 'text-emerald-600' : mov.type === 'sorti' ? 'text-red-600' : 'text-stone-900'}`}>
                                            {mov.type === 'sorti' ? '-' : '+'}{mov.quantite}
                                        </p>
                                    </td>
                                    <td className="p-6 font-bold text-stone-900">{mov.qte_after_mouvement}</td>
                                    <td className="p-6">
                                        <div className="flex justify-end gap-2">
                                            <Link to={`/dashboard/stocks/update/${mov.slug}`} className="p-2 text-stone-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                                                <Edit className="w-4 h-4" />
                                            </Link>
                                            <button onClick={() => handleDelete(mov.slug)} className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredMovements.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-stone-400 font-medium">
                                        Aucun mouvement ne correspond à votre recherche.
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
