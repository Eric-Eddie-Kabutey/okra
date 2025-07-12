import React from 'react';
import { cn } from '@/lib/utils'; // Assuming Shadcn UI setup for utility

// --- 1. Type Definitions for Reusability ---

type StatCardProps = {
  id: number;
  value: string;
  description: string;
  backgroundColor: string; // Tailwind CSS class, e.g., 'bg-teal-100/50'
};

type StatsSectionProps = {
  title: React.ReactNode; // Using ReactNode for flexibility (e.g., <br /> tags)
  stats: StatCardProps[];
};

// --- 2. Main Reusable "Stats" Component ---

export const StatsSection = ({ title, stats }: StatsSectionProps) => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        
        {/* Centered Header */}
        <div className="text-start">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight">
            {title}
          </h2>
        </div>

        {/* Responsive Grid for Stat Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={cn(
                'p-8 rounded-2xl flex flex-col',
                stat.backgroundColor
              )}
            >
              <p className="text-4xl lg:text-5xl font-bold text-slate-800">
                {stat.value}
              </p>
              <p className="mt-4 text-slate-600 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};


// --- 3. Demo Implementation ---

// Placeholder data that matches the content and colors in the screenshot.
const statsData: StatCardProps[] = [
  {
    id: 1,
    value: '400+',
    description: 'Apps ranging from lending, personal finance, digital banks, and many more are securely powered by Okra.',
    backgroundColor: 'bg-teal-100/50',
  },
  {
    id: 2,
    value: '100+',
    description: 'Financial institutions’ integrations across Nigeria, South Africa, and Kenya.',
    backgroundColor: 'bg-lime-100/50',
  },
  {
    id: 3,
    value: '2M+',
    description: 'Users have connected their financial accounts to more than 400 apps they love.',
    backgroundColor: 'bg-indigo-100/50',
  },
];

// This is how you would use the component in your app.
export const StatsSectionDemo = () => (
  <StatsSection
    title={
      <>
        Okra powers hundreds of apps and financial        
        institutions, serving millions of people
      </>
    }
    stats={statsData}
  />
);