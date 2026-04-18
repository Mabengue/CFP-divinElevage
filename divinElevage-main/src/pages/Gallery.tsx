import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Maximize2, Heart } from 'lucide-react';
import api from '../services/api';

const Gallery = () => {
  const [dynamicImages, setDynamicImages] = useState<any[]>([]);
  const [displayCount, setDisplayCount] = useState(6);

  useEffect(() => {
    api.get('/carousel-images/active')
      .then((res) => {
        if (res.data && res.data.length > 0) {
          const formatted = res.data.map((img: any) => {
            const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000';
            return {
              id: 'dyn_' + img.id,
              src: baseUrl + img.image_path,
              title: img.title || "Divin Elevage",
            };
          });
          setDynamicImages(formatted);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  const staticImages = [
    { id: 1, src: "../../public/vie1.jpg", title: "Matinée au pâturage" },
    { id: 2, src: "../../public/vie2.jpg", title: "Communion entre nos animaux" },
    { id: 3, src: "../../public/vie3.jpg", title: "Nos lapins curieuses" },
    { id: 4, src: "../../public/vie4.jpg", title: "Le vieux moulin" },
    { id: 5, src: "../../public/vie5.jpg", title: "Nos poules" },
    { id: 6, src: "../../public/vie6.jpg", title: "Nos champs" },
    { id: 7, src: "../../public/vie7.jpg", title: "Nos chevres" },
    { id: 8, src: "../../public/vie8.jpg", title: "Nos canards" },
    { id: 9, src: "../../public/vie9.jpg", title: "Nos oeufs" },
  ];

  const images = [...dynamicImages, ...staticImages];
  const displayedImages = images.slice(0, displayCount);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-[0.3em] mb-4">Galerie Photos</p>
          <h1 className="text-4xl lg:text-6xl font-bold text-emerald-950 mb-8">La vie au Ranch en images</h1>
          <p className="text-emerald-900/60 max-w-3xl mx-auto text-lg leading-relaxed">
            Découvrez le quotidien de notre exploitation, entre respect des traditions et innovation technologique.
          </p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {displayedImages.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -50px 0px" }}
              transition={{ delay: idx * 0.05, duration: 0.5, type: "spring", bounce: 0.3 }}
              className="relative group rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all break-inside-avoid"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-white font-bold text-lg">{img.title}</h4>
                    <p className="text-white/60 text-xs uppercase tracking-widest">Divin Élevage</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white hover:text-emerald-950 transition-all">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white hover:text-emerald-950 transition-all">
                      <Maximize2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {displayCount < images.length && (
          <div className="mt-20 text-center">
            <button 
              onClick={() => setDisplayCount(prev => prev + 6)}
              className="bg-emerald-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-emerald-800 transition-all shadow-lg shadow-emerald-900/20"
            >
              Charger plus d'images
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
