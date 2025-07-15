"use client"
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { AccordionItem } from '@/types/accordion';

type HowItWorksProps = {
  tagline: string;
  heading: React.ReactNode;
  items: AccordionItem[];
  autoDelay?: number; // Delay in milliseconds for auto-cycling
};


// --- Helper Components & SVGs ---

// Decorative SVG for the image showcase background
// const WavyLinesBg = () => (
//   <svg
//     className="absolute top-0 left-0 w-full h-full text-gray-200/50 -z-10"
//     xmlns="http://www.w3.org/2000/svg"
//     width="100%"
//     height="100%"
//   >
//     <defs>
//       <pattern id="wavy" patternUnits="userSpaceOnUse" width="40" height="40">
//         <path d="M-10 20 Q 0 10 10 20 T 30 20" stroke="currentColor" strokeWidth="1" fill="none" />
//       </pattern>
//     </defs>
//     <rect width="100%" height="100%" fill="url(#wavy)" />
//   </svg>
// );

// Chevron Icon for the accordion
const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-5 w-5 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);


// --- 3. Main Component Logic ---

export const HowItWorks = ({
  tagline,
  heading,
  items,
  autoDelay = 5000,
}: HowItWorksProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const pauseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Function to advance to the next item
  const advance = useCallback(() => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % items.length);
  }, [items.length]);

  // Effect to handle auto-cycling
  useEffect(() => {
    if (isPaused || !autoDelay) return;

    timerRef.current = setInterval(advance, autoDelay);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, autoDelay, advance]);

  // Function to handle manual clicks on accordion items
  const handleItemClick = (index: number) => {
    // Clear any existing timers
    if (timerRef.current) clearInterval(timerRef.current);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);

    setActiveIndex(index);
    setIsPaused(true);

    // Resume auto-cycling after a longer pause (e.g., 2x the delay)
    pauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
      advance(); // Immediately advance to the next one to restart the cycle
    }, autoDelay * 2);
  };

  // const activeItem = items[activeIndex];

  return (
    <section className="py-16 sm:py-24 bg-gray-50 overflow-hidden">
      <div className="container max-w-5xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          {/* 1. Text Area (Left) */}
          <div className="lg:w-1/2">
            <div className="mb-8 flex flex-col gap-6 md:gap-10">
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2">
                <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
                {heading}
              </h3>
            </div>
            <div className="space-y-4">
              {items.map((item, index) => {
                const isActive = activeIndex === index;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(index)}
                    className={`p-5 rounded-xl cursor-pointer transition-all duration-300 ${
                      isActive ? 'bg-white shadow-lg' : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <span className={`flex items-center justify-center w-8 h-8 rounded-full font-bold text-white ${isActive ? 'bg-emerald-500' : 'bg-gray-300'}`}>
                          {`0${index + 1}`}
                        </span>
                        <span className={` text-slate-800 ${isActive ? 'font-bold' : 'font-semibold'}`}>{item.label}</span>
                      </div>
                      <ChevronIcon isOpen={isActive} />
                    </div>
                    {isActive && (
                      <div className="mt-3 pl-12 pr-4">
                        <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                        {/* Auto-play Progress Bar */}
                        {!isPaused && autoDelay && (
                          <div className="mt-4 h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                            <div
                              key={activeIndex} // Re-triggers the animation on change
                              className="h-full"
                              style={{
                                backgroundColor: item.progressColor || '#10b981', // Default to emerald-500
                                animation: `fill-progress ${autoDelay}ms linear`,
                              }}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Showcase Area (Right) */}
          <div className="lg:w-1/2 w-full mt-8 lg:mt-0">
            <div className="relative p-6 bg-gray-200/70 rounded-2xl">
              {/* <WavyLinesBg /> */}
              <div className="relative z-20 flex justify-center items-center">
                {items.map((item, index) => (
                  <Image
                    key={item.id}
                    src={item.imageUrl}
                        alt={item.imageAlt}
                        fill
                    className={`w-full h-full max-w-sm rounded-2xl shadow-2xl transition-all duration-500 ease-in-out ${
                      activeIndex === index ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-95 absolute'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Keyframes for the progress bar animation */}
      <style>{`
        @keyframes fill-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};
