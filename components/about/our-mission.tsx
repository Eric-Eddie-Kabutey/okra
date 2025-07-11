"use client";

import Image from 'next/image';
import React from 'react';


// --- 1. Type Definitions (as per prompt) ---

type OurMissionProps = {
  tagline: string;
  heading: string;
  paragraphs: string[];
  link: {
    label: string;
    href: string;
  };  
};


// --- 3. Main Reusable "Our Mission" Component ---

export const OurMission = ({
  tagline,
  heading,
  paragraphs,
  link,  
}: OurMissionProps) => {
  // Use the provided SVG or fall back to the default one.
  

  return (
    <section className="bg-slate-50 py-16 sm:py-24 relative overflow-hidden">
      <div className="container block mx-auto max-w-7xl px-4">
        {/* Main layout: stacks on mobile, side-by-side on desktop */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          {/* Left Side: Text Content */}
          <div className="lg:w-1/2 text-left">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2">
              <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
            </p>
            <h4 className="text-2xl md:text-4xl font-extrabold text-slate-800 mb-6">
              {heading}
            </h4>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </div>
            <a
              href={link.href}
              className="mt-8 inline-block bg-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-emerald-600 transition-colors shadow-md"
            >
              {link.label}
            </a>
          </div>

          {/* Right Side: SVG Decoration (hidden on mobile/tablet) */}
          <div className="hidden lg:block absolute right-0 top-0">
            <Image src="/assets/icons/mission-pattern.svg" alt="mission patter svg icon" width={100} height={100} className="w-full h-auto z-10" />
          </div>

        </div>
      </div>
    </section>
  );
};

