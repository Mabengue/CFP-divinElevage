import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate, AnimatePresence } from 'motion/react';
import { Leaf, Users, ShieldCheck, Globe } from 'lucide-react';

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: 2.5, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, value, count]);

  return (
    <motion.div 
      onViewportEnter={() => setInView(true)}
      viewport={{ once: true }}
      className="text-4xl font-bold mb-2 flex justify-center items-center"
    >
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </motion.div>
  );
};

const About = () => {
  const images = [
    "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1595008502014-93278ced1e9d?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?q=80&w=1000&auto=format&fit=crop"
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);
  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] mb-4">À Propos de Nous</p>
          <h1 className="text-4xl lg:text-6xl font-bold text-emerald-950 mb-8">Une passion pour la terre,<br />une vision pour l'avenir</h1>
          <p className="text-emerald-900/60 max-w-3xl mx-auto text-lg leading-relaxed">
            Fondé au cœur du <strong>GABON</strong>, Divin Élevage est né de la volonté de préserver les traditions agricoles tout en embrassant les opportunités offertes par la technologie moderne.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="rounded-3xl overflow-hidden shadow-2xl relative h-[400px] lg:h-[500px]">
            <AnimatePresence mode="popLayout">
              <motion.img
                key={currentImageIndex}
                src={images[currentImageIndex]}
                alt="Our Farm"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full object-cover absolute inset-0"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-emerald-950">Notre Histoire</h2>
            <p className="text-emerald-900/70 leading-relaxed">
              Depuis trois générations, notre famille cultive ces terres avec respect. En 2020, nous avons décidé de franchir une nouvelle étape en créant Divin Élevage, une plateforme qui permet à chaque éleveur de bénéficier des dernières avancées technologique.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="bg-emerald-50 p-3 rounded-xl h-fit text-emerald-700">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-950">Communauté</h4>
                  <p className="text-sm text-emerald-900/60">Plus de 500 éleveurs partenaires.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="bg-emerald-50 p-3 rounded-xl h-fit text-emerald-700">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-emerald-950">Confiance</h4>
                  <p className="text-sm text-emerald-900/60">Traçabilité 100% garantie.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-emerald-900 rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden">
          <div className="relative z-10 grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <Counter value={15} suffix="k+" />
              <p className="text-white/60 uppercase text-xs tracking-widest">Hectares gérés</p>
            </div>
            <div className="text-center">
              <Counter value={50} suffix="k+" />
              <p className="text-white/60 uppercase text-xs tracking-widest">Animaux suivis</p>
            </div>
            <div className="text-center">
              <Counter value={98} suffix="%" />
              <p className="text-white/60 uppercase text-xs tracking-widest">Satisfaction client</p>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    </div>
  );
};

export default About;
