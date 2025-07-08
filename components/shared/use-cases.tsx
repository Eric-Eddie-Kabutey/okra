import { CardItem } from '@/types/use-case';
import Image from 'next/image';
import React from 'react';




// --- 2. Type Definitions ---

type UseCasesSectionProps = {
  tagline?: string;
  heading?: string;
  cards: CardItem[];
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
const FeatureCard = ({ iconUrl, title, description, href }: CardItem) => (
  <div className="flex flex-col items-start">
    <div className="mb-4 text-start">
      <Image src={iconUrl} alt={title} width={50} height={50} className="mx-auto h-12 w-12" />
    </div>
    <h3 className="mb-2 text-xl font-bold text-slate-800">{title}</h3>
    <p className="mb-4 text-slate-600 leading-relaxed">{description}</p>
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
export const UseCasesSection = ({ tagline, heading, cards }: UseCasesSectionProps) => {
  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Optional Header */}
        {(tagline || heading) && (
          <div className="mb-12">
            {tagline && (
              <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-4">
                <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
              </p>
            )}
            {heading && (
              <h2 className="text-2xl font-medium md:text-4xl md:font-extrabold text-slate-800">
                {heading}
              </h2>
            )}
          </div>
        )}

        {/* Responsive Grid for Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {cards.map((card, index) => (
            <FeatureCard key={index} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};


// This is how you would use the component in your app
// export const UseCasesDemo = () => (
//   <UseCasesSection
//     tagline="Use Cases"
//     heading="What can you build with Okra Authentication?"
//     cards={cardsData}
//   />
// );