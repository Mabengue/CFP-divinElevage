import React, { useState, useEffect } from 'react';
import {
  Leaf,
  Cpu,
  CheckCircle,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Agriculture 4.0
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-emerald-950 leading-[1.1] mb-8">
              L'excellence au cœur de <span className="text-emerald-700">l'élevage moderne</span>
            </h1>
            <p className="text-lg text-emerald-900/70 leading-relaxed mb-10 max-w-xl">
              Optimisez la gestion de votre exploitation avec une plateforme intelligente alliant respect des traditions et technologies de pointe. Suivez votre cheptel en temps réel.
            </p>
            {/* <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-emerald-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all flex items-center justify-center gap-2 group">
                Commencer maintenant
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-emerald-900 border-2 border-emerald-100 px-8 py-4 rounded-xl font-bold hover:bg-emerald-50 transition-all">
                Découvrir la démo
              </button>
            </div> */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop"
                alt="Modern Farm"
                className="w-full h-full object-cover aspect-square"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-emerald-50"
            >
              <div className="bg-emerald-100 p-3 rounded-xl">
                <TrendingUp className="text-emerald-700 w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-emerald-900/40 uppercase tracking-widest">Productivité</p>
                <p className="text-xl font-bold text-emerald-950">+24% cette année</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Mission = () => {
  return (
    <section className="py-24 bg-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-bold text-emerald-700 tracking-[0.3em] mb-4">Notre Mission</p>
          <h2 className="text-4xl font-bold text-emerald-950 mb-6">Redéfinir l'agriculture et l'elevage plus durable</h2>
          <p className="text-emerald-900/60 max-w-2xl mx-auto leading-relaxed">
            Divin Élevage n'est pas qu'un ranch, c'est une vision. Nous croyons en un équilibre parfait entre le bien-être animal, la préservation des sols et la performance technologique.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {[
            {
              icon: <Cpu className="w-8 h-8" />,
              title: "Modernité",
              desc: "Capteurs intelligents, IA prédictive et suivi vétérinaire digital pour une précision inégalée au quotidien."
            },
            {
              icon: <Leaf className="w-8 h-8" />,
              title: "Durabilité",
              desc: "Engagement fort pour une empreinte carbone réduite et une gestion régénérative des pâturages."
            },
            {
              icon: <CheckCircle className="w-8 h-8" />,
              title: "Qualité Supérieure",
              desc: "Traçabilité totale du champ à l'assiette, garantissant des produits biologiques d'une pureté exceptionnelle."
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-emerald-50 text-left"
            >
              <div className="bg-emerald-50 w-16 h-16 rounded-2xl flex items-center justify-center text-emerald-700 mb-8">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-4">{feature.title}</h3>
              <p className="text-emerald-900/60 leading-relaxed text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
    </>
  );
}
