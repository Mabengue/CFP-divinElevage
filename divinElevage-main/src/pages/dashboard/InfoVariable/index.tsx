import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Activity } from 'lucide-react';
import api from '../../../services/api';

export default function InfoVariableIndex() {
    const [infos, setInfos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        api.get('/information-variables')
            .then(res => setInfos(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (slug: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cette information ?')) {
            try {
                await api.delete(`/information-variables/${slug}`);
                setInfos(infos.filter((i: any) => i.slug !== slug));
            } catch (err) {
                console.error(err);
            }
        }
    };

    const filteredInfos = infos.filter((info: any) =>
        info.animal?.numero_identification?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        info.etats_sante?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        info.plus_infos?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-emerald-950">Suivi Santé / Poids</h1>
                    <p className="text-emerald-700/60 text-sm mt-1">Historique des mesures et états de santé des animaux.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600/50" />
                        <input
                            type="text"
                            placeholder="Rechercher (animal, état...)"
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Link
                        to="/dashboard/info-variable/create"
                        className="bg-emerald-600 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:bg-emerald-700 transition shadow-sm"
                    >
                        <Plus className="w-5 h-5" />
                        Ajouter
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-emerald-50 text-emerald-900 border-b border-emerald-100 uppercase text-xs tracking-wider">
                                <th className="p-4 font-bold">Date</th>
                                <th className="p-4 font-bold">Animal</th>
                                <th className="p-4 font-bold text-center">Poids</th>
                                <th className="p-4 font-bold">État de santé</th>
                                <th className="p-4 font-bold">Observations</th>
                                <th className="p-4 font-bold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInfos.map((info: any) => (
                                <tr key={info.id} className="border-b border-emerald-50 hover:bg-emerald-50/50 transition">
                                    <td className="p-4 text-emerald-950 font-medium whitespace-nowrap">{info.date}</td>
                                    <td className="p-4">
                                        <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-xs font-mono font-bold">
                                            {info.animal?.numero_identification || info.animal_id}
                                        </span>
                                    </td>
                                    <td className="p-4 text-center">
                                        <span className="text-emerald-900 font-bold">{info.poids || '-'}</span>
                                        <span className="text-[10px] text-emerald-600 ml-1 italic">kg</span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <Activity className="w-3 h-3 text-emerald-500" />
                                            <span className="text-emerald-800 text-sm">{info.etats_sante || '-'}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-emerald-800 text-xs italic truncate max-w-[200px]" title={info.plus_infos}>{info.plus_infos || '-'}</td>
                                    <td className="p-4 flex justify-end gap-2">
                                        <Link to={`/dashboard/info-variable/update/${info.slug}`} className="text-emerald-600 hover:text-emerald-800 p-2 bg-emerald-50 rounded-lg transition-colors">
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button onClick={() => handleDelete(info.slug)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredInfos.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-emerald-950/40 italic">
                                        Aucun enregistrement ne correspond à votre recherche.
                                    </td>
                                </tr>
                            )}
                            {loading && (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-emerald-900/30">Chargement...</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
