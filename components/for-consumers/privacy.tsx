"use client"; 

import React from 'react';

// --- 1. Type Definitions for Reusability ---

type FeatureItem = {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  subList?: string[];
  learnMoreLink?: {
    label: string;
    href: string;
  };
};

type PrivacySectionProps = {
  tagline: string;
  title: React.ReactNode;
  description: string;
  primaryLink: {
    label: string;
    href: string;
  };
  features: FeatureItem[];
};

// --- 2. Helper Components ---

// Checkmark icon for sub-lists
const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

// Placeholder icons for feature blocks
const DatabaseIcon = () => <path d="M4 7v10c0 1.1.9 2 2 2h12a2 2 0 002-2V7M4 7c0-1.1.9-2 2-2h12a2 2 0 012 2M4 7h16M8 11h8M8 15h4" />;
const LockIcon = () => <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />;
const ControlsIcon = () => <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" />;


// Reusable animated link
const AnimatedLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a href={href} className="group inline-flex items-center gap-2 font-semibold text-emerald-600 transition">
        <span className="relative text-sm">{children}
            <span className="absolute bottom-[-2px] left-0 h-0.5 w-full origin-right scale-x-0 bg-emerald-600 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left" />
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 17l5-5-5-5" /></svg>
    </a>
);


// --- 3. Main "Privacy Features" Component ---

export const PrivacyFeatureSection = ({ tagline, title, description, primaryLink, features }: PrivacySectionProps) => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row lg:gap-16">
          
          {/* Left Column: Sticky Text */}
          <div className="lg:w-1/3 lg:sticky lg:top-24 self-start text-start flex flex-col gap-4">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2">{tagline}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800">{title}</h2>
            <p className="text-slate-600 mt-4 leading-relaxed">{description}</p>
            <div className="m-3">
              <AnimatedLink href={primaryLink.href}>{primaryLink.label}</AnimatedLink>
            </div>
          </div>

          {/* Right Column: Scrollable Feature List */}
          <div className="lg:w-2/3 mt-12 lg:mt-0">
            <div className="relative pl-12">
              {/* The vertical connecting line */}
              <div className="absolute left-4 top-2 h-[75%] w-1.5 bg-[#e8ebec]" aria-hidden="true" />
              
              <div className="space-y-16">
                {features.map((feature) => (
                  <div key={feature.id} className="relative">
                    <div className="absolute -left-13 top-0.5 w-11 h-11 flex items-center justify-center bg-slate-800 text-white rounded-full">
                       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{feature.icon}</svg>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">{feature.title}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed">{feature.description}</p>
                    {feature.subList && (
                      <ul className="mt-4 space-y-2">
                        {feature.subList.map((item, index) => (
                          <li key={index} className="flex items-center gap-3">
                            <CheckIcon />
                            <span className="text-slate-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {feature.learnMoreLink && (
                        <div className="mt-4">
                            <AnimatedLink href={feature.learnMoreLink.href}>{feature.learnMoreLink.label}</AnimatedLink>
                        </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};


// --- 4. Demo Implementation ---

const privacyFeaturesData: FeatureItem[] = [
    {
        id: 'data-share',
        icon: <DatabaseIcon />,
        title: 'Type of data you share',
        description: 'The type of data you share depends on the type of app you use and the type of services they offer to you. With your consent, they may request for data such as:',
        subList: ['Your identity', 'Transaction history', 'Account balance', 'Income history'],
    },
    {
        id: 'access-give',
        icon: <LockIcon />,
        title: 'Type of access you give',
        description: 'The type of access you give the apps you use is read-only access. This means that the data shared from your bank account cannot be used to perform any action on your account.',
    },
    {
        id: 'control-have',
        icon: <ControlsIcon />,
        title: 'Type of control you have',
        description: 'You have complete control over the type of data you share, with whom you share it, and how long you want them to have it. You can control which apps have access to your financial data from our consumer portal.',
        learnMoreLink: { label: 'Learn more', href: '#' },
    },
];

export const PrivacyFeatureDemo = () => (
    <PrivacyFeatureSection
        tagline="PRIVACY"
        title="Your privacy is our highest priority"
        description="Our reputation and success as a business depend on your privacy. With Okra you have control over access to your financial information and we do not share your data without your consent."
        primaryLink={{ label: 'See our privacy policy', href: '#' }}
        features={privacyFeaturesData}
    />
);