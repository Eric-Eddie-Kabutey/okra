// components/how-okra-powers-business.tsx
import { USE_CASES } from '@/lib/data/products/products';
import { UseCaseCard } from './use-case-card';



export function ProductListing() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="container mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-start mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            How Okra powers businesses
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-600">
            A single API for multiple use cases across industries.
          </p>
        </div>

        {/* Responsive Grid of Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((useCase) => (
            <UseCaseCard key={useCase.id} useCase={useCase} />
          ))}
        </div>
      </div>
    </section>
  );
}