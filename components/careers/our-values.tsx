import React from 'react';

// --- 1. TyDefinitions for Reusability ---

type OurValuesProps = {
  tagline: string;
  title: React.ReactNode; // Using ReactNode for flexibility (e.g., <br /> tags)
  paragraphs: string[];
  cta: {
    label: string;
    href: string;
  };
};

// --- Main Reusable "Our Values" Component ---

export const OurValues = ({
  tagline,
  title,
  paragraphs,
  cta,
}: OurValuesProps) => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* The component is centered and text-aligned left */}
        <div className="text-left">
          
          {/* Tagline */}
          <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2 md:mb-4">
            {tagline}
          </p>
          
          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
            {title}
          </h2>

          {/* Paragraphs */}
          <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          {/* Call-to-action Button */}
          <a
            href={cta.href}
            className="mt-8 inline-block bg-emerald-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-emerald-700 transition-colors shadow-md"
          >
            {cta.label}
          </a>
          
        </div>
      </div>
    </section>
  );
};
