"use client"; // This component uses hooks, so it must be a client component

import React from 'react';
import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';
import { cn } from '@/lib/utils'; // Assuming Shadcn UI setup for utility

export const ParallaxImage = () => {
  // 1. Get the scroll progress of the entire page (from 0 at the top to 1 at the bottom)
  const { scrollYProgress } = useScroll();

  // 2. Map the scroll progress to the background's vertical position.
  // When scrollYProgress is 0 (top), background-y is 120px.
  // When scrollYProgress is 1 (bottom), background-y is -500px.
  // Framer Motion handles the interpolation smoothly.
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['120px', '-500px']);
  
  // 3. Create a dynamic CSS `background-position` string.
  // This is safer and more performant than direct style manipulation.
  const backgroundPosition = useMotionTemplate`center ${backgroundY}`;

  return (
    <motion.div
      // 4. Apply the dynamic backgroundPosition to the style prop.
      className={cn(
        // These classes implement the core logic from your prompt
        "min-h-[500px] bg-cover bg-fixed bg-no-repeat",
        "transition-[background-position] duration-300 ease-in-out",
        "[will-change:background-position]",
        // On mobile, optionally disable the fixed attachment for better performance/behavior
        "md:bg-fixed"
      )}
      // Set the background image with inline styles for clarity
      style={{
        backgroundImage: "url('/assets/image/about/okra-group.5b209fdb.jpeg')", // High-res team photo
        backgroundPosition, // Apply the motion value
      }}
    />
  );
};