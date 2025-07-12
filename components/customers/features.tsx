import React from 'react';
import Image from 'next/image';

// --- 1. Type Definitions for Reusability ---

type FeaturedStoryProps = {
  tagline: string;
  title: React.ReactNode; // Using ReactNode for flexibility (e.g., <br /> tags)
  quote: string;
  author: {
    name: string;
    role: string;
    company: string;
  };
  link: {
    label: string;
    href: string;
  };
  imageUrl: string;
};

// --- 2. Reusable Animated Link Component ---
const AnimatedLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 font-semibold text-emerald-600 transition"
    >
      <span className="relative">
        {children}
        <span className="absolute bottom-0 left-0 h-0.5 w-full origin-right scale-x-0 bg-emerald-600 transition-transform duration-300 ease-in-out group-hover:scale-x-100 group-hover:origin-left" />
      </span>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7" />
      </svg>
    </a>
  );

// --- 3. Main Reusable "Featured Story" Component ---

export const FeaturedStorySection = ({
  tagline,
  title,
  quote,
  author,
  link,
  imageUrl,
}: FeaturedStoryProps) => {
  return (
    <section className="bg-[#f4f6f8] py-16 sm:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Main layout: side-by-side on desktop, stacked on mobile */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Column: Image */}
          <div className="lg:w-1/3 flex justify-center">
            <div className="relative w-72 h-auto">
              <Image
                src={imageUrl}
                alt="Mobile app screenshot showcasing the feature"
                width={350}
                height={715}
                className="rounded-3xl "
              />
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:w-2/3 text-start">
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-500 mb-2">
              <span className="bg-indigo-100/60 px-2 py-1 rounded">{tagline}</span>
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight mb-8">
              {title}
            </h2>
            <blockquote className="border-l-4 border-gray-200 pl-6 mb-8">
              <p className="text-lg text-slate-600 leading-relaxed italic">
                &quot;{quote}&quot;
              </p>
            </blockquote>
            <div className="mb-8">
              <p className="font-semibold text-slate-800">{author.name}</p>
              <p className="text-sm text-slate-500">{author.role}, {author.company}</p>
            </div>
            <AnimatedLink href={link.href}>{link.label}</AnimatedLink>
          </div>
          
        </div>
      </div>
    </section>
  );
};


// --- 4. Demo Implementation ---

// This is how you would use the component with the exact content from the screenshot.
export const FeaturedStoryDemo = () => (
  <FeaturedStorySection
    tagline="FEATURED STORY"
    title={
      <>
        See how Umba uses Okra to make    
        full banking services available to all    
        Africans
      </>
    }
    quote="Okra allows Umba users to seamlessly add their bank accounts to the service, and supply their transaction history, without cluncky document uploads and OCR approaches. Our customers can then obtain better-tailored services, a Umba has a far better understanding of their financial profile. This technology is allowing us to learn more and improve our offering more with every customer that joins."
    author={{
      name: 'Tiernan Kennedy',
      role: 'CEO',
      company: 'Umba'
    }}
    link={{
      label: 'Read story',
      href: '#'
    }}
    imageUrl="/assets/image/customers/customers-featured.svg" // Placeholder - replace with your image
  />
);