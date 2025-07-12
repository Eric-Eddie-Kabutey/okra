"use client";

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';

// --- 1. NEW Type Definitions for Detailed Products ---

type AdditionalProduct = {
  id: string;
  title: string;
  isBeta?: boolean;
  description: string;
};

type ProductDetail = {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  additionalProducts?: AdditionalProduct[];
};

// Original PricingTier type for the "Okra Lite" card
type PricingTier = {
  id: string;
  tagline?: string;
  title: string;
  description: string;
  features: string[];
  ctaLabel: string;
};

export const mainTiersData: PricingTier[] = [
    { id: 'free', tagline: 'STARTERS', title: 'Free', description: 'Ideal for startups, building and testing out new products. Get your API keys and start testing, instantly.', features: ['100 free API calls', 'Test in sandbox environment', 'Unlimited test credentials', 'Developer support', 'Widget design customization', 'Real-time Slack notifications'], ctaLabel: 'Contact sales'},
    { id: 'growth', tagline: 'GROWTH', title: 'Pay as you go', description: 'Ideal for SMEs building at higher growth rate. Pay as you go with no commitments.', features: ['Everything in Free plan', 'Go live on production environment', 'App conversion insights', 'Project views', 'Manual services', 'Pre-paid wallet'], ctaLabel: 'Contact sales'},
    { id: 'scale', tagline: 'SCALE', title: 'Enterprise', description: 'Ideal for companies building at scale and with multiple data needs. Contact us and we\'ll help you get setup.', features: ['Everything in Pay as you go', 'Volume discount (30% - 80%)', 'Account management', 'Direct communications channel', 'Integration consulting'], ctaLabel: 'Contact sales'},
];

// --- 2. NEW & Existing Helper Components ---

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
);

// Placeholder icons for product sections
const AuthIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />;
const BalanceIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />;
const TransactionsIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />;
const IdentityIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-6 0h6" />;
const PaymentsIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />;
const IncomeIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />;
const InfoIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />;


// NEW: Card for "Additional Products"
const AdditionalProductCard = ({ title, isBeta, description }: Omit<AdditionalProduct, 'id'>) => (
    <div className="flex flex-col">
        <h4 className="font-semibold text-slate-800 flex items-center gap-2">
            {title}
            {isBeta && <span className="text-xs bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded-full">BETA</span>}
        </h4>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
    </div>
);

// NEW: Main block for a single product category
const ProductDetailBlock = ({ icon, title, description, features, additionalProducts }: ProductDetail) => (
  <div className="py-12 border-b border-gray-400">
    <div className="flex items-center gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
        <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">{icon}</svg>
      </div>
      <h3 className="text-2xl font-bold text-slate-800">{title}</h3>
    </div>
    <p className="mt-4 text-slate-600 leading-relaxed max-w-3xl">{description}</p>
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
      {features.map(feature => (
        <div key={feature} className="flex items-center gap-3">
          <CheckIcon />
          <span className="text-slate-700">{feature}</span>
        </div>
      ))}
    </div>
    {additionalProducts && additionalProducts.length > 0 && (
      <div className="mt-10">
        <h4 className="font-semibold text-slate-800 flex items-center gap-2">
          Additional Products
          <InfoIcon />
        </h4>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {additionalProducts.map(product => <AdditionalProductCard key={product.id} {...product} />)}
        </div>
      </div>
    )}
  </div>
);

// The original PricingCard for the Lite plan
const PricingCard = ({ tagline, title, description, features, ctaLabel }: PricingTier) => (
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

// NEW: A header for the entire page section
const ProductsPageHeader = () => (
    <header className="bg-white border-b mt-10">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-slate-800">Products</h1>
            <div className="flex items-center gap-4">
                <a href="#faq" className="text-sm font-semibold text-slate-600 hover:text-slate-900">FAQs</a>
                <Button className="bg-emerald-600 hover:bg-emerald-700">Contact sales</Button>
            </div>
        </div>
    </header>
);

// --- 3. UPDATED Main Component ---

export const ProductsPageSection = ({ productDetails, liteTier }: { productDetails: ProductDetail[], liteTier: PricingTier }) => {
  return (
    <div className="bg-slate-50 -mt-20">
      
      <div className="container mx-auto max-w-5xl px-4 py-16">
        <Tabs defaultValue="most-businesses">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto h-auto bg-white border rounded-lg p-1.5">
            <TabsTrigger value="most-businesses">For most businesses</TabsTrigger>
            <TabsTrigger value="small-businesses" className="relative">
              For very small businesses
              <span className="absolute -top-2 -right-2 text-xs bg-green-100 text-green-800 font-semibold px-2 py-0.5 rounded-full">NEW</span>
            </TabsTrigger>
          </TabsList>
                  <TabsContent value="most-businesses" className="mt-8">
                      {/* card */}
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mainTiersData.map(tier => <PricingCard key={tier.id} {...tier} />)}
            </div>
          <ProductsPageHeader />
            {/* The old grid is replaced with a list of ProductDetailBlocks */}
            <div>
              {productDetails.map(product => (
                <ProductDetailBlock key={product.id} {...product} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="small-businesses" className="mt-8 flex justify-center">
             <div className="w-full lg:w-3/5">
                <PricingCard {...liteTier} />
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};


// --- 4. NEW & Existing Data ---


const productDetailsData: ProductDetail[] = [
    { id: 'auth', icon: <AuthIcon />, title: 'Authentication', description: 'A complete authentication methods designed for scale.', features: ['Mobile app authentication', 'Internet banking authentication', 'USSD authentication', 'Manual authentication'], additionalProducts: [ {id: 'acc', title: 'Accounts', description: 'Confirm the owner of a bank account using user account numbers'}, {id: 'ussd', title: 'USSD', isBeta: true, description: 'Give your end users access to their USSD account on mobile devices'}, {id: 'view', title: 'Complete View', description: 'Get a view of all financial accounts owned by the end user'}, {id: 'payment-auth', title: 'Payment Authentication', description: 'Collect debit authorization for future payments'} ]},
    { id: 'balance', icon: <BalanceIcon />, title: 'Balance', description: 'Get your customers real-time and historical account balance.', features: ['Realtime balance', 'Balance refresh', 'Historical balance'] },
    { id: 'transactions', icon: <TransactionsIcon />, title: 'Transactions', description: 'Access up to 24 months of transaction history with real-time refreshes for on-demand updates.', features: ['3-24 months transaction history', 'Standardized format for all banks', 'Business or personal accounts', 'Refresh at anytime'], additionalProducts: [ {id: 'refresh', title: 'Refresh Transactions', description: 'Refresh on-demand or periodically to pull new transactions'}, {id: 'network', title: 'Financial Network', description: 'Shows end-user network of financial interactions and beneficiaries'}, {id: 'spending', title: 'Spending Patterns', description: 'Retrieve a comprehensive record of your customer’s spending patterns'} ]},
    { id: 'identity', icon: <IdentityIcon />, title: 'Identity', description: 'Complete a direct and manual KYC check on customers', features: ['NUBAN verification', 'BVN verification', 'RC/TIN verification', 'BVN photos'], additionalProducts: [ {id: 'selfie', title: 'Selfie Verification', description: 'Verify identity with a selfie to speed up onboarding'} ]},
    { id: 'income', icon: <IncomeIcon />, title: 'Income', description: 'Review customer income history and future projections. Works for salaries from registered companies and unstructured income.', features: ['Salary or unstructured', 'Business revenue', 'Monthly breakdown', 'Income streams'] },
    { id: 'payments', icon: <PaymentsIcon />, title: 'Payments', description: 'Set up bank to bank payments through a flow designed with user experience and security in mind', features: ['Direct debit', 'Payment links', 'One time and recurring', 'Account garnishment'], additionalProducts: [ {id: 'bulk', title: 'Bulk', description: 'Initiate multiple debit payments via CSV upload.'} ]},
];

const liteTierData: PricingTier = {
    id: 'lite', tagline: 'INTRODUCING', title: 'Okra Lite', description: 'A collection of key products to enable your business to launch quickly, get essential financial information and scale up as needed.', features: ['Startup friendly pricing', 'Ideal for startups, micro-lenders and teams with little or no technical staff', 'Collection of Authentication, KYC and financial history products', 'Developer support'], ctaLabel: 'Contact sales'
};


// --- 5. Demo Implementation ---
export const ProductsPageDemo = () => (
    <ProductsPageSection
        productDetails={productDetailsData}
        liteTier={liteTierData}
    />
);