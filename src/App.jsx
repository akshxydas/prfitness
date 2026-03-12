import LightPillar from './components/LightPillar';
import Navbar from './components/Navbar';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProgramsSection from './components/sections/ProgramsSection';
import TrainersSection from './components/sections/TrainersSection';
import GallerySection from './components/sections/GallerySection';
import ProductsSection from './components/sections/ProductsSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen text-white overflow-x-hidden" style={{ background: '#0a0a0a' }}>

      {/* ── Global LightPillar background ── fixed, sits behind everything */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <LightPillar
          topColor="#ef233c"
          bottomColor="#4a0010"
          intensity={1.0}
          rotationSpeed={0.22}
          glowAmount={0.003}
          pillarWidth={3.5}
          pillarHeight={0.35}
          noiseIntensity={0.4}
          pillarRotation={15}
          interactive={false}
          mixBlendMode="screen"
          quality="high"
        />
      </div>

      {/* Subtle fixed vignette so all section text stays readable */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 80% at 60% 40%, transparent 20%, rgba(10,10,10,0.82) 100%)`,
        }}
      />

      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProgramsSection />
        <TrainersSection />
        <GallerySection />
        <ProductsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}

