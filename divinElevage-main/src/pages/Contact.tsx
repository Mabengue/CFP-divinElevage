import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await api.post('/contact', formData);
      setStatus({ type: 'success', text: response.data.message || 'Votre message a bien été envoyé !' });
      setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
    } catch (error: any) {
      console.error("Erreur lors de l'envoi :", error);
      setStatus({ type: 'error', text: error.response?.data?.message || 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] mb-4">Contactez-nous</p>
          <h1 className="text-4xl lg:text-6xl font-bold text-emerald-950 mb-8">Nous sommes à votre écoute</h1>
          <p className="text-emerald-900/60 max-w-3xl mx-auto text-lg leading-relaxed">
            Une question sur nos produits ? Un projet de partenariat ? N'hésitez pas à nous contacter, notre équipe vous répondra dans les plus brefs délais.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {[
            { icon: <Phone />, title: "Téléphone", detail: "+241 76 32 85 36", sub: "Lun-Ven, 8h-18h" },
            { icon: <Mail />, title: "Email", detail: "contact@divinelevage.fr", sub: "Réponse sous 24h" },
            { icon: <MapPin />, title: "Adresse", detail: "Lieu-dit Le Ranch Divin", sub: "74000 Annecy, France" }
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-emerald-50 text-center group hover:shadow-xl transition-all"
            >
              <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center text-emerald-700 mx-auto mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-2">{item.title}</h3>
              <p className="text-emerald-900 font-bold mb-1">{item.detail}</p>
              <p className="text-emerald-900/40 text-sm">{item.sub}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-emerald-50 flex flex-col lg:grid lg:grid-cols-2"
        >
          <div className="p-12 lg:p-20">
            <div className="flex items-center gap-3 mb-8">
              <MessageSquare className="text-emerald-700 w-6 h-6" />
              <h2 className="text-3xl font-bold text-emerald-950">Envoyez un message</h2>
            </div>
            {status && (
              <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                {status.type === 'success' ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                <p className="text-sm font-medium">{status.text}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-emerald-950 uppercase tracking-wider">Nom complet</label>
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="Jean Dupont" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-emerald-950 uppercase tracking-wider">Email</label>
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="jean@exemple.com" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-emerald-950 uppercase tracking-wider">Sujet du message</label>
                <input required name="subject" value={formData.subject} onChange={handleChange} type="text" placeholder="Comment pouvons-nous vous aider ?" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-emerald-500 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-emerald-950 uppercase tracking-wider">Message</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows={5} placeholder="Décrivez votre demande en quelques lignes..." className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-emerald-500 transition-all resize-none outline-none" />
              </div>
              <button disabled={loading} className="w-full bg-emerald-900 text-white py-5 rounded-xl font-bold hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed">
                {loading ? 'Envoi en cours...' : 'Envoyer le message'}
                {!loading && <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </form>
          </div>

          <div className="bg-emerald-900 p-12 lg:p-20 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-12">Horaires d'ouverture</h3>
              <div className="space-y-8">
                {[
                  { day: "Lundi - Vendredi", hours: "08:00 - 18:00" },
                  { day: "Samedi", hours: "09:00 - 16:00" },
                  { day: "Dimanche", hours: "Fermé" }
                ].map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-white/10 pb-4">
                    <span className="font-medium">{item.day}</span>
                    <span className="text-white/60">{item.hours}</span>
                  </div>
                ))}
              </div>

              <div className="mt-16 p-8 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10">
                <div className="flex gap-4 mb-4">
                  <Clock className="text-emerald-400 w-6 h-6" />
                  <h4 className="font-bold">Vente directe au Ranch</h4>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">
                  Venez nous rendre visite pour acheter vos produits frais directement à la source. Dégustations gratuites tous les samedis matins !
                </p>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-800 rounded-full blur-3xl opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
              <div className="w-full h-full border border-white/5 rounded-full scale-150 animate-pulse" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
