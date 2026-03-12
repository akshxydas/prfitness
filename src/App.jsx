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
    <div className="min-h-screen bg-dark-bg text-white overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProgramsSection />
        <TrainersSection />
        <GallerySection />
        <ProductsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
