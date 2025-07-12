import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

// --- 1. Type Definitions for Reusability ---

type ReferralsProps = {
  title: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  imageUrl: string;
  backgroundColor?: string;
};

// --- 2. Main Reusable "Refer to Earn" Component ---

export const Referrals = ({
  title,
  description,
  cta,
  imageUrl,
  backgroundColor = 'bg-emerald-100/50', // Default background matches the image
}: ReferralsProps) => {
  return (
    <section className="py-16 sm:py-24">
      <div className="container max-w-5xl mx-auto px-4">
        <div
          className={cn(
            'relative rounded-2xl p-8 sm:p-12 overflow-hidden',
            backgroundColor
          )}
        >
          {/* Main layout: side-by-side on desktop, stacked on mobile */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Left side: Text Content */}
            <div className="md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
                {title}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
                {description}
              </p>
              <a
                href={cta.href}
                className="inline-block bg-emerald-500 text-white font-semibold py-3 px-8 rounded-lg hover:bg-emerald-600 transition-colors shadow-md"
              >
                {cta.label}
              </a>
            </div>

            {/* Right side: Image */}
            <div className="hidden relative w-full md:w-1/2 md:flex justify-center md:justify-end">
              {/* 
                The negative margins on desktop make the image "break out" of the container a bit,
                adding a modern, dynamic feel.
              */}
              <div className="relative w-64 h-48 sm:w-80 sm:h-64 md:-mr-12 md:-my-12">
                <Image
                  src={imageUrl}
                  alt="Illustration of earning money"
                  fill
                  className="object-contain absolute -top-26 left-0 overflow-hidden w-100 h-aut0"
                />
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};
