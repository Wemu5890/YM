import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroBanner.css';

gsap.registerPlugin(ScrollTrigger);

const HeroBanner = () => {
  const heroRef = useRef(null);
  const filterRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    // We use a proxy object to animate the baseFrequency of feTurbulence smoothly
    const proxy = { freqX: 0.01, freqY: 0.01 };
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 1.5, // Smooth scrubbing
      }
    });

    // Animate the displacement scale from 0 to 250 (strong water ripple)
    tl.to(filterRef.current, {
      attr: { scale: 250 },
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Animate turbulence frequency to simulate fluid movement
    tl.to(proxy, {
      freqX: 0.04,
      freqY: 0.06,
      duration: 1,
      ease: 'power1.inOut',
      onUpdate: () => {
        const turbulence = document.querySelector('#liquid-turbulence');
        if (turbulence) {
          turbulence.setAttribute('baseFrequency', `${proxy.freqX} ${proxy.freqY}`);
        }
      }
    }, 0);

    // Fade out and scale up the content while rippling
    tl.to(contentRef.current, {
      opacity: 0,
      scale: 1.15,
      duration: 0.9,
      ease: 'power2.inOut'
    }, 0.1);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleExploreClick = () => {
    // Scroll down exactly 100vh to naturally trigger the ScrollTrigger animation
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <section className="hero-banner" ref={heroRef} id="home">
      {/* SVG Definition for the Liquid Filter */}
      <svg className="liquid-svg-def">
        <filter id="liquid-filter" colorInterpolationFilters="sRGB">
          <feTurbulence 
            id="liquid-turbulence" 
            type="fractalNoise" 
            baseFrequency="0.01 0.01" 
            numOctaves="3" 
            result="noise" 
          />
          <feDisplacementMap 
            ref={filterRef} 
            in="SourceGraphic" 
            in2="noise" 
            scale="0" 
            xChannelSelector="R" 
            yChannelSelector="G" 
          />
        </filter>
      </svg>
      
      <div className="hero-liquid-container" ref={contentRef}>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-text">
            <h2 className="slogan">唤醒原生光芒，水润焕新</h2>
            <p className="sub-slogan">
              Victoria Medical Cosmetics | 亚洲高定医美引领者
            </p>
            <div className="hero-actions">
              <button className="btn-accent hero-btn" onClick={handleExploreClick}>立即探索 / Explore Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
