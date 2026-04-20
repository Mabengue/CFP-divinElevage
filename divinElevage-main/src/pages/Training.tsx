import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen, Users, Award, ArrowRight } from 'lucide-react';

const Training = () => {
  const courses = [
    {
      title: "Gestion d'Élevage Moderne",
      duration: "3 mois",
      level: "Débutant à Intermédiaire",
      desc: "Apprenez les bases de la gestion de troupeau avec les outils numériques de pointe.",
      img: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Agriculture Régénérative",
      duration: "6 mois",
      level: "Avancé",
      desc: "Maîtrisez les techniques de restauration des sols et d'agriculture durable.",
      img: "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "Transformation Laitière",
      duration: "2 mois",
      level: "Tous niveaux",
      desc: "De la traite à l'affinage : apprenez à créer des produits laitiers d'exception.",
      img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="py-20 bg-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] mb-4">Centre de Formation</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-emerald-950 mb-8">Transmettre le savoir-faire de demain</h2>
            <p className="text-emerald-900/60 text-lg leading-relaxed mb-8">
              Notre centre de formation accueille les futurs acteurs du monde agricole. Nous combinons l'enseignement théorique de haut niveau avec une pratique intensive sur le terrain au sein de notre Ranch.
            </p>
            <div className="space-y-4 mb-10">
              {[
                { icon: <BookOpen className="w-5 h-5" />, text: "Programmes certifiés par l'État" },
                { icon: <Users className="w-5 h-5" />, text: "Intervenants experts du secteur" },
                { icon: <Award className="w-5 h-5" />, text: "95% de taux d'insertion professionnelle" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-emerald-950 font-medium">
                  <div className="bg-emerald-100 p-2 rounded-lg text-emerald-700">
                    {item.icon}
                  </div>
                  {item.text}
                </div>
              ))}
            </div>
            <button className="bg-emerald-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all flex items-center gap-2 group">
              Consulter le catalogue de formation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000&auto=format&fit=crop"
                alt="Formation Agricole"
                className="w-full h-full object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl border border-emerald-50 max-w-[240px]">
              <div className="bg-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center text-emerald-700 mb-4">
                <GraduationCap className="w-6 h-6" />
              </div>
              <p className="text-2xl font-bold text-emerald-950">250+</p>
              <p className="text-sm text-emerald-900/60">Étudiants formés chaque année au Ranch Divin.</p>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden border border-emerald-50 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded">
                    {course.duration}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-900/40 uppercase tracking-widest">
                    {course.level}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-emerald-950 mb-4">{course.title}</h3>
                <p className="text-emerald-900/60 text-sm mb-6 leading-relaxed">
                  {course.desc}
                </p>
                <button className="text-emerald-900 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                  En savoir plus <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Training;
