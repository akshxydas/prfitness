import { Dumbbell, Instagram, Facebook, Youtube, Twitter } from 'lucide-react';

const footerLinks = {
  'Quick Links': [
    { label: 'Home', href: '#hero' },
    { label: 'About Us', href: '#about' },
    { label: 'Programs', href: '#programs' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Gallery', href: '#gallery' },
  ],
  'Services': [
    { label: 'Strength Training', href: '#programs' },
    { label: 'Weight Loss', href: '#programs' },
    { label: 'Personal Training', href: '#programs' },
    { label: 'Group Workouts', href: '#programs' },
    { label: 'Products Store', href: '#products' },
  ],
  'Contact': [
    { label: '42 Iron St, Mumbai', href: '#contact' },
    { label: '+91 99999 99999', href: 'tel:+919999999999' },
    { label: 'hello@prfitness.in', href: 'mailto:hello@prfitness.in' },
    { label: 'Mon–Sat: 5AM–11PM', href: '#contact' },
    { label: 'Sun: 6AM–9PM', href: '#contact' },
  ],
};

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Twitter, href: '#', label: 'Twitter' },
];

export default function Footer() {
  const handleNav = (href) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-border-subtle" style={{ background: 'rgba(26,26,26,0.8)' }}>
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-2xl text-white tracking-wider">PR FITNESS</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Building stronger bodies, stronger minds, and a stronger community — one rep at a time.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 bg-white/5 border border-border-subtle rounded-sm flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/50 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => handleNav(href)}
                      className="text-white/40 hover:text-primary text-sm transition-colors duration-300"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-subtle pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} PR Fitness. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <button className="text-white/30 hover:text-white/60 text-xs transition-colors">Privacy Policy</button>
            <button className="text-white/30 hover:text-white/60 text-xs transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
