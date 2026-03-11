import './App.css'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import DataSourceCard from './components/DataSourceCard'
import MapSection from './components/MapSection'
import Footer from './components/Footer'

export default function App() {
  return (
   <div className="min-h-screen">
    <HeroSection />
    <div className="py-4"></div>
      <AboutSection />
    <div className="py-4"></div>
    <div className="px-8 lg:px-22">
      <DataSourceCard />
    </div>
    <div className="py-4"></div>
    <div className="px-8 lg:px-22">
      <MapSection />
    </div>
    <div className="py-4"></div>
    <Footer />
   </div>
  );
}

