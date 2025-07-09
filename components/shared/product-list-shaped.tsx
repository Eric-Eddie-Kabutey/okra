import { cn } from '@/lib/utils';
import { CardItem } from '@/types/use-case';
import Image from 'next/image';
import React from 'react';

// Extended to include icon and description to match the visual design

type ProductGridProps = {
  tagline: string;
  title: [string, string];
  products: CardItem[];
};


// --- 3. Reusable Components ---

/**
 * A single, clickable product card with a hover animation.
 */
const ProductCard = ({ iconUrl, title, description, href }: CardItem) => (
  <a
    href={href}
    // `group` is essential for triggering child animations on parent hover
    className="group block bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300"
  >
        <div className="mb-4">
            {iconUrl && (<Image
                src={ iconUrl }
                alt={title}
                width={50}
                height={50}
                className='w-8 h-8 md:w-12 md:h-12'
            />)}
    </div>
    <h3 className="text-lg font-bold text-slate-800 mb-2">
        <span className="relative inline-block">
            {title}
            {/* The underline effect. Slides in from the right. */}
            <span
                className="absolute bottom-[-2px] right-0 h-0.5 w-0 bg-indigo-500
                           transition-all duration-300 ease-out
                           group-hover:w-full group-hover:left-0 group-hover:right-auto"
            />
        </span>
    </h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </a>
);


/**
 * The main section component that renders a header and a grid of product cards.
 */
export const ProductListingShaped = ({ tagline, title, products }: ProductGridProps) => {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="container mx-auto max-w-6xl px-4">
        {/* Header Area */}
        <div className={cn(title.length > 2 ? "mb-12" : "mb-0")}>
          <p  className={cn(`text-sm font-bold uppercase tracking-wider text-emerald-600"`, title.length > 0 ? "mb-2": "mb-0")}>
            <span className="bg-emerald-100/60 px-2 py-1 rounded">{tagline}</span>
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight">
            {title[0]}
            <br />
            {title[1]}
          </h2>
        </div>

        {/* Responsive Grid for Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.title} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};

