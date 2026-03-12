import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Dumbbell, TrendingDown, UserCheck, Users } from 'lucide-react';

const programs = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    tag: 'Power',
    tagColor: 'bg-red-500/20 text-red-400',
    desc: 'Compound lifts, progressive overload, and periodization protocols to build maximal strength and muscle mass.',
    features: ['Free Weights', 'Power Racks', 'Olympic Lifting', 'Periodization Plans'],
    duration: '60–90 min sessions',
  },
  {
    icon: TrendingDown,
    title: 'Weight Loss',
    tag: 'Burn',
    tagColor: 'bg-orange-500/20 text-orange-400',
    desc: 'Metabolic conditioning circuits and tailored nutrition guidance to accelerate fat loss while preserving lean muscle.',
    features: ['HIIT Circuits', 'Cardio Zone', 'Nutrition Coaching', 'Body Composition Tracking'],
    duration: '45–60 min sessions',
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    tag: '1-on-1',
    tagColor: 'bg-blue-500/20 text-blue-400',
    desc: 'Fully customized training experience with a dedicated coach who tracks every rep, set, and milestone.',
    features: ['Custom Programming', 'Form Analysis', 'Progress Tracking', 'Flexible Scheduling'],
    duration: 'By appointment',
  },
  {
    icon: Users,
    title: 'Group Workouts',
    tag: 'Community',
    tagColor: 'bg-green-500/20 text-green-400',
    desc: 'High-energy group classes led by motivating coaches. Train with a crew and push past your perceived limits.',
    features: ['CrossFit Style', 'Boot Camp', 'Yoga & Recovery', 'Daily Schedule'],
    duration: '50 min classes',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

export default function ProgramsSection() {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="programs" className="section-padding relative overflow-hidden" style={{ background: 'rgba(10,10,10,0.55)' }}>
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-subtitle"
          >
            What We Offer
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Training Programs
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-0.5 bg-primary mx-auto mt-6"
          />
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {programs.map((prog, i) => {
            const Icon = prog.icon;
            return (
              <motion.div
                key={prog.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="card-gym p-8 cursor-pointer group relative overflow-hidden"
              >
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-500" />

                <div className="relative z-10">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-sm flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider ${prog.tagColor}`}>
                      {prog.tag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl text-white uppercase tracking-wide mb-3">
                    {prog.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6">{prog.desc}</p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-6">
                    {prog.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-white/60">
                        <div className="w-1 h-1 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/30 uppercase tracking-widest">{prog.duration}</span>
                    <button
                      onClick={() => {
                        const el = document.querySelector('#contact');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs text-primary font-semibold uppercase tracking-widest hover:text-white transition-colors duration-300 flex items-center gap-1"
                    >
                      Enquire →
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
