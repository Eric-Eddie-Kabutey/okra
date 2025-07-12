"use client"; // This component uses Framer Motion, so it must be a client component.

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils'; // Assuming Shadcn UI setup for utility

// --- 1. Type Definitions for Reusability ---

type CustomerLogo = {
  id: string;
  name: string;
  imageUrl: string;
  size: 'sm' | 'md' | 'lg' | 'xl'; // Different sizes for visual hierarchy
  position: { top?: string; bottom?: string; left?: string; right?: string }; // Flexible positioning
};

type CustomersHeroProps = {
  tagline: string;
  title: React.ReactNode;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  logos: CustomerLogo[];
};

// --- 2. Main Reusable "Customers Hero" Component ---

export const CustomersHeroSection = ({
  tagline,
  title,
  description,
  cta,
  logos,
}: CustomersHeroProps) => {
  // Map sizes to Tailwind CSS classes
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
    xl: 'w-36 h-36',
  };

  return (
    <section className="bg-white py-20 sm:py-32 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Column: Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left z-10">
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-500 mb-2">
              <span className="bg-indigo-100/60 px-2 py-1 rounded">{tagline}</span>
            </p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight mb-6">
              {title}
            </h1>
            <p className="text-slate-600 leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
              {description}
            </p>
            <a
              href={cta.href}
              className="inline-block bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-600 transition-colors shadow-md"
            >
              {cta.label}
            </a>
          </div>

          {/* Right Column: Animated Logo Cloud */}
          <div className="lg:w-1/2 w-full h-96 relative">
            {logos.map((logo, index) => (
              <motion.div
                key={logo.id}
                className={cn(
                  "absolute flex items-center justify-center p-2 bg-white rounded-full shadow-lg",
                  sizeClasses[logo.size]
                )}
                style={{ ...logo.position }}
                animate={{ y: ["-6%", "6%"] }}
                transition={{
                  duration: 2.5 + index * 0.5, // Vary duration for each logo
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                  delay: index * 0.2, // Stagger the start of each animation
                }}
              >
                <Image
                  src={logo.imageUrl}
                  alt={logo.name}
                  width={100}
                  height={100}
                  className="object-contain w-full h-auto p-1"
                />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

// --- 3. Demo Implementation ---

const customerLogosData: CustomerLogo[] = [
    // Using placeholders, replace with actual logo URLs
    { id: '1', name: 'U', imageUrl: 'https://i.imgur.com/8m9gJNl.png', size: 'xl', position: { bottom: '5%', left: '45%' } },
    { id: '2', name: 'Bento', imageUrl: 'https://i.imgur.com/uG5v2gA.png', size: 'sm', position: { top: '10%', right: '25%' } },
    { id: '3', name: 'Logo3', imageUrl: 'https://i.imgur.com/vHqjHnS.png', size: 'md', position: { top: '25%', right: '10%' } },
    { id: '4', name: 'Logo4', imageUrl: 'https://i.imgur.com/3q1E3eT.png', size: 'lg', position: { top: '15%', left: '55%' } },
    { id: '5', name: 'Logo5', imageUrl: 'https://i.imgur.com/zVqV1gU.png', size: 'md', position: { top: '45%', left: '15%' } },
    { id: '6', name: 'Logo6', imageUrl: 'https://i.imgur.com/qg42n5t.png', size: 'sm', position: { bottom: '20%', left: '25%' } },
    { id: '7', name: 'Logo7', imageUrl: 'https://i.imgur.com/8Q9o1yL.png', size: 'lg', position: { top: '5%', left: '20%' } },
    { id: '8', name: 'Logo8', imageUrl: 'https://i.imgur.com/eBwA21k.jpeg', size: 'md', position: { bottom: '15%', right: '15%' } },
];

export const CustomersHeroDemo = () => (
  <CustomersHeroSection
    tagline="CUSTOMERS"
    title={<>Open finance tools for<br/>businesses of all sizes</>}
    description="Discover how Okra customers use open finance tools to digitize and launch financial services."
    cta={{ label: 'See a demo', href: '#' }}
    logos={customerLogosData}
  />
);