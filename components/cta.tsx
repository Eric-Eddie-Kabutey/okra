// components/cta-section.tsx
import Link from 'next/link';
import { Button } from './ui/button';

// This component creates a call-to-action section with a decorative pattern and gradient overlay
// The pattern is a simple SVG with lines and curves, and the gradient overlay fades from solid color to transparent
// The content includes a heading and a button, styled to stand out against the background
export const CtaPattern = () => (
  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern
        id="cta-pattern"
        patternUnits="userSpaceOnUse"
        width="100"
        height="80"
        patternTransform="rotate(45)"
      >
        <path d="M 0,10 l 80,0" stroke="#fff" strokeWidth="1" />
        <path d="M 0,30 Q 20,40 40,30 T 80,30" stroke="#fff" strokeWidth="1" fill="none" />
        <path d="M 0,50 l 80,0" stroke="#fff" strokeWidth="1" />
        <path d="M 0,70 Q 20,60 40,70 T 80,70" stroke="#fff" strokeWidth="1" fill="none" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#cta-pattern)" />
  </svg>
);


export function Cta() {
  return (
    <section className="bg-white py-24">
      <div className="container max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main container with relative positioning and overflow hidden */}
        <div className="relative bg-[#7664fe] rounded-2xl p-8 md:px-12 md:py-18 overflow-hidden">
          
          {/* Layer 1: The decorative pattern SVG, filling the container */}
          <div aria-hidden="true" className="absolute top-0 bottom-0 right-0 opacity-20 z-50">
            {/* <CtaPattern /> */}
          </div>

          {/* Layer 2: The gradient overlay that creates the fade effect */}
          {/* It goes from solid indigo on the left to transparent on the right, revealing the pattern */}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-indigo-500/80 to-transparent"></div>

          {/* Layer 3: The content, which needs a relative position to sit on top of the other layers */}
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white max-w-lg text-center md:text-left">
              Get 100 free API calls when you sign up
            </h2>
            <Button 
              asChild 
              size="lg" 
              className="bg-white text-lg text-indigo-600 hover:bg-gray-100 flex-shrink-0 font-semibold px-8 py-6"
            >
              <Link href="#">Contact sales</Link>
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}