import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

// --- Definitions for Reusability ---

type ConnectSectionProps = {
  tagline: string;
  heading: React.ReactNode; // Using ReactNode for flexibility (e.g., <br /> tags)
  description: string;
  backgroundColor?: string; // e.g., 'bg-indigo-500'  
};


// --- Main Reusable "Connect" Component ---

export const WhatWeDo = ({
  tagline,
  heading,
  description,
  backgroundColor = 'bg-indigo-500', // Default background matches the image  
}: ConnectSectionProps) => {    

  return (
    <section className={cn('py-20 sm:py-34 text-white relative overflow-hidden', backgroundColor)}>
      <div className="container mx-auto max-w-5xl px-4">
        {/* Main layout: side-by-side on desktop, stacked on mobile */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Side: SVG Decoration (hidden on mobile/tablet) */}
          <div className="hidden lg:flex lg:w-1/2 h-64 justify-center items-center">
                  <div className="hidden lg:flex lg:w-1/2 absolute left-0 top-0">
                              <Image src="/assets/icons/what-we-do-pattern.svg" alt="mission patter svg icon" width={100} height={100} className="w-full h-auto z-10" />
                </div>
            
                  </div>
                  

          {/* Right Side: Text Content */}
          <div className="lg:w-1/2 text-start md:text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-200 mb-4">
              {tagline}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mb-6">
              {heading}
            </h2>
            <p className="text-indigo-100 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {description}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

