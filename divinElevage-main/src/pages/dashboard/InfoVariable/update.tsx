import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../../services/api';

export default function InfoVariableUpdate() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [animals, setAnimals] = useState([]);
    const [formData, setFormData] = useState({
        animal_id: '',
        date: '',
        poids: '',
        etats_sante: '',
        plus_infos: ''
    });

    useEffect(() => {
        api.get('/animals')
            .then(res => setAnimals(res.data))
            .catch(err => console.error(err));

        api.get(`/information-variables/${slug}`)
            .then(res => {
                const data = res.data;
                setFormData({
                    animal_id: data.animal_id || '',
                    date: data.date || '',
                    poids: data.poids || '',
                    etats_sante: data.etats_sante || '',
                    plus_infos: data.plus_infos || ''
                });
            })
            .catch(err => console.error(err));
    }, [slug]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put(`/information-variables/${slug}`, formData);
            navigate('/dashboard/info-variable');
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la modification');
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold text-emerald-950 mb-8">Modifier le Suivi</h1>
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
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Date *</label>
                        <input
                            type="date"
                            required
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Poids (kg)</label>
                        <input
                            type="number"
                            step="0.01"
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.poids}
                            onChange={(e) => setFormData({ ...formData, poids: e.target.value })}
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-bold text-emerald-900 mb-2">État de santé</label>
                    <input
                        type="text"
                        className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                        value={formData.etats_sante}
                        onChange={(e) => setFormData({ ...formData, etats_sante: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold text-emerald-900 mb-2">Informations Supplémentaires</label>
                    <textarea
                        className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none min-h-[100px]"
                        value={formData.plus_infos}
                        onChange={(e) => setFormData({ ...formData, plus_infos: e.target.value })}
                    ></textarea>
                </div>

                <div className="flex justify-end gap-4 mt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 font-bold text-emerald-700 bg-emerald-50 rounded-xl hover:bg-emerald-100">Annuler</button>
                    <button type="submit" className="px-6 py-3 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700">Mettre à jour</button>
                </div>
            </form>
        </div>
    );
}
