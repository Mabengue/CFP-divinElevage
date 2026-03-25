import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../../services/api';

export default function AnimalUpdate() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        numero_identification: '',
        nom: '',
        race: '',
        age: '',
        sexe: '',
        nombre: '',
        statut: 'vivant',
        nombre_restant: ''
    });

    useEffect(() => {
        api.get(`/animals/${slug}`)
            .then(res => {
                const data = res.data;
                setFormData({
                    numero_identification: data.numero_identification || '',
                    nom: data.nom || '',
                    race: data.race || '',
                    age: data.age || '',
                    sexe: data.sexe || '',
                    nombre: data.nombre ?? '',
                    statut: data.statut || 'vivant',
                    nombre_restant: data.nombre_restant ?? ''
                });
            })
            .catch(err => console.error(err));
    }, [slug]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.put(`/animals/${slug}`, formData);
            navigate('/dashboard/animaux');
        } catch (err) {
            console.error(err);
            alert('Erreur lors de la modification');
        }
    };

    return (
        <div className="p-4 md:p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-emerald-950 mb-8">Modifier l'Animal</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100 flex flex-col gap-6">
                <div>
                    <label className="block text-sm font-bold text-emerald-900 mb-2">Numéro d'identification *</label>
                    <input
                        type="text"
                        required
                        className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                        value={formData.numero_identification}
                        onChange={(e) => setFormData({ ...formData, numero_identification: e.target.value })}
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Nom</label>
                        <input
                            type="text"
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.nom}
                            onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Race</label>
                        <input
                            type="text"
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.race}
                            onChange={(e) => setFormData({ ...formData, race: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Age (en mois)</label>
                        <input
                            type="number"
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Sexe</label>
                        <select
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.sexe}
                            onChange={(e) => setFormData({ ...formData, sexe: e.target.value })}
                        >
                            <option value="">Sélectionner</option>
                            <option value="M">Mâle</option>
                            <option value="F">Femelle</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Nombre d'animaux</label>
                        <input
                            type="number"
                            min="0"
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.nombre}
                            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Statut</label>
                        <select
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.statut}
                            onChange={(e) => setFormData({ ...formData, statut: e.target.value })}
                        >
                            <option value="vivant">Vivant</option>
                            <option value="malade">Malade</option>
                            <option value="vendus">Vendus</option>
                            <option value="mort">Mort</option>
                        </select>
                    </div>
                    {formData.nombre !== '' && (
                        <div>
                            <label className="block text-sm font-bold text-emerald-900 mb-2">Nombre restant</label>
                            <input
                                type="number"
                                min="0"
                                className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                value={formData.nombre_restant}
                                onChange={(e) => setFormData({ ...formData, nombre_restant: e.target.value })}
                            />
                        </div>
                    )}
                </div>
                <div className="flex justify-end gap-4 mt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 font-bold text-emerald-700 bg-emerald-50 rounded-xl hover:bg-emerald-100">Annuler</button>
                    <button type="submit" className="px-6 py-3 font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700">Mettre à jour</button>
                </div>
            </form>
        </div>
    );
}
