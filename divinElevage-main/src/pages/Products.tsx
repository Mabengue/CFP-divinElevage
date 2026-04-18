import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Star, ShieldCheck, ArrowRight } from 'lucide-react';

const Products = () => {
  const categories = ["Tous", "Viande", "Laiterie", "Laine", "Accessoires"];

  const products = [
    {
      id: 1,
      title: "Viande Bio Premium",
      category: "Viande",
      price: "24.90€",
      tag: "Best Seller",
      img: "../../../public/viande.jpg",
      desc: "Issue d'animaux élevés en plein air dans nos pâturages alpins."
    },
    {
      id: 2,
      title: "Fromage",
      category: "Laiterie",
      price: "12.50€",
      tag: "Fait Main",
      img: "../../../public/divin3.jpg",
      desc: "Affiné pendant 6 mois dans nos caves naturelles."
    },
    {
      id: 3,
      title: "Laine de Mouton",
      category: "Laine",
      price: "45.00€",
      tag: "Naturel",
      img: "../../../public/laine.jpg",
      desc: "D'une douceur exceptionnelle, idéale pour le tricot haut de gamme."
    },
    {
      id: 4,
      title: "Beurre de Baratte",
      category: "Laiterie",
      price: "6.20€",
      tag: "Artisanal",
      img: "../../../public/beurre.jpg",
      desc: "Un goût authentique et une texture onctueuse incomparable."
    },
    {
      id: 5,
      title: "Saucisson Sec",
      category: "Viande",
      price: "14.80€",
      tag: "Tradition",
      img: "../../../public/saucisse.jpg",
      desc: "Préparé selon une recette ancestrale transmise de père en fils."
    },
    {
      id: 6,
      title: "Oeuf Bio",
      category: "Laiterie",
      price: "120.00€",
      tag: "Premium",
      img: "../../../public/oeuf.jpg",
      desc: "Tissée à la main, elle vous tiendra chaud tout l'hiver."
    }
  ];

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] mb-4">Notre Boutique</p>
            <h1 className="text-4xl lg:text-5xl font-bold text-emerald-950">Nos Produits d'Exception</h1>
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
                  src={product.img}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-emerald-900 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                    {product.tag}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-emerald-700 font-bold uppercase tracking-widest mb-1">{product.category}</p>
                    <h3 className="text-xl font-bold text-emerald-950">{product.title}</h3>
                  </div>
                  <p className="text-xl font-bold text-emerald-900">{product.price}</p>
                </div>
                <p className="text-emerald-900/60 text-sm mb-8 leading-relaxed">
                  {product.desc}
                </p>
                <div className="flex gap-4">
                  <button className="flex-1 bg-emerald-900 text-white py-3 rounded-xl font-bold hover:bg-emerald-800 transition-all flex items-center justify-center gap-2">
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
    </div>
  );
};

export default Products;
