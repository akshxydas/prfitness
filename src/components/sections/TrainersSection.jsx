import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Star } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Reid',
    role: 'Head Strength Coach',
    exp: '12 Years',
    spec: 'Powerlifting & Hypertrophy',
    certifications: ['NSCA-CSCS', 'IPF Level 3'],
    bio: 'Former national-level powerlifter turned elite coach. Marcus has guided 200+ athletes to competition and personal records.',
    stats: { clients: '200+', pbr: '98%', rating: '4.9' },
    gradient: 'from-red-900/40 to-transparent',
    initials: 'MR',
    color: '#ef233c',
  },
  {
    name: 'Priya Sharma',
    role: 'Body Transformation Specialist',
    exp: '9 Years',
    spec: 'Weight Loss & Nutrition',
    certifications: ['ACE-PT', 'Precision Nutrition L2'],
    bio: 'Holistic transformation expert combining evidence-based training with behavioral nutrition coaching for sustainable results.',
    stats: { clients: '150+', pbr: '96%', rating: '5.0' },
    gradient: 'from-purple-900/40 to-transparent',
    initials: 'PS',
    color: '#a855f7',
  },
  {
    name: 'Derek Okafor',
    role: 'Athletic Performance Coach',
    exp: '8 Years',
    spec: 'Speed, Power & Conditioning',
    certifications: ['NSCA-CPT', 'USAW-L2'],
    bio: 'Ex-collegiate sprinter specialized in explosive power development and functional conditioning for athletes and fitness enthusiasts.',
    stats: { clients: '120+', pbr: '97%', rating: '4.8' },
    gradient: 'from-blue-900/40 to-transparent',
    initials: 'DO',
    color: '#3b82f6',
  },
];

export default function TrainersSection() {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="trainers" className="section-padding relative overflow-hidden" style={{ background: 'rgba(26,26,26,0.6)' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="section-container" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-subtitle"
          >
            The Team
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Expert Trainers
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-0.5 bg-primary mx-auto mt-6"
          />
        </div>

        {/* Trainer Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: 'easeOut' }}
              className="card-gym group overflow-hidden relative"
            >
              {/* Avatar area */}
              <div className="relative h-56 flex items-center justify-center overflow-hidden"
                style={{ background: `radial-gradient(circle at center, ${trainer.color}15 0%, #111 70%)` }}
              >
                <div
                  className="w-28 h-28 rounded-full flex items-center justify-center text-4xl font-display text-white font-bold shadow-2xl"
                  style={{ background: `linear-gradient(135deg, ${trainer.color}60, ${trainer.color}20)`, border: `2px solid ${trainer.color}40` }}
                >
                  {trainer.initials}
                </div>

                {/* Experience badge */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1">
                  <span className="text-xs text-white/70 font-medium">{trainer.exp}</span>
                </div>

                {/* Rating */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs text-white/80">{trainer.stats.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-bold text-lg">{trainer.name}</h3>
                    <p className="text-primary text-xs font-semibold uppercase tracking-wider mt-0.5">{trainer.role}</p>
                  </div>
                  <Award className="w-5 h-5 text-yellow-500/60 flex-shrink-0 mt-1" />
                </div>

                <p className="text-white/50 text-sm leading-relaxed mb-4">{trainer.bio}</p>

                {/* Specialization */}
                <div className="bg-white/5 rounded-sm px-3 py-2 mb-4">
                  <span className="text-xs text-white/40 uppercase tracking-widest">Specializes In</span>
                  <p className="text-white/80 text-sm font-medium mt-0.5">{trainer.spec}</p>
                </div>

                {/* Certifications */}
                <div className="flex flex-wrap gap-2">
                  {trainer.certifications.map((cert) => (
                    <span key={cert} className="text-xs bg-primary/10 text-primary/80 border border-primary/20 rounded-full px-2 py-0.5">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
