import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Target, Users, Zap } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const pillars = [
  { icon: Shield, title: 'Proven Results', desc: 'Science-backed training methods that deliver real, measurable transformation.' },
  { icon: Target, title: 'Goal Focused', desc: 'Personalized programs crafted around your specific targets and timeline.' },
  { icon: Users, title: 'Elite Community', desc: 'A tribe of motivated individuals who push each other to greatness every day.' },
  { icon: Zap, title: 'Peak Energy', desc: 'Premium facilities and equipment to fuel your highest-performance sessions.' },
];

export default function AboutSection() {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative overflow-hidden" style={{ background: 'rgba(26,26,26,0.6)' }}>
      {/* Red accent lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="section-container" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <motion.p variants={fadeUp} className="section-subtitle">
              Our Story
            </motion.p>
            <motion.h2 variants={fadeUp} className="section-title mb-6">
              More Than
              <br />
              A Gym
            </motion.h2>
            <div className="neon-line" />
            <motion.p variants={fadeUp} className="text-white/60 leading-relaxed mb-6 text-lg">
              PR Fitness was born from a simple belief: everyone deserves access to elite-level training. Founded by certified professionals with decades of competitive experience, we've built a sanctuary where ordinary people achieve extraordinary results.
            </motion.p>
            <motion.p variants={fadeUp} className="text-white/50 leading-relaxed mb-10">
              Our philosophy goes beyond reps and sets. We cultivate mental fortitude, nutritional discipline, and community accountability — because true fitness is a lifestyle, not just a workout.
            </motion.p>
            <motion.div variants={fadeUp} className="flex gap-12">
              {[
                { val: '2014', label: 'Founded' },
                { val: '5K+', label: 'Lives Changed' },
                { val: '98%', label: 'Member Retention' },
              ].map(({ val, label }) => (
                <div key={label}>
                  <div className="font-display text-4xl text-primary">{val}</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest mt-1">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Pillars grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-2 gap-4"
          >
            {pillars.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="glass-card p-6 hover:border-primary/30 transition-all duration-300 group"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-white font-semibold mb-2 text-sm uppercase tracking-wide">{title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
