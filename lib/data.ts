import { NavLink, LogoData, CoreProduct, UseCase } from "./types";

// footer nav links
export const navLinks: NavLink[] = [  
  {
    title: "Products",
    sublinks: [
      { 
        title: "Authentication", 
        url: "/products/authentication", 
        icon: "/assets/icons/authentication.svg" 
      },
      { 
        title: "Balance", 
        url: "/products/balance", 
        icon: "/assets/icons/balance.svg" 
      },
      { 
        title: "Transactions", 
        url: "/products/transactions", 
        icon: "/assets/icons/transactions.svg" 
      },
      { 
        title: "Payments", 
        url: "/products/payments", 
        icon: "/assets/icons/payments.svg" 
      },
      { 
        title: "Income", 
        url: "/products/income", 
        icon: "/assets/icons/income.svg" 
      },
      { 
        title: "Identity", 
        url: "/products/identity", 
        icon: "/assets/icons/identity.svg" 
      },
      { 
        title: "Links", 
        url: "/products/links", 
        icon: "/assets/icons/links.svg" 
      },
      { 
        title: "Selfie Verification", 
        url: "/products/selfie-verification", 
        icon: "/assets/icons/selfie-verification.svg" 
      },
      { 
        title: "Guarantor", 
        url: "/products/guarantor", 
        icon: "/assets/icons/guarantor.svg" 
      },
      { 
        title: "Spending patterns", 
        url: "/products/spending-patterns", 
        icon: "/assets/icons/spending-patterns.svg" 
      },
      { 
        title: "Revenue", 
        url: "/products/revenue", 
        icon: "/assets/icons/revenue.svg" 
      },
      { 
        title: "Complete view", 
        url: "/products/complete-view", 
        icon: "/assets/icons/complete-view.svg" 
      },
      { 
        title: "Pricing", 
        url: "/pricing", 
        icon: "/assets/icons/pricing.svg" 
      },
      
    ],
  },
  {
    title: "Use Cases",
    sublinks: [
      { 
        title: "Lending", 
        url: "/use-cases/lending",         
      },
      { 
        title: "Personal finance", 
        url: "/use-cases/personal-finance",         
      },
      { 
        title: "Digital banks", 
        url: "/use-cases/digital-banks",         
      },
      { 
        title: "Remittance", 
        url: "/use-cases/remittance",         
      },
      { 
        title: "Business finance", 
        url: "/use-cases/business-finance",         
      },
    ],
  },
  {
    title: "Developers",
    sublinks: [
      { 
        title: "Get started", 
        url: "/get-started",         
      },
      { 
        title: "Developer docs", 
        url: "/docs",         
      },
      { 
        title: "API reference", 
        url: "/reference",         
      },
      { 
        title: "Libraries and SDKs", 
        url: "/references/sdks",         
      },
      { 
        title: "Developer community", 
        url: "/slack.okra.org",         
      },
      { 
        title: "API status", 
        url: "/status.okra.api", 
        
      },
    ],
  },
  {
    title: "Company",
    sublinks: [
      { 
        title: "Careers", 
        url: "/company/careers",         
      },
      { 
        title: "Customers", 
        url: "/company/customers",         
      },
      { 
        title: "For consumers", 
        url: "/company/for-consumers",         
      },
      { 
        title: "Contact us", 
        url: "/company/contact-us",         
      },
      { 
        title: "Blog", 
        url: "/company/blog",         
      }
    ],
  },
  {
    title: "Legal",
    sublinks: [
      { 
        title: "Developer policy", 
        url: "/developer-policy",         
      },
      { 
        title: "Privacy policy", 
        url: "/privacy-policy",         
      },
      { 
        title: "Okra IMS", 
        url: "/okra-ims",         
      },      
      { 
        title: "Cookies policy", 
        url: "/cookies-policy",         
      },
      { 
        title: "End user agreement", 
        url: "/end-user-agreement",         
      },
      { 
        title: "End user privacy policy", 
        url: "/end-user-privacy-policy",         
      }
    ],
  }
];
  
// Trusted by image data
// homepage trusted by images
export const trustedByIcons: LogoData[] = [
  {
    src: "/assets/icons/trusted-by/dlocal.svg",
    alt: "DLocal",
    width: 100,
    height: 40,
  },
  {
    src: "/assets/icons/trusted-by/food-court.svg",
    alt: "Foodcourt",
    width: 100,
    height: 40,
  },
  {
    src: "/assets/icons/trusted-by/fairmoney.svg",
    alt: "FairMoney",
    width: 100,
    height: 40,
  },
  {
    src: "/assets/icons/trusted-by/interswitch.svg",
    alt: "Interswitch",
    width: 100,
    height: 40,
  },
  {
    src: "/assets/icons/trusted-by/paga.svg",
    alt: "Paga",
    width: 100,
    height: 40,
  },
  {
    src: "/assets/icons/trusted-by/umba.svg",
    alt: "Umba",
    width: 100,
    height: 40,
  }
];

export const CORE_PRODUCTS: CoreProduct[] = [
  {
    id: "identity",
    name: "Identity",
    tagline: "Speed up your onboarding",
    description: "Reliably sign up your prospects with their KYC profile from any financial institution in seconds.",
    cta: { text: "Learn more", url: "#" },
    worksWith: "Companies building with Payments",
    logos: [
      { alt: "Chaka", src: "/assets/icons/trusted-by/chaka.svg", width: 80, height: 24 },
      { alt: "Glover", src: "/assets/icons/trusted-by/glover.svg", width: 80, height: 24 },
      { alt: "Palm-credit", src: "/assets/icons/trusted-by/palm-credit.svg", width: 80, height: 24 },
    ],
    image: { src: "/assets/image/explore-products/home-identity-shot.svg", width: 500, height: 100 },
    bgSVG: { src: "/assets/image/explore-products/home-products-pattern.svg", alt: "SVG background" },
  },
  {
    id: "income",
    name: "Income",
    tagline: "Supercharge financial management",
    description: "Design personal financial management experiences with consolidated data.",
    cta: { text: "Learn more", url: "#" },
    worksWith: "Companies building with Payments",
    logos: [
      { alt: "Chaka", src: "/assets/icons/trusted-by/chaka.svg", width: 80, height: 24 },
      { alt: "Glover", src: "/assets/icons/trusted-by/glover.svg", width: 80, height: 24 },
      { alt: "Palm-credit", src: "/assets/icons/trusted-by/palm-credit.svg", width: 80, height: 24 },
    ],
    image: { src: "/assets/image/explore-products/home-identity-shot.svg", width: 500, height: 100 },
    bgSVG: { src: "/assets/image/explore-products/home-products-pattern.svg", alt: "SVG background" },
  },
  // ... Add objects for Payments, Balance, Transactions, Authentication
  // using the content from the images provided.
  {
    id: "payments",
    name: "Payments",
    tagline: "Collect bank payments efficiently",
    description: "Collect one-time and recurring payments from your customers via USSD and internet banking.",
    cta: { text: "Learn more", url: "#" },
    worksWith: "Companies building with Payments",
    logos: [
        { alt: "Interswitch", src: "/logos/interswitch.svg", width: 130, height: 24 },
        { alt: "d.local", src: "/logos/d-local.svg", width: 90, height: 24 },
        { alt: "Foodcourt", src: "/logos/foodcourt.svg", width: 110, height: 24 },
    ],
    image: { src: "/product-payments.png", width: 600, height: 400 },
    bgSVG: { src: "/assets/image/explore-products/home-products-pattern.svg", alt: "SVG background" },
  },
];

// to be use for How Okra powers business section in the Home page
export const USE_CASES: UseCase[] = [
  {
    id: 'lending',
    iconSrc: '/assets/icons/business/lending.svg',
    category: 'Lending',
    title: 'Give out loans confidently',
    description: 'Match customers with sustainable loans in real-time, and lower your default rates.',
    href: '/use-cases/lending',
  },
  {
    id: 'digital-banks',
    iconSrc: '/assets/icons/business/digital-banks.svg',
    category: 'Digital Banks',
    title: 'Access crucial building blocks',
    description: 'Go to market faster with preset features needed to set up your digital bank.',
    href: '/use-cases/digital-banks',
  },
  {
    id: 'personal-finance',
    iconSrc: '/assets/icons/business/personal-finance.svg',
    category: 'Personal Finance',
    title: 'Design personalised experiences',
    description: 'Build tailored finance management experiences for each user with their financial information.',
    href: '/use-cases/personal-finance',
  },
  {
    id: 'remittance',
    iconSrc: '/assets/icons/business/remittance.svg',
    category: 'Remittance',
    title: 'Make payments with ease',
    description: 'Leverage bank-to-bank payments to boost conversions and increase your revenue.',
    href: '/use-cases/remittance',
  },
  {
    id: 'business-finance',
    iconSrc: '/assets/icons/business/financial-management.svg',
    category: 'Business Finance',
    title: 'Plan for the future',
    description: 'Use real-time data insights to make budgeting and future planning decisions.',
    href: '/use-cases/business-finance',
  },
];


export const BANK_LOGOS: Omit<LogoData, 'width' | 'height'>[] = [
  { alt: "First Bank of Nigeria", src: "/assets/icons/coverage/first-bank-circular.svg" },
  { alt: "UBA", src: "/assets/icons/coverage/uba-circular.svg" },
  { alt: "GTBank", src: "/assets/icons/coverage/gtbank-circular.svg" },
  { alt: "Access Bank", src: "/assets/icons/coverage/access-bank-circular.svg" },
  { alt: "Zenith Bank", src: "/assets/icons/coverage/zenith-bank-circular.svg" },
  { alt: "Alat Bank", src: "/assets/icons/coverage/alat-circular.svg" },
  { alt: "Ecobank", src: "/assets/icons/coverage/ecobank-circular.svg" },
  { alt: "FCMB", src: "/assets/icons/coverage/fcmb-circular.svg" },
  { alt: "Fidelity Bank", src: "/assets/icons/coverage/fidelity-bank-circular.svg" },
  { alt: "Globus Bank", src: "/assets/icons/coverage/globus-bank-circular.svg" },
  { alt: "Heritage Bank", src: "/assets/icons/coverage/heritage-bank-circular.svg" },
  { alt: "Keystone Bank", src: "/assets/icons/coverage/keystone-bank-circular.svg" },
  { alt: "Kuda Bank", src: "/assets/icons/coverage/kuda-bank-circular.svg" },
  { alt: "Lotus Bank", src: "/assets/icons/coverage/lotus-bank-circular.svg" },
  { alt: "Paga Bank", src: "/assets/icons/coverage/paga-circular.svg" },
  { alt: "Paystack Bank", src: "/assets/icons/coverage/paystack-circular.svg" },
  { alt: "Polaris Bank", src: "/assets/icons/coverage/polaris-bank-circular.svg" },
  { alt: "Providus Bank", src: "/assets/icons/coverage/providus-circular.svg" },
  { alt: "Rubies Bank", src: "/assets/icons/coverage/rubies-circular.svg" },
  { alt: "Stanbic Bank", src: "/assets/icons/coverage/stanbic-bank-circular.svg" },
  { alt: "Standard Chartered", src: "/assets/icons/coverage/standard-chartered-circular.svg" },
  { alt: "Suntrust Bank", src: "/assets/icons/coverage/suntrust-circular.svg" },
  { alt: "Titan Bank", src: "/assets/icons/coverage/titan-bank-circular.svg" },
  { alt: "Union Bank", src: "/assets/icons/coverage/union-bank-circular.svg" },
  { alt: "Unity Bank", src: "/assets/icons/coverage/unity-circular.svg" },
  { alt: "Wema Bank", src: "/assets/icons/coverage/wema-bank-circular.svg" },
];