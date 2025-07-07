"use client"
import { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Image from 'next/image';

// --- Helper: Define data structure for clarity ---
type Product = {
  id: string;
  label: string;
  tagline: string;
  title: string;
  description: string;
  companiesText: string;
  logos: { name: string; logo: React.ReactNode }[];
  mainImage: string;
  bgShape: React.ReactNode;
};

// --- Placeholder Components & SVGs ---
// Using simple text placeholders for logos as per the prompt's flexibility
const LogoPlaceholder = ({ name }: { name: string }) => (
  <div className="font-semibold text-gray-500 text-lg">{name}</div>
);

// Decorative background shapes
const YellowBlob = () => (
  <svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0 w-full h-auto z-0">
    <path fill="#FFD700" d="M0,128 C150,200 350,50 500,128 L500,200 L0,200 Z" transform="translate(0 30)"></path>
  </svg>
);

const GreenBlob = () => (
  <svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-0 left-0 w-full h-auto z-0">
    <path fill="#34D399" d="M0,128 C120,80 280,220 500,100 L500,200 L0,200 Z" transform="translate(0 30)"></path>
  </svg>
);


// --- Data for the products ---
const productData: Product[] = [
  {
    id: 'identity',
    label: 'Identity',
    tagline: 'IDENTITY',
    title: 'Speed up your onboarding',
    description: 'Reliably sign up your prospects with their KYC profile from any financial institution in seconds.',
    companiesText: 'Companies building with Identity',
    logos: [
      { name: 'Chaka', logo: <LogoPlaceholder name="Chaka" /> },
      { name: 'uLover', logo: <LogoPlaceholder name="uLover" /> },
      { name: 'Palmcredit', logo: <LogoPlaceholder name="Palmcredit" /> },
    ],
    mainImage: 'assets/image/explore-products/home-identity-shot.svg', // URL to the detailed Identity UI
    bgShape: <YellowBlob />,
  },
  {
    id: 'income',
    label: 'Income',
    tagline: 'INCOME',
    title: 'Supercharge financial management',
    description: 'Design personal financial management experiences with consolidated data.',
    companiesText: 'Companies building with Income',
    logos: [
      { name: 'renmoney', logo: <LogoPlaceholder name="renmoney" /> },
      { name: 'Blackcopper', logo: <LogoPlaceholder name="Blackcopper" /> },
      { name: 'swipe', logo: <LogoPlaceholder name="swipe" /> },
    ],
    mainImage: 'assets/image/explore-products/home-income-shot.svg', // URL to the detailed Income UI
    bgShape: <GreenBlob />,
  },
  {
    id: 'payments',
    label: 'Payments',
    tagline: 'PAYMENTS',
    title: 'Collect bank payments efficiently',
    description: 'Collect one-time and recurring payments from your customers via USSD and internet banking.',
    companiesText: 'Companies building with Income',
    logos: [
      { name: 'renmoney', logo: <LogoPlaceholder name="renmoney" /> },
      { name: 'Blackcopper', logo: <LogoPlaceholder name="Blackcopper" /> },
      { name: 'swipe', logo: <LogoPlaceholder name="swipe" /> },
    ],
    mainImage: 'assets/image/explore-products/home-payments-shot.svg', // URL to the detailed Income UI
    bgShape: <GreenBlob />,
    },
    {
        id: 'balance',
        label: 'Balance',
        tagline: 'BALANCE',
        title: 'Get real-time balance information',
        description: 'Validate the buying power of your customers and reduce failed payments.',
        companiesText: 'Companies building with Income',
        logos: [
          { name: 'renmoney', logo: <LogoPlaceholder name="renmoney" /> },
          { name: 'Blackcopper', logo: <LogoPlaceholder name="Blackcopper" /> },
          { name: 'swipe', logo: <LogoPlaceholder name="swipe" /> },
        ],
        mainImage: 'assets/image/explore-products/home-balance-shot.svg', // URL to the detailed Income UI
        bgShape: <GreenBlob />,
    },
    {
        id: 'transactions',
        label: 'Transactions',
        tagline: 'TRANSACTIONS',
        title: 'Get helpful financial context',
        description: 'Profile customers with transaction history data of up to 24 months.',
        companiesText: 'Companies building with Income',
        logos: [
          { name: 'renmoney', logo: <LogoPlaceholder name="renmoney" /> },
          { name: 'Blackcopper', logo: <LogoPlaceholder name="Blackcopper" /> },
          { name: 'swipe', logo: <LogoPlaceholder name="swipe" /> },
        ],
        mainImage: 'assets/image/explore-products/home-transactions-shot.svg', // URL to the detailed Income UI
        bgShape: <GreenBlob />,
    },
    {
        id: 'Authentication',
        label: 'Authentication',
        tagline: 'AUTHENTICATION',
        title: 'Verify financial credentials',
        description: 'Validate your customers’ financial information in real-time.',
        companiesText: 'Companies building with Income',
        logos: [
          { name: 'renmoney', logo: <LogoPlaceholder name="renmoney" /> },
          { name: 'Blackcopper', logo: <LogoPlaceholder name="Blackcopper" /> },
          { name: 'swipe', logo: <LogoPlaceholder name="swipe" /> },
        ],
        mainImage: 'assets/image/explore-products/home-authentication-shot.svg', // URL to the detailed Income UI
        bgShape: <GreenBlob />,
      },
];


// --- Main Component ---
export const CoreProducts = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Function to scroll to a specific slide
  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  // Effect to update our state when the user swipes the carousel
  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on('select', onSelect);
    // Set initial state
    onSelect();
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);


  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container max-w-[1120px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* 1. Left Text Area & Navigation */}
          <div className="lg:w-1/3">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Explore core products
            </h2>
            <a href="#" className="text-emerald-600 font-medium hover:text-emerald-700 transition-colors">
              See all products →
            </a>
            
            <nav className="mt-8 hidden lg:block">
              <ul className="space-y-6">
                {productData.map((product, index) => (
                  <li key={product.id}>
                    <button
                      onClick={() => scrollTo(index)}
                      className="flex items-center gap-4 text-left w-full"
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${selectedIndex === index ? 'bg-emerald-100' : 'bg-gray-200'}`}>
                        <div className={`w-3 h-3 rounded-full transition-all duration-300 ${selectedIndex === index ? 'bg-emerald-600 cursor-not-allowed' : 'bg-gray-400 cursor-pointer'}`}></div>
                      </div>
                      <span className={`text-lg font-medium transition-colors ${selectedIndex === index ? 'text-gray-800 cursor-not-allowed' : 'text-gray-500 cursor-pointer'}` }>
                        {product.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* 2. Right Showcase Area (Carousel) */}
          <div className="lg:w-2/3">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {productData.map((product) => (
                  <div key={product.id} className="flex-shrink-0 flex-grow-0 basis-full min-w-0">
                    <div className="bg-gray-50 rounded-2xl p-8 sm:p-10 relative overflow-hidden">
                      {/* Card Content */}
                      <div className="relative z-10">
                        <p className="font-semibold text-emerald-600 tracking-wider text-sm mb-2">{product.tagline}</p>
                        <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">{product.title}</h3>
                        <p className="text-gray-600 max-w-md mb-6">{product.description}</p>
                        <button className="bg-emerald-600 text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-emerald-700 transition-transform hover:scale-105">
                          Learn more
                        </button>
                        
                        <div className="mt-12 pt-8 border-t border-gray-200">
                          <p className="text-sm text-gray-500 mb-4">{product.companiesText}</p>
                          <div className="flex items-center gap-8">
                            {product.logos.map((company) => (
                               <div key={company.name}>{company.logo}</div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Card Footer Image & Decorative BG */}
                      <div className="relative pt-4 mt-14 md:mt-8 outline -mb-32 sm:-mb-40 z-10">
                         {/* Decorative shape sits behind the image */}
                         <div className="absolute left-0 bottom-0 -z-10">
                            {product.bgShape}
                         </div>
                         <Image 
                            src={product.mainImage} 
                                    alt={`${product.label} UI Showcase`} 
                                    width={100}
                                    height={100}
                            className="w-full h-full md:h-135 object-cover rounded-lg shadow-xl"
                         />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Carousel Controls for Mobile/Tablet */}
            <div className="mt-8 lg:hidden flex justify-center gap-3">
              {productData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${selectedIndex === index ? 'bg-emerald-600 cursor-not-allowed' : 'bg-gray-300 cursor-pointer'}`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};