import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { getWhatsAppContactUrl } from '../../utils/whatsappUtils';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Address',
    value: '42 Iron Street, Fitness Hub, Mumbai 400001',
    sub: 'Maharashtra, India',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 99999 99999',
    sub: 'Call us anytime',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@prfitness.in',
    sub: 'We reply within 24 hours',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon – Sat: 5:00 AM – 11:00 PM',
    sub: 'Sun: 6:00 AM – 9:00 PM',
  },
];

export default function ContactSection() {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ background: 'rgba(10,10,10,0.55)' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="section-subtitle"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="section-title"
          >
            Contact Us
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-16 h-0.5 bg-primary mx-auto mt-6"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-bold text-xl mb-8">Find Us / Reach Out</h3>

            <div className="space-y-6 mb-10">
              {contactInfo.map(({ icon: Icon, label, value, sub }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-widest mb-1">{label}</p>
                    <p className="text-white font-medium">{value}</p>
                    <p className="text-white/40 text-sm">{sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* WhatsApp contact CTA */}
            <motion.a
              href={getWhatsAppContactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#1fb85a] text-white font-semibold px-8 py-4 rounded-sm transition-all duration-300 hover:shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:scale-105 active:scale-95 uppercase tracking-widest text-sm"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Right: Map embed + form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Map embed */}
            <div className="rounded-sm overflow-hidden border border-border-subtle h-72">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.9936862254886!2d72.82727!3d18.9388!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c73a0c6e3b%3A0x5c8f49e0a5b7c9f8!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="PR Fitness Location"
              />
            </div>

            {/* Quick contact form */}
            <div className="glass-card p-6">
              <h4 className="text-white font-semibold mb-4 uppercase tracking-wide text-sm">Send a Message</h4>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const name = formData.get('name');
                  const message = formData.get('message');
                  const text = `Hello PR Fitness! My name is ${name}.\n\n${message}`;
                  window.open(`https://wa.me/919999999999?text=${encodeURIComponent(text)}`, '_blank');
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    required
                    className="bg-white/5 border border-border-subtle text-white placeholder:text-white/30 px-4 py-3 rounded-sm focus:outline-none focus:border-primary/50 transition-colors duration-300 text-sm"
                  />
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    className="bg-white/5 border border-border-subtle text-white placeholder:text-white/30 px-4 py-3 rounded-sm focus:outline-none focus:border-primary/50 transition-colors duration-300 text-sm"
                  />
                </div>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Your message..."
                  required
                  className="w-full bg-white/5 border border-border-subtle text-white placeholder:text-white/30 px-4 py-3 rounded-sm focus:outline-none focus:border-primary/50 transition-colors duration-300 text-sm resize-none"
                />
                <button type="submit" className="btn-primary w-full justify-center">
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
