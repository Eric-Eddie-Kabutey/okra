import { cn } from '@/lib/utils';
import { CardItem } from '@/types/use-case';
import Image from 'next/image';
import React from 'react';




// --- 2. Type Definitions ---

type UseCasesSectionProps = {  
  tagline?: string;
  heading?: string;
  description?: string;
  cards: CardItem[];
  // Prop to control desktop columns, with a default of 3.
  desktopCols?: 2 | 3 | 4; 
  bgColor?: string;
};



/**
 * A link with a slide-in underline and sliding arrow animation on hover.
 */
const AnimatedLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    // `group` is essential for triggering child animations on parent hover
    className="group inline-flex items-center gap-2 font-semibold text-emerald-600 transition"
  >
    <span className="relative">
      {children}
      {/* The underline effect */}
      <span
        className="absolute bottom-0 left-0 h-0.5 w-full origin-right scale-x-0 bg-emerald-600 transition-transform duration-300 ease-in-out group-hover:scale-x-100 group-hover:origin-left"
      />
    </span>
    {/* The arrow icon */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  </a>
);

/**
 * A single feature card.
 */
const FeatureCard = ({ iconUrl, title, subtitle, description, href }: CardItem) => (
  <div className="flex flex-col items-start gap-6">
    <div className="text-start">
      {iconUrl && (<Image src={iconUrl} alt={title} width={50} height={50} className="mx-auto h-12 w-12" />)}
    </div>
    {/* cards subheading is relatively small */}
    <h5 className="text-lg md:text-xl font-bold text-slate-800">{title}</h5>
    {subtitle && (
      <p className='text-slate-700 text-xl mb-2'>{subtitle}</p>
    )}
    <p className="text-slate-600 leading-relaxed">{description}</p>
    {href && (
      <div className="mt-auto">
        <AnimatedLink href={href}>Learn more</AnimatedLink>
      </div>
    )}
  </div>
);

/**
 * The main section component that renders a header and a grid of feature cards.
 */
export const UseCasesSection = (
  { tagline,
    heading,
    description,
    cards,
    desktopCols = 3 ,// Default to 3 columns
    bgColor = '#fff'
  }:
    UseCasesSectionProps) => {

   // This map is crucial. It converts the number prop to a full Tailwind class.
  // This ensures Tailwind's JIT compiler sees the class and generates the CSS.
  const gridColsMap = {
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
  };

  return (
    <section className={cn("py-10 sm:py-16", bgColor ? "bg-" : "bg-white")}>
      <div className="container mx-auto max-w-5xl px-4">
        {/* Optional Header */}
        {(tagline || heading) && (
          <div className="mb-12 flex flex-col gap-4 md:gap-4">
            {tagline && (
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-4">
                <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
              </p>
            )}
            {heading && (
              <h3 className="text-2xl font-bold md:text-3xl text-slate-800 max-w-[640px] leading-10">
                {heading}
              </h3>
            )}

            {description && (
              <p className='text-slate-800 max-w-[544px]'>{description}</p>
            )}
          </div>
        )}

        {/* 
          This is the GRID CONTAINER.
          - Mobile: 1 column
          - Tablet: 2 columns
          - Laptop/Desktop: Dynamically set by the `desktopCols` prop
        */}
        <div className={cn(
          'grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12',
          gridColsMap[desktopCols] // Apply the correct desktop class from our map
        )}>
          {cards.map((card, index) => (
            <FeatureCard key={index} {...card} />
          ))}
        </div>      
      </div>
    </section>
  );
};
