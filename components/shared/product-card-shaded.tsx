// components/how-okra-powers-business.tsx
import { USE_CASES } from '@/lib/data';
import { UseCaseCard } from './use-case-card';
import { cn } from '@/lib/utils';
import { UseCase } from '@/lib/types';

 type ProductCardShadedProps = {
   tagline?: string;
   heading: [string, string]; // perfect type for heading with a <br />
   description: string;
   cardData?: UseCase[]; // optional data
 }


export function ProductCardShaded({tagline, heading, description, cardData}: ProductCardShadedProps) {
  return (
    <section className="bg-gray-50 py-24">
      <div className="container mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}      
        <div className={cn(heading.length > 2 ? "mb-12" : "mb-0")}>
                  <p  className={cn(`text-sm font-bold uppercase tracking-wider text-emerald-600"`, heading.length > 0 ? "mb-2": "mb-0")}>
                    <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
                  </p>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight">
                    {heading[0]}
                    <br />
                    {heading[1]}
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            {description}
          </p>
        </div>

        {/* Responsive Grid of Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {cardData ? (cardData.map((useCase) => (
            <UseCaseCard key={useCase?.id} useCase={useCase} />
          ))) :
            (USE_CASES.map((useCase) => (
            <UseCaseCard key={useCase.id} useCase={useCase} />
          )))}
        </div>
      </div>
    </section>
  );
}