import React, { useState, useEffect } from 'react';
import { Pencil, Trash2, Plus, X, Loader2 } from 'lucide-react';
import api from '../../../services/api';

export default function CarouselImagesIndex() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form state
  const [selectedImage, setSelectedImage] = useState<any>(null);
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isActive, setIsActive] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchImages = async () => {
    try {
      const res = await api.get('/carousel-images');
      setImages(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleOpenModal = (img: any = null) => {
    setSelectedImage(img);
    if (img) {
      setTitle(img.title || '');
      setIsActive(img.is_active);
    } else {
      setTitle('');
      setIsActive(true);
    }
    setFile(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    const formData = new FormData();
    if (title) formData.append('title', title);
    formData.append('is_active', isActive ? '1' : '0');
    
    try {
      if (selectedImage) {
        if (file) formData.append('image', file);
        formData.append('_method', 'PUT');
        await api.post(`/carousel-images/${selectedImage.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        if (!file) return alert('Image requise');
        formData.append('image', file);
        await api.post('/carousel-images', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      setIsModalOpen(false);
      fetchImages();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'enregistrement");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Supprimer cette image ?")) {
      try {
        await api.delete(`/carousel-images/${id}`);
        fetchImages();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const getImageUrl = (path: string) => {
    const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000';
    return baseUrl + path;
  };

  if (loading) return <div className="flex justify-center p-10"><Loader2 className="w-8 h-8 animate-spin text-emerald-600" /></div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-emerald-950">Images du Carrousel</h1>
          <p className="text-stone-500">Gérez les images de la page d'accueil</p>
        </div>
        <button onClick={() => handleOpenModal()} className="bg-emerald-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-emerald-700">
          <Plus className="w-4 h-4" /> Ajouter
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {images.map((img) => (
          <div key={img.id} className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 relative">
            <img src={getImageUrl(img.image_path)} alt={img.title} className="w-full h-40 object-cover rounded-xl mb-4" />
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-emerald-950 truncate max-w-[150px]">{img.title || 'Sans titre'}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full ${img.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-100 text-stone-500'}`}>
                  {img.is_active ? 'Actif' : 'Inactif'}
                </span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleOpenModal(img)} className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(img.id)} className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-stone-400 hover:text-stone-600">
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-bold mb-6">{selectedImage ? 'Modifier Image' : 'Nouvelle Image'}</h2>
            
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Titre (optionnel)</label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Image</label>
                <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} className="w-full text-sm" accept="image/*" />
              </div>
              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" checked={isActive} onChange={e => setIsActive(e.target.checked)} id="active" className="rounded text-emerald-600 focus:ring-emerald-500" />
                <label htmlFor="active" className="text-sm font-medium text-stone-700">Image active sur l'accueil</label>
              </div>
              <button type="submit" disabled={submitting} className="w-full mt-6 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 disabled:opacity-50">
                {submitting ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
