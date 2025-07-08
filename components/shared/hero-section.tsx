"use client";

import { useRef } from 'react';

import Image from 'next/image';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { TrustedBySection } from './trusted-by-icons';
import { LogoData } from '@/lib/types';

// --- Reusable Bubble Component ---
const MotionBubble = ({ className, yRange = [0, 0] }: { className?: string; yRange?: [number, number] }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], yRange);

  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ y }}
    >
      <div className="relative w-full h-full">
        <span className="absolute inset-0 bg-green-300 rounded-full opacity-30 animate-pulse"></span>
        <div className="w-full h-full bg-green-400 rounded-full opacity-20"></div>
      </div>
    </motion.div>
  );
};

// --- Main Hero Section Component ---
type HeroProps = {
  iconUrl?: string;
  tagline?: string;
  title: React.ReactNode;
  description: string;
  buttonText: string;
  mainImageUrl: string;
  phoneImageUrl?: string;
  trustedLogos: LogoData[];
};

export function HeroSection({
  iconUrl,
  tagline,
  title,
  description,
  buttonText,
  mainImageUrl,
  phoneImageUrl,
  trustedLogos,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Create parallax effects for different elements
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 50]);
  
  return (
    <section ref={heroRef} className="container max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      {/* 1. Main Content Section */}
      <div className="flex flex-col lg:flex-row items-start md:items-center gap-12 lg:gap-8 pt-40 md:pt-14">
        {/* optional icon and tagline for hero */}
        <div className="flex items-center gap-4">
          <Image src={iconUrl ?? "/default-icon.png"} alt="Hero Icon" width={50} height={50} className="mr-2" />
          <span className="text-gray-500 text-sm">{tagline}</span>
        </div>
        {/* 🔹 Text Area */}
        <div className="lg:w-1/2 text-start lg:text-left flex flex-col gap-4 md:gap-6 lg:gap-8">
          <h1 className="text-4xl md:text-5xl font-bold text-okra-gray lg:text-gray-800 leading-tighter-custom tracking-tight-custom">
            {title}
          </h1>
          <p className=" max-w-lg mx-auto lg:mx-0 text-lg md:text-lg text-gray-600 leading-normal-custom tracking-tight-custom">
            {description}
          </p>
          <div className="">
            <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white h-12 px-8 text-base">
              {buttonText}
            </Button>
          </div>
        </div>

        {/* 🔹 Image Area (Hidden on mobile/tablet) */}
        <div className="hidden lg:block lg:w-3/4  md:-mr-25">
          <div className="relative">
            {/* Main showcase image */}
            <Image
              src={mainImageUrl}
              alt="Financial data overview"
              width={1200}
              height={600}
              className="rounded-lg"
              priority
            />

            {/* Absolutely positioned overlay items with parallax */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 left-[-35px] bottom-12 w-1/3"
              style={{ y: phoneY }} // Apply parallax
            >
              <Image
                src={phoneImageUrl ?? "/default-phone.png"}
                alt={phoneImageUrl ? "Mobile app interface" : ""}
                width={800}
                height={700}
                className="rounded-2xl"
              />
            </motion.div>
            
            {/* Parallax Bubbles */}
            <MotionBubble className="w-22 h-22 bottom-8 right-1/4" yRange={[0, -10]} />
            <MotionBubble className="w-10 h-10 top-45 left-1/4" yRange={[ 0, -10]} />

            <MotionBubble className="w-20 h-20 top-8 left-1/4" yRange={[0, 60]} />
          </div>
        </div>
      </div>      
              
      {/* 2. Trusted By Section */}
      <TrustedBySection logos={trustedLogos} />     
    </section>
  );
}