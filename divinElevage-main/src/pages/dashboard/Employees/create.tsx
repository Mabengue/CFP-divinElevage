import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';

export default function EmployeeCreate() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        cni: '',
        role: 'employe',
        poste: '',
        salaire: '',
        specialite: '',
        details: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/users', formData);
            navigate('/dashboard/employes');
        } catch (err: any) {
            console.error("API Error:", err.response?.data);
            alert(`Erreur: ${err.response?.data?.message || "Impossible de sauvegarder le membre du personnel"}`);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-emerald-950 mb-8">Ajouter un Membre du Personnel</h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-sm border border-emerald-100 flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Nom *</label>
                        <input
                            type="text"
                            required
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Email *</label>
                        <input
                            type="email"
                            required
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Mot de passe *</label>
                        <input
                            type="password"
                            required
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Rôle *</label>
                        <select
                            required
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="employe">Employé</option>
                            <option value="veterinaire">Vétérinaire</option>
                            <option value="admin">Administrateur</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">Téléphone</label>
                        <input
                            type="text"
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-emerald-900 mb-2">CNI</label>
                        <input
                            type="text"
                            className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                            value={formData.cni}
                            onChange={(e) => setFormData({ ...formData, cni: e.target.value })}
                        />
                    </div>

                    {formData.role === 'employe' && (
                        <>
                            <div>
                                <label className="block text-sm font-bold text-emerald-900 mb-2">Poste</label>
                                <input
                                    type="text"
                                    className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={formData.poste}
                                    onChange={(e) => setFormData({ ...formData, poste: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-emerald-900 mb-2">Salaire</label>
                                <input
                                    type="number"
                                    className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={formData.salaire}
                                    onChange={(e) => setFormData({ ...formData, salaire: e.target.value })}
                                />
                            </div>
                        </>
                    )}

                    {formData.role === 'veterinaire' && (
                        <>
                            <div>
                                <label className="block text-sm font-bold text-emerald-900 mb-2">Spécialité</label>
                                <input
                                    type="text"
                                    className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={formData.specialite}
                                    onChange={(e) => setFormData({ ...formData, specialite: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-emerald-900 mb-2">Détails</label>
                                <input
                                    type="text"
                                    className="w-full bg-emerald-50 border border-emerald-100 rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    value={formData.details}
                                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                />
                            </div>
                        </>
                    )}
                </div>

                <div className="flex justify-end gap-4 mt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-3 font-bold text-emerald-700 bg-emerald-50 rounded-xl hover:bg-emerald-100">Annuler</button>
                    <button type="submit" className="px-6 py-3 font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700">Enregistrer</button>
                </div>
            </form>
        </div>
    );
}
