// components/api-coverage-section.tsx
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { BANK_LOGOS } from '@/lib/data';

// --- Reusable Floating Icon Component ---
// This component manages its own animation loop.
const FloatingLogo = ({
  logo,
  size,
  x,
  duration,
  delay,
  bgColor,
}: {
  logo: typeof BANK_LOGOS[0];
  size: number;
  x: number;
  duration: number;
  delay: number;
  bgColor: string;
}) => {
  return (
    <motion.div
      className="absolute flex items-center justify-center rounded-full shadow-lg"
      style={{
        width: size,
        height: size,
        left: `${x}%`,
        backgroundColor: bgColor,
      }}
      initial={{ y: '110vh' }} // Start just below the viewport
      animate={{ y: '-10vh' }}   // End just above the viewport
      transition={{
        duration,
        delay,
        ease: 'linear',
        repeat: Infinity,
        repeatType: 'loop',
      }}
    >
      <Image
        src={logo.src}
        alt={`${logo.alt} logo`}
        width={size * 0.6} // Make the logo slightly smaller than its container
        height={size * 0.6}
        className="object-contain w-full h-full"
      />
    </motion.div>
  );
};

// --- Main Section Component ---
export function ApiCoverage() {
  // Define animation properties for each logo
  const animatedLogos = [
    { logo: BANK_LOGOS[0], size: 140, x: 50, duration: 15, delay: 0, bgColor: '#0B132B' }, // First Bank
    { logo: BANK_LOGOS[1], size: 90,  x: 40, duration: 12, delay: 2, bgColor: '#EF4444' }, // UBA
    { logo: BANK_LOGOS[2], size: 110, x: 65, duration: 18, delay: 4, bgColor: '#F97316' }, // GTBank
    { logo: BANK_LOGOS[3], size: 70,  x: 80, duration: 10, delay: 1, bgColor: '#DC2626' }, // Absa
    { logo: BANK_LOGOS[4], size: 80,  x: 90, duration: 16, delay: 6, bgColor: '#FFFFFF' }, // Zenith
    { logo: BANK_LOGOS[5], size: 120, x: 10, duration: 20, delay: 8, bgColor: '#FFFFFF' }, // Standard Chartered
    { logo: BANK_LOGOS[6], size: 60,  x: 25, duration: 14, delay: 5, bgColor: '#000000' }, // Stanbic
    { logo: BANK_LOGOS[7], size: 75, x: 5, duration: 17, delay: 10, bgColor: '#FFFFFF' }, // Access
  ];

  return (
    <section className="bg-gray-50 py-24 overflow-hidden">
      <div className="container max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* 1. Text Area */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 leading-tight">
              The largest API coverage across financial institutions in Africa
            </h2>
            <p className="mt-6 text-lg text-gray-600">
              Get financial information from all banks and other financial
              institutions in Nigeria. Currently in beta for Kenya and South Africa.
            </p>
            <Button asChild size="lg" className="mt-8 bg-green-500 hover:bg-green-600 text-white font-semibold">
              <Link href="#">View coverage</Link>
            </Button>
          </div>

          {/* 2. Showcase Area with Floating Icons */}
          <div className="relative h-96">
            {animatedLogos.map((item, index) => (
              <FloatingLogo key={index} {...item} />
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}