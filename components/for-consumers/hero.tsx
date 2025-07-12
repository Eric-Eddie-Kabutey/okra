"use client"; 

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomerLogo } from '@/types/for-consumers';

type ConsumersHeroProps = {
  tagline: string;
  icon: React.ReactNode;
  title: React.ReactNode;
  description: string;
  trustedByText: string;
  logoSets: CustomerLogo[][]; // An array of logo arrays for cycling
  heroImageUrl: string;
  logoChangeInterval?: number; // Interval in milliseconds
};

// --- 2. Helper Icon Component ---
export const ForConsumersIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 7L12 12" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 22V12" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 7L12 12" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 4.5L7 9.5" stroke="#4A5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


// --- 3. Main "For Consumers" Hero Component ---

export const ConsumersHero = ({
  tagline,
  icon,
  title,
  description,
  trustedByText,
  logoSets,
  heroImageUrl,
  logoChangeInterval = 4000, // Default to 4 seconds
}: ConsumersHeroProps) => {
  const [currentLogoSetIndex, setCurrentLogoSetIndex] = useState(0);

  // Effect to cycle through the logo sets
  useEffect(() => {
    if (logoSets.length <= 1) return;

    const intervalId = setInterval(() => {
      setCurrentLogoSetIndex((prevIndex) => (prevIndex + 1) % logoSets.length);
    }, logoChangeInterval);

    // Cleanup interval on component unmount
    return () => clearInterval(intervalId);
  }, [logoSets.length, logoChangeInterval]);

  const currentLogos = logoSets[currentLogoSetIndex] || [];

  return (
    <section className="bg-white py-20 sm:py-32 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Column: Text Content */}
          <div className="lg:w-1/2 text-start lg:text-left">
            <div className="flex items-start gap-3 :justify-start mb-4">
                {icon}
                <p className="font-semibold uppercase tracking-wider text-slate-600">{tagline}</p>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-slate-800 leading-tight mb-6">
              {title}
            </h1>
            <p className="text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 mb-12">
              {description}
            </p>
            <div>
                <p className="text-sm font-semibold text-slate-500 mb-4">{trustedByText}</p>
                {/* Animated Logo Area */}
                <div className="flex items-center justify-center lg:justify-start gap-8 h-8">
                    <AnimatePresence mode="popLayout">
                        {currentLogos.map(logo => (
                            <motion.a
                                key={logo.id}
                                href={logo.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                                className="relative h-8"
                            >
                                <Image 
                                    src={logo.imageUrl}
                                    alt={`${logo.name} logo`}
                                    height={32}
                                    width={120} // Provide a generous width
                                    className="h-full w-auto object-contain"
                                />
                            </motion.a>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
          </div>

          {/* Right Column: Hero Image */}
          <div className="lg:w-1/2 flex justify-center">
             <Image
                src={heroImageUrl}
                alt="Product UI showcasing financial services connection"
                width={700}
                height={550}
                className="rounded-2xl shadow-2xl"
             />
          </div>

        </div>
      </div>
    </section>
  );
};
