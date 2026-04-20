"use client";
import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Timeline from '@/components/Timeline';
import Gallery from '@/components/Gallery';
import Quiz from '@/components/Quiz';
import Footer from '@/components/Footer';
import { HeroScrollDemo } from '@/components/ui/demo';

export default function Home() {
  const [scrollWidth, setScrollWidth] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollWidth(progress);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(el => observer.observe(el));
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <div className="fixed top-0 left-0 w-full h-1.5 z-[100] bg-surface-container-low">
        <div className="h-full bg-primary transition-all duration-150" style={{ width: `${scrollWidth}%` }}></div>
      </div>

      <Navbar />
      <Hero />
      <HeroScrollDemo />
      <Timeline />
      <Gallery />
      <Quiz />
      <Footer />

      <div className="fixed inset-0 pointer-events-none opacity-[0.04] z-[1]" 
           style={{ backgroundImage: `radial-gradient(#4a3728 0.5px, transparent 0.5px)`, backgroundSize: '24px 24px' }}>
      </div>
    </div>
  );
}