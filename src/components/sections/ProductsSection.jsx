import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageCircle, ShoppingBag, Star } from 'lucide-react';
import { getWhatsAppOrderUrl } from '../../utils/whatsappUtils';

const products = [
  {
    id: 1,
    name: 'Whey Protein Gold',
    category: 'Protein',
    price: '₹2,499',
    originalPrice: '₹3,200',
    rating: 4.8,
    reviews: 234,
    desc: 'Premium whey protein isolate with 25g protein per serving. Available in chocolate, vanilla, and strawberry flavors.',
    tags: ['25g Protein', '5g BCAA', 'Low Carb'],
    emoji: '🥛',
    accentColor: '#fbbf24',
  },
  {
    id: 2,
    name: 'Creatine Monohydrate',
    category: 'Creatine',
    price: '₹899',
    originalPrice: '₹1,200',
    rating: 4.9,
    reviews: 189,
    desc: 'Pure micronized creatine monohydrate. Proven to increase strength, power output, and muscle volume.',
    tags: ['Pure Formula', 'Clinically Dosed', 'Unflavored'],
    emoji: '⚡',
    accentColor: '#60a5fa',
  },
  {
    id: 3,
    name: 'Pre-Workout Ignite',
    category: 'Pre-Workout',
    price: '₹1,799',
    originalPrice: '₹2,400',
    rating: 4.7,
    reviews: 156,
    desc: 'Explosive energy and laser focus. 200mg caffeine + beta-alanine + citrulline for maximum performance.',
    tags: ['200mg Caffeine', 'Citrulline', 'Long Lasting'],
    emoji: '🔥',
    accentColor: '#ef233c',
  },
  {
    id: 4,
    name: 'Lifting Gloves Pro',
    category: 'Accessories',
    price: '₹649',
    originalPrice: '₹999',
    rating: 4.6,
    reviews: 98,
    desc: 'Durable full-palm leather lifting gloves with wrist support. Anti-slip grip for maximum control.',
    tags: ['Leather Grip', 'Wrist Support', 'Unisex'],
    emoji: '🧤',
    accentColor: '#a78bfa',
  },
  {
    id: 5,
    name: 'Resistance Bands Set',
    category: 'Equipment',
    price: '₹799',
    originalPrice: '₹1,200',
    rating: 4.7,
    reviews: 203,
    desc: 'Set of 5 premium latex resistance bands (10–60 lbs). Perfect for warm-up, rehab, and home workouts.',
    tags: ['5 Levels', 'Latex', 'Portable'],
    emoji: '🏋️',
    accentColor: '#34d399',
  },
  {
    id: 6,
    name: 'PR Fitness Shaker',
    category: 'Accessories',
    price: '₹449',
    originalPrice: '₹699',
    rating: 4.5,
    reviews: 312,
    desc: 'BPA-free 700ml shaker with steel ball mixer. Leak-proof flip cap. Official PR Fitness branding.',
    tags: ['700ml', 'BPA-Free', 'Leak-Proof'],
    emoji: '🥤',
    accentColor: '#f97316',
  },
];

export default function ProductsSection() {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="products" className="section-padding relative overflow-hidden" style={{ background: 'rgba(26,26,26,0.6)' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="section-container" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="section-subtitle"
            >
              Supplements & Gear
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="section-title"
            >
              PR Fitness Store
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2 text-white/40 text-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order via WhatsApp for fastest delivery</span>
          </motion.div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-gym group flex flex-col overflow-hidden"
            >
              {/* Product visual */}
              <div
                className="relative h-44 flex items-center justify-center overflow-hidden"
                style={{ background: `radial-gradient(circle at center, ${product.accentColor}15 0%, #111 70%)` }}
              >
                <div className="text-6xl transform group-hover:scale-110 transition-transform duration-500 select-none">
                  {product.emoji}
                </div>

                {/* Category badge */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm rounded-full px-2.5 py-1">
                  <span className="text-xs text-white/60 uppercase tracking-wider">{product.category}</span>
                </div>

                {/* Discount */}
                <div className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded-sm">
                  SALE
                </div>

                {/* Bottom glow */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-8 opacity-30"
                  style={{ background: `linear-gradient(to top, ${product.accentColor}40, transparent)` }}
                />
              </div>

              {/* Product info */}
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-white font-bold">{product.name}</h3>
                  {/* Rating */}
                  <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-xs text-white/50">{product.rating}</span>
                  </div>
                </div>

                <p className="text-white/50 text-sm leading-relaxed mb-3 flex-1">{product.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.tags.map((tag) => (
                    <span key={tag} className="text-xs text-white/40 bg-white/5 rounded-full px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Price row */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-white">{product.price}</span>
                    <span className="text-sm text-white/30 line-through">{product.originalPrice}</span>
                  </div>
                  <span className="text-xs text-white/30">({product.reviews} reviews)</span>
                </div>

                {/* WhatsApp Order Button */}
                <a
                  href={getWhatsAppOrderUrl(product.name, product.price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb85a] text-white font-semibold py-3 px-4 rounded-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,211,102,0.3)] active:scale-95 text-sm uppercase tracking-widest group"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order via WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
