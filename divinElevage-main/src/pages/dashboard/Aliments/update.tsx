import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import api from '../../../services/api';

export default function AlimentUpdate() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        nom: '',
        fournisseur: '',
        prix_unit: '',
        unite: 'kg',
        min_stock: '0',
        date_peremption: ''
    });

    useEffect(() => {
        api.get(`/aliments/${slug}`)
            .then(res => {
                const data = res.data;
                setFormData({
                    nom: data.nom || '',
                    fournisseur: data.fournisseur || '',
                    prix_unit: data.prix_unit || '',
                    unite: data.unite || 'kg',
                    min_stock: data.min_stock || '0',
                    date_peremption: data.date_peremption || ''
                });
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [slug]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put(`/aliments/${slug}`, formData);
            navigate('/dashboard/aliments');
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la mise à jour de l\'aliment.');
        }
    };

    if (loading) return <div className="p-8 text-center text-stone-500 font-bold">Chargement...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/dashboard/aliments')}
                    className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-all"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                    <h2 className="text-3xl font-bold text-stone-900">Modifier l'Aliment</h2>
                    <p className="text-stone-500 mt-1">Mettre à jour les informations du catalogue.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Nom de l'aliment</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                            placeholder="Ex: Maïs Concassé"
                            value={formData.nom}
                            onChange={e => setFormData({ ...formData, nom: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Fournisseur</label>
                        <input
                            type="text"
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                            placeholder="Nom du fournisseur"
                            value={formData.fournisseur}
                            onChange={e => setFormData({ ...formData, fournisseur: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Unité</label>
                        <select
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-bold text-stone-700"
                            value={formData.unite}
                            onChange={e => setFormData({ ...formData, unite: e.target.value })}
                        >
                            <option value="kg">Kilogramme (kg)</option>
                            <option value="g">Gramme (g)</option>
                            <option value="l">Litre (l)</option>
                            <option value="sac">Sac</option>
                            <option value="bloc">Bloc</option>
                            <option value="unite">Unité</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Prix Unitaire (FCFA)</label>
                        <input
                            type="number"
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                            placeholder="0"
                            value={formData.prix_unit}
                            onChange={e => setFormData({ ...formData, prix_unit: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Stock Minimum d'Alerte</label>
                        <input
                            type="number"
                            required
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                            value={formData.min_stock}
                            onChange={e => setFormData({ ...formData, min_stock: e.target.value })}
                        />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Date de Péremption (Facultatif)</label>
                        <input
                            type="date"
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                            value={formData.date_peremption}
                            onChange={e => setFormData({ ...formData, date_peremption: e.target.value })}
                        />
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-2"
                    >
                        <Save className="w-5 h-5" />
                        Mettre à jour l'Aliment
                    </button>
                </div>
            </form>
        </div>
    );
}
