import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import api from '../../../services/api';

export default function StockUpdate() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [aliments, setAliments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        date_mouvement: '',
        type: 'entre',
        statut: 'Terminé',
        quantite: '',
        qte_after_mouvement: '',
        raison: '',
        aliment_ids: []
    });

    useEffect(() => {
        // Fetch all aliments for the dropdown
        api.get('/aliments').then(res => setAliments(res.data));

        // Fetch current movement data
        api.get(`/stock-movements/${slug}`)
            .then(res => {
                const data = res.data;
                setFormData({
                    date_mouvement: data.date_mouvement ? data.date_mouvement.split('T')[0] : '',
                    type: data.type || 'entre',
                    statut: data.statut || 'Terminé',
                    quantite: data.quantite || '',
                    qte_after_mouvement: data.qte_after_mouvement || '',
                    raison: data.raison || '',
                    aliment_ids: data.aliments?.map((a: any) => a.id.toString()) || []
                });
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [slug]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put(`/stock-movements/${slug}`, formData);
            navigate('/dashboard/stocks');
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la mise à jour du mouvement.');
        }
    };

    if (loading) return <div className="p-8 text-center text-stone-500 font-bold">Chargement...</div>;

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/dashboard/stocks')}
                    className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-all"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                <div>
                    <h2 className="text-3xl font-bold text-stone-900">Modifier le Mouvement</h2>
                    <p className="text-stone-500 mt-1">Mettre à jour les informations du mouvement de stock.</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Type de Mouvement</label>
                        <select
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-bold text-stone-700"
                            value={formData.type}
                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option value="entre">Entrée Stock</option>
                            <option value="sorti">Sortie Stock</option>
                            <option value="ajustement">Ajustement</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Date</label>
                        <input
                            type="date"
                            required
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                            value={formData.date_mouvement}
                            onChange={e => setFormData({ ...formData, date_mouvement: e.target.value })}
                        />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Aliment Concerné</label>
                        <select
                            multiple
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-bold text-stone-700 min-h-[100px]"
                            value={formData.aliment_ids}
                            onChange={e => {
                                const values = Array.from(e.target.selectedOptions, option => option.value);
                                setFormData({ ...formData, aliment_ids: values });
                            }}
                        >
                            {aliments.map((a: any) => (
                                <option key={a.id} value={a.id}>{a.nom} ({a.unite})</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Quantité</label>
                        <input
                            type="number"
                            required
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                            placeholder="0"
                            value={formData.quantite}
                            onChange={e => setFormData({ ...formData, quantite: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Stock Après Mouvement</label>
                        <input
                            type="number"
                            required
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none font-bold text-emerald-700"
                            placeholder="Calculé ou saisi"
                            value={formData.qte_after_mouvement}
                            onChange={e => setFormData({ ...formData, qte_after_mouvement: e.target.value })}
                        />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                        <label className="text-xs font-bold text-stone-500 uppercase tracking-widest ml-1">Raison / Commentaire</label>
                        <textarea
                            className="w-full bg-stone-50 border border-stone-200 rounded-2xl py-3 px-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none min-h-[100px]"
                            placeholder="Détails..."
                            value={formData.raison}
                            onChange={e => setFormData({ ...formData, raison: e.target.value })}
                        ></textarea>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full bg-[#1A3026] text-white py-4 rounded-2xl font-bold hover:bg-emerald-900 transition-all shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-2"
                    >
                        <Save className="w-5 h-5" />
                        Mettre à jour le Mouvement
                    </button>
                </div>
            </form>
        </div>
    );
}
