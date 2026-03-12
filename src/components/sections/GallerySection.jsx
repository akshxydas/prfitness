import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Image } from 'lucide-react';

const galleryItems = [
  { id: 1, label: 'Free Weights Zone', aspect: 'col-span-2 row-span-2', color: 'from-red-900/60 to-gray-900' },
  { id: 2, label: 'Cardio Floor', aspect: '', color: 'from-gray-800 to-gray-900' },
  { id: 3, label: 'Power Racks', aspect: '', color: 'from-slate-800 to-gray-900' },
  { id: 4, label: 'Olympic Platform', aspect: '', color: 'from-zinc-800 to-gray-900' },
  { id: 5, label: 'Group Class Studio', aspect: '', color: 'from-neutral-800 to-gray-900' },
  { id: 6, label: 'Recovery Zone', aspect: 'col-span-2', color: 'from-stone-800 to-gray-900' },
];

export default function GallerySection() {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="gallery" className="section-padding relative overflow-hidden" style={{ background: 'rgba(10,10,10,0.55)' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="section-container" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-subtitle"
          >
            Inside PR Fitness
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Gym Gallery
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-0.5 bg-primary mx-auto mt-6"
          />
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`${item.aspect} relative overflow-hidden rounded-sm group cursor-pointer`}
            >
              {/* Placeholder gradient image */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                {/* Simulated gym equipment silhouettes */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 20px,
                    rgba(255,255,255,0.03) 20px,
                    rgba(255,255,255,0.03) 21px
                  )`
                }} />
                <Image className="w-8 h-8 text-white/20" />
              </div>

              {/* Overlay with label */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4">
                <div>
                  <div className="w-8 h-0.5 bg-primary mb-2 transform -translate-x-4 group-hover:translate-x-0 transition-transform duration-300" />
                  <span className="text-white font-semibold text-sm uppercase tracking-wider">{item.label}</span>
                </div>
              </div>

              {/* Hover zoom effect */}
              <div className="absolute inset-0 scale-100 group-hover:scale-110 transition-transform duration-700 origin-center">
                <div className={`w-full h-full bg-gradient-to-br ${item.color}`} />
              </div>

              {/* Red corner accent */}
              <div className="absolute top-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-white/30 text-sm mt-8"
        >
          Visit us to experience PR Fitness in person → see contact section below
        </motion.p>
      </div>
    </section>
  );
}
