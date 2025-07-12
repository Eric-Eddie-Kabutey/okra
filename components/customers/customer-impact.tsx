import React from 'react';
import { cn } from '@/lib/utils'; // Assuming Shadcn UI setup for utility
import { ImpactStat } from '@/types/customer-impact';
import { impactStatsData } from '@/lib/data/customers/data';

// --- 1. Type Definitions for Reusability ---


type CustomerImpactProps = {
  title: React.ReactNode;
  stats: ImpactStat[];
  backgroundColor?: string;
};

// --- Reusable "Customer Impact" Component ---

export const CustomerImpactSection = ({
  title,
  stats,
  backgroundColor = 'bg-[#eee9ff]', // Default background matches the image
}: CustomerImpactProps) => {
  return (
    <section className={cn('py-16 sm:py-24', backgroundColor)}>
      <div className="container mx-auto max-w-6xl px-4">
        {/* Main layout: side-by-side on desktop, stacked on mobile */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-16">
          
          {/* Left Column: Title */}
          <div className="lg:w-1/3 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 leading-tight">
              {title}
            </h2>
          </div>

          {/* Right Column: Stats Grid */}
          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
              {stats.map((stat) => (
                <div key={stat.id}>
                  <p className="text-3xl font-semibold text-slate-800">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-xs">
                    {stat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};


// --- 3. Demo Implementation ---

// (
//       <span className="flex items-center gap-2">
//         days → seconds
//       </span>
//     ),



// This is how you would use the component in your app.
export const CustomerImpactDemo = () => (
  <CustomerImpactSection
    title={
      <>
        Helping Okra customers build       
        the impossible
      </>
    }
    stats={impactStatsData}
  />
);