"use client";

import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

// --- 1. Type Definitions for Reusability ---

type FaqItem = {
  id: string;
  question: string;
  answer: React.ReactNode; // Using ReactNode to allow for complex answers (e.g., multiple paragraphs)
};

type FaqSectionProps = {
  title: string;
  items: FaqItem[];
};

// --- 2. Main Reusable "FAQ" Component ---

export const FaqSection = ({ title, items }: FaqSectionProps) => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto max-w-4xl px-4">
        
        {/* Header */}
        <div className="text-start mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
            {title}
          </h2>
        </div>

        {/* Accordion List */}
        <Accordion
          type="single"
          collapsible
          className="w-full"
          defaultValue={items.length > 0 ? items[0].id : undefined} // Open the first item by default
        >
          {items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <AccordionTrigger className="text-left font-semibold text-slate-800 hover:no-underline data-[state=open]:text-emerald-600">
                {item.question}
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 text-slate-600 leading-relaxed">
                  {item.answer}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
      </div>
    </section>
  );
};


// --- 3. Demo Implementation ---

// Placeholder data that matches the content in the screenshot.
const faqData: FaqItem[] = [
  {
    id: 'item-1',
    question: 'What is Okra?',
    answer: <p>Okra is Africa’s Open Finance API. We help businesses automate certain processes that boost their business operations. We also enable customers to connect their bank accounts directly to applications and services they require using their internet or mobile banking credentials; this makes onboarding a faster and safer experience.</p>,
  },
  {
    id: 'item-2',
    question: 'How does Okra work?',
    answer: (
      <>
        <p>Once you implement Okra, your users will be able to connect their bank accounts to your app in just seconds. After which, you can retrieve financial information about that user.</p>
        <p>To create this connection, your users need to share their online credentials with Okra. We encrypt these credentials as we receive them and only use them to access the account in read-only mode.</p>
        <p>Once the link is created between your app and your user’s institution account, you can pull financial data. This includes the accounts in their name, the real-time balance, transaction information, etc.</p>
      </>
    ),
  },
  {
    id: 'item-3',
    question: 'Is there a volume discount?',
    answer: <p>Yes, we offer volume-based discounts for high-usage clients. Please contact our sales team to discuss your specific needs and get a custom quote.</p>,
  },
  {
    id: 'item-4',
    question: 'Can I do a free trial for testing?',
    answer: <p>Absolutely. Our free &quot;Starters&quot; plan is designed for this. You get 100 free API calls in a sandbox environment with unlimited test credentials to build and test your integration thoroughly.</p>,
  },
];

export const FaqSectionDemo = () => (
  <FaqSection
    title="Frequently Asked Questions"
    items={faqData}
  />
);