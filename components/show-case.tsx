"use client";

import React from 'react';
import Image from 'next/image';

// --- Type Definitions  ---

type ShowcaseAreaProps = {
  heading: [string, string]; // Using ReactNode for flexibility (e.g., <br /> tags)
  description: string;
    features: string[];
    url: string;  
  figureImageUrl: string;
};

// --- 2. Helper Components ---

// Checkmark icon for the feature list
const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-500 bg-indigo-100 rounded-full p-1 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

// Reusable link with the requested underline animation
const AnimatedLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="group inline-flex items-center gap-2 font-semibold text-emerald-600 transition"
  >
    <span className="relative">
      {children}
      <span className="absolute bottom-0 left-0 h-0.5 w-full origin-right scale-x-0 bg-emerald-600 transition-transform duration-300 ease-in-out group-hover:scale-x-100 group-hover:origin-left" />
    </span>
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </a>
);

// --- 3. Main Reusable Showcase Area Component ---

export const Showcase = ({
  heading,
  description,
  features,
  url,
  figureImageUrl,
}: ShowcaseAreaProps) => {
  return (
    // The `overflow-hidden` and bottom padding are key to containing the negative margin effect.
    <section className="bg-white py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* 1. Text Area (Left) */}
          <div className="lg:w-1/2">
            <h3 className="text-3xl md:text-3xl font-extrabold text-slate-800 leading-tight mb-6">
                          {heading[ 0 ]}
                          <br />
                          {heading[1]}
            </h3>
            <p className="text-slate-600 leading-relaxed mb-8">
              {description}
            </p>
            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-4">
                  <CheckCircleIcon />
                  <span className="text-slate-700">{feature}</span>
                </li>
              ))}
            </ul>
            <AnimatedLink href={url}>See a demo</AnimatedLink>
          </div>

          {/* 2. Figure Area (Right) */}
          <div className="hidden md:block lg:w-1/2 w-full">
            {/* 
              The negative bottom margin pulls the image up, making it overlap this section.
              The z-index ensures it sits above other elements in this component.
            */}
            <div className="relative -mb-24 lg:-mb-32 z-10">
              <Image
                src={figureImageUrl}
                alt="API and product showcase"
                width={800}
                height={700}
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

