import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import api from '../../../services/api';

export default function AnimalsIndex() {
    const [animals, setAnimals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        api.get('/animals')
            .then(res => setAnimals(res.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (slug: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet animal ?')) {
            try {
                await api.delete(`/animals/${slug}`);
                setAnimals(animals.filter((a: any) => a.slug !== slug));
            } catch (err) {
                console.error(err);
            }
        }
    };

    const filteredAnimals = animals.filter((animal: any) =>
        animal.numero_identification?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        animal.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        animal.race?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-emerald-950">Gestion des Animaux</h1>
                    <p className="text-emerald-700/60 text-sm mt-1">Liste de tous vos animaux avec recherche multicritère.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-emerald-600/50" />
                        <input
                            type="text"
                            placeholder="Rechercher un animal..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Link
                        to="/dashboard/animaux/create"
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
                                <th className="p-4 font-bold">N° Identification</th>
                                <th className="p-4 font-bold">Nom</th>
                                <th className="p-4 font-bold">Race</th>
                                <th className="p-4 font-bold">Age</th>
                                <th className="p-4 font-bold text-center">Statut</th>
                                <th className="p-4 font-bold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAnimals.map((animal: any) => (
                                <tr key={animal.id} className="border-b border-emerald-50 hover:bg-emerald-50/50 transition">
                                    <td className="p-4">
                                        <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded text-xs font-mono font-bold">
                                            {animal.numero_identification}
                                        </span>
                                    </td>
                                    <td className="p-4 text-emerald-950 font-medium">{animal.nom || '-'}</td>
                                    <td className="p-4 text-emerald-800">{animal.race || '-'}</td>
                                    <td className="p-4 text-emerald-800">{animal.age || '-'}</td>
                                    <td className="p-4 text-center">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide
                                        ${animal.statut === 'vivant' ? 'bg-green-100 text-green-800' :
                                                animal.statut === 'mort' ? 'bg-red-100 text-red-800' :
                                                    animal.statut === 'malade' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-blue-100 text-blue-800'}`}>
                                            {animal.statut}
                                        </span>
                                    </td>
                                    <td className="p-4 flex justify-end gap-2">
                                        <Link to={`/dashboard/animaux/update/${animal.slug}`} className="text-emerald-600 hover:text-emerald-800 p-2 bg-emerald-50 rounded-lg transition-colors">
                                            <Edit className="w-4 h-4" />
                                        </Link>
                                        <button onClick={() => handleDelete(animal.slug)} className="text-red-500 hover:text-red-700 p-2 bg-red-50 rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredAnimals.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="p-4 bg-emerald-50 rounded-full text-emerald-600">
                                                <Search className="w-8 h-8 opacity-20" />
                                            </div>
                                            <p className="text-emerald-900/40 font-medium font-bold">Aucun animal ne correspond à votre recherche.</p>
                                        </div>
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
