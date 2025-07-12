"use client";

import React from 'react';
import { Button } from '@/components/ui/button';

// --- 1. Type Definitions for Reusability ---

type PricingTier = {
  id: string;
  tagline?: string;
  title: string;
  description: string;
  features: string[];
  ctaLabel: string;
};

type PricingSectionProps = {
  title: React.ReactNode;
  description: string;  
};

// --- 2. Helper Components ---

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

// Decorative SVG for the background
const WavyLinePattern = () => (
    <svg className="w-full h-full text-slate-200/50" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M-10 20 Q 15 -10, 40 20 T 90 20" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M-10 50 Q 15 20, 40 50 T 90 50" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M-10 80 Q 15 50, 40 80 T 90 80" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
);

// Reusable Pricing Card for the main 3-column layout
export const PricingCard = ({ tagline, title, description, features, ctaLabel }: PricingTier) => (
  <div className="flex flex-col h-full p-8 bg-white border border-gray-200/80 rounded-2xl shadow-sm">
    {tagline && <p className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-2">{tagline}</p>}
    <h3 className="text-3xl font-bold text-slate-800">{title}</h3>
    <p className="mt-4 text-slate-600 leading-relaxed text-sm">{description}</p>
    <ul className="mt-6 space-y-3 text-sm flex-grow">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start gap-3">
          <CheckIcon />
          <span className="text-slate-700">{feature}</span>
        </li>
      ))}
    </ul>
    <div className="mt-8">
      <Button className="w-full bg-emerald-600 hover:bg-emerald-700">{ctaLabel}</Button>
    </div>
  </div>
);

// --- 3. Main "Flexible Pricing" Component ---

export const PricingSection = ({ title, description }: PricingSectionProps) => {
  return (
    <section className="relative bg-slate-50 py-16 sm:py-24 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 -translate-x-1/2 w-96 h-96 opacity-50 hidden lg:block"><WavyLinePattern /></div>
      <div className="absolute top-0 right-0 translate-x-1/2 w-96 h-96 opacity-50 hidden lg:block"><WavyLinePattern /></div>
      
      <div className="container mx-auto max-w-5xl px-4 relative z-10">
        {/* Header */}
        <div className="text-start md:text-center max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight">{title}</h2>
          <p className="mt-4 text-slate-600">{description}</p>
        </div>
       
      </div>
    </section>
  );
};


// --- 4. Demo Implementation ---

export const mainTiersData: PricingTier[] = [
    { id: 'free', tagline: 'STARTERS', title: 'Free', description: 'Ideal for startups, building and testing out new products. Get your API keys and start testing, instantly.', features: ['100 free API calls', 'Test in sandbox environment', 'Unlimited test credentials', 'Developer support', 'Widget design customization', 'Real-time Slack notifications'], ctaLabel: 'Contact sales'},
    { id: 'growth', tagline: 'GROWTH', title: 'Pay as you go', description: 'Ideal for SMEs building at higher growth rate. Pay as you go with no commitments.', features: ['Everything in Free plan', 'Go live on production environment', 'App conversion insights', 'Project views', 'Manual services', 'Pre-paid wallet'], ctaLabel: 'Contact sales'},
    { id: 'scale', tagline: 'SCALE', title: 'Enterprise', description: 'Ideal for companies building at scale and with multiple data needs. Contact us and we\'ll help you get setup.', features: ['Everything in Pay as you go', 'Volume discount (30% - 80%)', 'Account management', 'Direct communications channel', 'Integration consulting'], ctaLabel: 'Contact sales'},
];

export const liteTierData: PricingTier = {
    id: 'lite', tagline: 'INTRODUCING', title: 'Okra Lite', description: 'A collection of key products to enable your business to launch quickly, get essential financial information and scale up as needed.', features: ['Startup friendly pricing', 'Ideal for startups, micro-lenders and teams with little or no technical staff', 'Collection of Authentication, KYC and financial history products', 'Developer support'], ctaLabel: 'Contact sales'
};

export const PricingSectionDemo = () => (
    <PricingSection 
        title={<>Flexible pricing to meet your business needs.</>}
        description="We offer pricing options that fit people and organizations with different data needs. Find a plan that fits your business."
       
    />
);