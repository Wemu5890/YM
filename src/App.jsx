import React, { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';
import TopAnnouncementBar from './components/TopAnnouncementBar';
import StickyNavigationBar from './components/StickyNavigationBar';
import HeroBanner from './components/HeroBanner';
import CoreServices from './components/CoreServices';
import ExpertTeam from './components/ExpertTeam';
import TrustAndEquipment from './components/TrustAndEquipment';
import CasesShowcase from './components/CasesShowcase';
import Footer from './components/Footer';
import FloatingConversionBar from './components/FloatingConversionBar';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="app-container">
      <TopAnnouncementBar />
      <StickyNavigationBar />
      
      <main>
        <HeroBanner />
        <CoreServices />
        <ExpertTeam />
        <TrustAndEquipment />
        <CasesShowcase />
      </main>

      <Footer />
      
      <FloatingConversionBar />
    </div>
  );
}

export default App;
