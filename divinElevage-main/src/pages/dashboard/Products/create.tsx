import React, { useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../../services/api';

export default function ProductsCreate() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    price: '',
    tag: '',
    desc: ''
  });
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, String(value));
    });
    if (file) data.append('image', file);
    
    try {
      await api.post('/products', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/dashboard/products');
    } catch (err) {
      console.error(err);
      alert('Erreur lors de la création');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/dashboard/products" className="p-2 hover:bg-stone-100 rounded-xl transition-colors">
          <ArrowLeft className="w-6 h-6 text-stone-500" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-emerald-950">Ajouter un produit</h1>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-stone-700 mb-2">Titre</label>
              <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-stone-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-stone-700 mb-2">Prix (€)</label>
              <input type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-stone-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-stone-700 mb-2">Catégorie</label>
              <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-stone-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500">
                <option value="">Sélectionner</option>
                <option value="Viande">Viande</option>
                <option value="Laiterie">Laiterie</option>
                <option value="Laine">Laine</option>
                <option value="Accessoires">Accessoires</option>
              </select>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-stone-700 mb-2">Tag (ex: Best Seller)</label>
              <input type="text" value={formData.tag} onChange={e => setFormData({...formData, tag: e.target.value})} className="w-full bg-stone-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-2">Description</label>
              <textarea rows={3} value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} className="w-full bg-stone-50 border-none rounded-xl p-3 focus:ring-2 focus:ring-emerald-500 resize-none"></textarea>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-stone-700 mb-2">Image</label>
              <input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} className="w-full text-sm" />
            </div>
          </div>
          <button type="submit" disabled={submitting} className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50 flex justify-center mt-4">
            {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Créer le produit'}
          </button>
        </form>
      </div>
    </div>
  );
}
