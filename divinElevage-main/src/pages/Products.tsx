import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Star, ShieldCheck, ArrowRight, X, User, Mail, Phone, MapPin, Loader2, CheckCircle } from 'lucide-react';
import api from '../services/api';

const Products = () => {
  const categories = ["Tous", "Viande", "Laiterie", "Laine", "Accessoires"];

  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Formulaire Checkout
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    api.get('/products')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.error("Error loading products", err));

    const savedCart = localStorage.getItem('divin_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('divin_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: any) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const getImageUrl = (path: string) => {
    if (!path) return "../../../public/viande.jpg"; // fallback
    if (path.startsWith('http')) return path;
    const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000';
    return baseUrl + path;
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsSubmitting(true);
    try {
      const items = cart.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price
      }));
      
      await api.post('/orders', {
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        customer_address: address,
        items
      });
      
      setOrderSuccess(true);
      setCart([]);
      setName(''); setEmail(''); setPhone(''); setAddress('');
    } catch (err) {
      console.error("Erreur commande:", err);
      alert("Une erreur est survenue lors de la commande.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const cartTotal = cart.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="flex items-center gap-6 justify-between w-full">
              <div>
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] mb-4">Notre Boutique</p>
                <h1 className="text-4xl lg:text-5xl font-bold text-emerald-950">Nos Produits d'Exception</h1>
              </div>
              <button 
                onClick={() => { setIsCartOpen(true); setOrderSuccess(false); }}
                className="relative bg-emerald-50 text-emerald-900 p-4 rounded-2xl hover:bg-emerald-100 transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cart.length > 0 && (
                  <div className="absolute -top-2 -right-2 bg-emerald-600 text-white text-xs w-6 h-6 flex items-center justify-center rounded-full font-bold shadow-lg">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </div>
                )}
              </button>
            </div>
          </motion.div>
          <div className="flex gap-4 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${cat === "Tous"
                  ? "bg-emerald-900 text-white"
                  : "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-3xl overflow-hidden border border-emerald-50 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={getImageUrl(product.img_path)}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                {product.tag && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-emerald-900 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                      {product.tag}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-emerald-700 font-bold uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-xl font-bold text-emerald-950">{product.title}</h3>
                  </div>
                  <p className="text-xl font-bold text-emerald-900">{product.price}€</p>
                </div>
                <p className="text-emerald-900/60 text-sm mb-8 leading-relaxed">
                  {product.desc}
                </p>
                <div className="flex gap-4">
                  <button 
                    onClick={() => addToCart(product)}
                    className="flex-1 bg-emerald-900 text-white py-3 rounded-xl font-bold hover:bg-emerald-800 transition-all flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Ajouter
                  </button>
                  <button className="p-3 rounded-xl border-2 border-emerald-100 text-emerald-900 hover:bg-emerald-50 transition-all">
                    <Star className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* <div className="mt-20 bg-emerald-50 rounded-[3rem] p-12 lg:p-20 flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-emerald-950 mb-6">Abonnez-vous à notre panier fraîcheur</h2>
            <p className="text-emerald-900/60 mb-8 leading-relaxed">
              Recevez chaque semaine une sélection de nos meilleurs produits directement chez vous. Fraîcheur et qualité garanties.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="votre@email.com" className="flex-1 bg-white border-none rounded-xl p-4 focus:ring-2 focus:ring-emerald-500 transition-all shadow-sm" />
              <button className="bg-emerald-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20">
                S'abonner
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 w-full">
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <ShieldCheck className="w-8 h-8 text-emerald-700 mx-auto mb-4" />
              <h4 className="font-bold text-emerald-950 mb-2">Paiement Sécurisé</h4>
              <p className="text-xs text-emerald-900/60">Transactions 100% cryptées</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
              <ArrowRight className="w-8 h-8 text-emerald-700 mx-auto mb-4" />
              <h4 className="font-bold text-emerald-950 mb-2">Livraison Express</h4>
              <p className="text-xs text-emerald-900/60">Partout en France sous 48h</p>
            </div>
          </div>
        </div> */}
      </div>

      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-emerald-950/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <button onClick={() => setIsCartOpen(false)} className="absolute top-6 right-6 p-2 text-emerald-900/40 hover:text-emerald-900 z-10 transition-colors">
                <X className="w-6 h-6" />
              </button>

              <div className="p-8 lg:p-12">
                {orderSuccess ? (
                  <div className="text-center py-10">
                    <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-emerald-950 mb-4">Commande Validée !</h2>
                    <p className="text-emerald-900/60 mb-8">Nous avons bien reçu votre commande. Notre équipe vous contactera très prochainement pour la livraison.</p>
                    <button onClick={() => setIsCartOpen(false)} className="bg-emerald-900 text-white px-8 py-3 rounded-xl font-bold">Retour à la boutique</button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold text-emerald-950 mb-8">Votre Panier</h2>
                    {cart.length === 0 ? (
                      <p className="text-emerald-900/60">Votre panier est vide.</p>
                    ) : (
                      <div className="grid lg:grid-cols-2 gap-12">
                        <div>
                          <div className="space-y-4 mb-6 max-h-[50vh] overflow-y-auto pr-2">
                            {cart.map((item) => (
                              <div key={item.id} className="flex gap-4 items-center bg-emerald-50 rounded-xl p-3">
                                <img src={getImageUrl(item.img_path)} alt={item.title} className="w-16 h-16 rounded-lg object-cover" referrerPolicy="no-referrer" />
                                <div className="flex-1">
                                  <h4 className="font-bold text-emerald-950 text-sm">{item.title}</h4>
                                  <p className="text-emerald-700 font-bold text-sm">{item.price}€ x {item.quantity}</p>
                                </div>
                                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-2">
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between items-center pt-4 border-t border-emerald-100">
                            <span className="font-bold text-emerald-900/60">Total</span>
                            <span className="text-2xl font-bold text-emerald-950">{cartTotal.toFixed(2)}€</span>
                          </div>
                        </div>

                        <div>
                          <form onSubmit={handleCheckout} className="space-y-4">
                            <div className="relative">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" />
                              <input type="text" placeholder="Nom complet" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-emerald-50/50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500" />
                            </div>
                            <div className="relative">
                              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" />
                              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-emerald-50/50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500" />
                            </div>
                            <div className="relative">
                              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-900/40" />
                              <input type="tel" placeholder="Téléphone" value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full bg-emerald-50/50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500" />
                            </div>
                            <div className="relative">
                              <MapPin className="absolute left-4 top-4 w-5 h-5 text-emerald-900/40" />
                              <textarea placeholder="Adresse de livraison" value={address} onChange={(e) => setAddress(e.target.value)} required rows={3} className="w-full bg-emerald-50/50 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500 resize-none" />
                            </div>
                            <button type="submit" disabled={isSubmitting} className="w-full bg-emerald-900 text-white py-4 rounded-xl font-bold hover:bg-emerald-800 disabled:opacity-60 transition-all flex justify-center mt-6">
                              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Valider la commande'}
                            </button>
                          </form>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
