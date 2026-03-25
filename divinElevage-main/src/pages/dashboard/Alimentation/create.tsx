import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';

export default function AlimentationCreate() {
    const navigate = useNavigate();
    const [animals, setAnimals] = useState([]);
    const [formData, setFormData] = useState({
        animal_id: '',
        date_distribution: '',
        type_nourriture: '',
        quantite: ''
    });

    useEffect(() => {
        api.get('/animals')
            .then(res => setAnimals(res.data))
            .catch(err => console.error(err));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/alimentations', formData);
            navigate('/dashboard/alimentation');
        } catch (err: any) {
            console.error("API Error:", err.response?.data);
            alert(`Erreur: ${err.response?.data?.message || "Impossible de sauvegarder l'alimentation"}`);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-emerald-950 mb-8">Ajouter une Alimentation</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100 flex flex-col gap-6">
                <div>
                    <label className="block text-sm font-bold text-emerald-900 mb-2">Animal *</label>
                    <select
                        required
                        className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                        value={formData.animal_id}
                        onChange={(e) => setFormData({ ...formData, animal_id: e.target.value })}
                    >
                        <option value="">Sélectionner un animal</option>
                        {animals.map((a: any) => (
                            <option key={a.id} value={a.id}>{a.numero_identification} - {a.nom}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-bold text-emerald-900 mb-2">Date de distribution *</label>
                    <input
                        type="date"
                        required
                        className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                        value={formData.date_distribution}
                        onChange={(e) => setFormData({ ...formData, date_distribution: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-emerald-900 mb-2">Type de Nourriture *</label>
                    <input
                        type="text"
                        required
                        className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                        value={formData.type_nourriture}
                        onChange={(e) => setFormData({ ...formData, type_nourriture: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-emerald-900 mb-2">Quantité *</label>
                    <input
                        type="text"
                        required
                        className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                        value={formData.quantite}
                        onChange={(e) => setFormData({ ...formData, quantite: e.target.value })}
                        placeholder="ex: 5 kg"
                    />
                </div>

                <div className="flex justify-end gap-4 mt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 font-bold text-emerald-700 bg-emerald-50 rounded-xl hover:bg-emerald-100">Annuler</button>
                    <button type="submit" className="px-6 py-3 font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700">Enregistrer</button>
                </div>
            </form>
        </div>
    );
}
