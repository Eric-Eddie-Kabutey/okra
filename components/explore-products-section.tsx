// components/explore-products-section.tsx
"use client";

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { CORE_PRODUCTS } from '@/lib/data';
import { CoreProduct } from '@/lib/types';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

// --- Reusable SVG Shape Component ---
// const CardShape = ({ type }: { type: CoreProduct['shape']['type'] }) => {
//   const colorClasses = {
//     yellow: 'text-yellow-300',
//     green: 'text-green-300',
//     blue: 'text-blue-300',
//   };
//   return (
//     <svg viewBox="0 100 400 100" className={`absolute bottom-0 w-full h-auto ${colorClasses[type]}`} fill="currentColor">
//       <path d="M0,50 Q50,0 100,50 L100,100 L0,100 Z" />
//     </svg>
//   );
// };


// --- Individual Product Card ---
const ProductCard = ({ product }: { product: CoreProduct }) => (
  <div className="relative bg-[#f4f6f8] rounded-2xl py-10 px-4 h-full flex flex-col gap-8 overflow-hidden">
    {/* Card Header */}
    <div className="flex-grow flex flex-col gap-4">
      <p className="font-semibold text-sm text-[#627490] tracking-wider uppercase">{product.name}</p>
      <h3 className="text-2xl max-w-[228px] md:max-w-[100%] md:text-4xl font-bold text-[#344053]">{product.tagline}</h3>
      <p className=" text-[#445368] max-w-[444px]">{product.description}</p>
      <Button asChild className="w-[140px] bg-[#009e74] hover:bg-[#009e74] text-white text-xl font-medium rounded-lg">
        <Link href={product.cta.url} className='py-6'>{product.cta.text}</Link>
      </Button>
    </div>
    <div>
      <hr className='bg-gray-400 w-full h-[1px]' />
    </div>
    
    {/* Companies & Image Footer */}
    <div className=" flex flex-col gap8">
      <div className="flex flex-col gap-8">
        <p className="text-base font-medium text-gray-500">{product.worksWith}</p>
        <div className="flex items-center">
          {product.logos.map(logo => (
            <Image key={logo.alt} src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
          ))}
        </div>
      </div>
      
      <div className="relative overflow-hidden flex flex-col justify-center items-center z-5 h-[156px]">
        {/* <CardShape type={product.shape.type} /> */}
            <Image 
              src={product.image.src} 
              alt={`${product.name} showcase`} 
              fill
              className="object-fill w-full h-full rounded-lg shadow-xl"
            />
      </div>
        <div className="absolute z-1 -left-5 right-5 bottom-10   h-[64px] rounded bg-[#f7d002] w-full">
          <Image src={product.bgSVG.src} alt={`${product.bgSVG.alt} thumbnail`} width={100} height={100} className="absolute left-0 right-0 w-full h-full" />
        </div>
    </div>
  </div>
);


// --- Main Section Component ---
export function ExploreProductsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback((index: number) => {
    emblaApi?.scrollTo(index);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <section className="container max-w-[1000px] mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* 1. Text Area / Navigation */}
        <div className="lg:w-1/3">
          <h2 className="text-[1.5rem] md:text-4xl font-bold text-gray-800 mb-3">Explore core <br/> products</h2>
          <Link href="#" className="inline-flex items-center gap-2 text-[#009e74] text-xl font-medium hover:text-green-700">
            See all products 
            <ArrowRight className="h-4 w-4" />
          </Link>

          <nav className="hidden md:block mt-10 space-y-2">
            {CORE_PRODUCTS.map((product, index) => (
              <button
                key={product.id}
                onClick={() => scrollTo(index)}
                className="w-full flex items-center gap-4 text-left p-3 rounded-lg transition-colors"
              >
                <div className={cn(
                  "w-2.5 h-2.5 rounded-full border-2 transition-all",
                  selectedIndex === index ? "bg-green-500 border-green-500" : "bg-gray-300 border-gray-300"
                )}></div>
                <input type="radio" name="product" id={`product-${index}`} className={cn(
                  "w-4 h-4 rounded-full border-2 transition-all",
                  selectedIndex === index ? "accent-green-500 border-green-500" : "bg-gray-300 border-gray-300 ", selectedIndex === index ? "cursor-not-allowed" : "cursor-pointer"
                )} />
                <label htmlFor={`product-${index}`} className={cn(
                  "text-lg font-medium cursor-pointer",
                  selectedIndex === index ? "text-gray-900" : "text-gray-500", selectedIndex === index ? "cursor-not-allowed" : "cursor-pointer"
                )}>{product.name}</label>
                {/* <span className={cn(
                  "text-lg font-medium",
                  selectedIndex === index ? "text-gray-900" : "text-gray-500"
                )}>
                  {product.name}
                </span> */}
              </button>
            ))}
          </nav>
        </div>

        {/* 2. Showcase Area (Carousel) */}
        <div className="lg:w-2/3">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {CORE_PRODUCTS.map((product) => (
                <div key={product.id} className="embla__slide flex-shrink-0 w-full min-w-0">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Controls for Mobile/Tablet */}
          <div className="lg:hidden flex justify-center items-center gap-3 mt-8">
            {CORE_PRODUCTS.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-colors",
                  selectedIndex === index ? "bg-green-500" : "bg-gray-300"
                )}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}