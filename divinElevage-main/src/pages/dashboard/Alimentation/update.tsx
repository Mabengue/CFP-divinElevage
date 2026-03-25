import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../../services/api';

export default function AlimentationUpdate() {
    const { slug } = useParams();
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

        api.get(`/alimentations/${slug}`)
            .then(res => {
                const data = res.data;
                setFormData({
                    animal_id: data.animal_id || '',
                    date_distribution: data.date_distribution || '',
                    type_nourriture: data.type_nourriture || '',
                    quantite: data.quantite || ''
                });
            })
            .catch(err => console.error(err));
    }, [slug]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put(`/alimentations/${slug}`, formData);
            navigate('/dashboard/alimentation');
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la modification');
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-emerald-950 mb-8">Modifier l'Alimentation</h1>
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
                    />
                </div>

                <div className="flex justify-end gap-4 mt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 font-bold text-emerald-700 bg-emerald-50 rounded-xl hover:bg-emerald-100">Annuler</button>
                    <button type="submit" className="px-6 py-3 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700">Mettre à jour</button>
                </div>
            </form>
        </div>
    );
}
