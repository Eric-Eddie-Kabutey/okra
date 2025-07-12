"use client"; 

import React, { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';

// --- 1. Type Definitions (as per prompt) ---

type CareerHeroProps = {
  tagline: string;
  heading: React.ReactNode;
  description: string;
  cta: {
    label: string;
    targetId: string; // e.g., 'footer'
  };
  videoUrl: string; // YouTube embed URL
  imageUrl: string;
  svgDecoration?: React.ReactNode;
};

// --- 2. Helper SVG Components ---

const PlayIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
  </svg>
);

// A default decorative SVG pattern
export const DefaultSvgDecoration = () => (
    <svg className="w-full h-full text-indigo-400/50" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <pattern id="career-hero-pattern" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <path d="M 0 10 L 20 10 M 10 0 L 10 20" stroke="currentColor" strokeWidth="1" />
            </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#career-hero-pattern)" />
    </svg>
);


// --- 3. Main "Career Hero" Component ---

export const CareerHero = ({
  tagline,
  heading,
  description,
  cta,
  videoUrl,
  imageUrl, 
}: CareerHeroProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  

  const handleScrollToTarget = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    document.getElementById(cta.targetId)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <>
      <section className="bg-yellow-300 overflow-hidden">
        <div className="container mx-auto max-w-5xl px-4 md:px-6 py-16 sm:py-24">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* 1. Text Area */}
            <div className="lg:w-1/2 md:w-full text-start lg:text-left">
              <p className="text-sm font-bold uppercase tracking-wider text-green-700 mb-2">
                <span className="bg-green-200/50 px-2 py-1 rounded">{tagline}</span>
              </p>
              <h2 className="text-2xl md:text-4xl font-bold text-slate-800 leading-tight mb-6">
                {heading}
              </h2>
              <p className="text-slate-700/90 leading-relaxed mb-8 mx-auto lg:mx-0">
                {description}
              </p>
              <button
                onClick={handleScrollToTarget}
                className="bg-white text-slate-800 font-semibold py-3 px-6 rounded-lg hover:bg-slate-50 border border-slate-300 transition-colors shadow-sm"
              >
                {cta.label}
              </button>
            </div>

            {/* 2. Showcase Area */}
            <div className="lg:w-1/2 w-full flex justify-center">
              <div className="relative w-[300px] h-[300px] md:w-full md:h-[600px] sm:w-[400px] sm:h-[400px]">
                {/* Purple decorative shape behind */}
                <div className="absolute w-4/5 h-4/5 bg-indigo-400 rounded-2xl -bottom-16 -right-10" />
                              <div className="absolute w-4/5 h-4/5 -bottom-15 right-0 z-30 outline opacity-30">
                                  <Image src="/assets/icons/benefits-pattern.svg" alt='decorated svg' width={100} height={100} className='w-full h-full z-20' />
                              </div>

                {/* Video Trigger */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="group absolute inset-0 z-10 w-full h-full"
                >
                  <Image
                    src={imageUrl}
                    alt="Career video thumbnail"
                    fill
                    className="object-cover w-full h-full rounded-2xl shadow-2xl transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 rounded-2xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-full transition-transform duration-300 group-hover:scale-110">
                      <PlayIcon />
                    </div>
                  </div>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Video Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl w-[90vw] h-auto p-0 bg-black border-none">
          <div className="aspect-video">
            <iframe
              width="100%"
              height="100%"
              src={`${videoUrl}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
