import { NavLink, LogoData } from "./types";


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
        url: "/products/pricing", 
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
        icon: "/assets/icons/lending.svg" 
      },
      { 
        title: "Personal finance", 
        url: "/use-cases/personal-finance", 
        icon: "/assets/icons/personal-finance.svg" 
      },
      { 
        title: "Digital banks", 
        url: "/use-cases/digital-banks", 
        icon: "/assets/icons/digital-banks.svg" 
      },
      { 
        title: "Remittance", 
        url: "/use-cases/remittance", 
        icon: "/assets/icons/remittance.svg" 
      },
      { 
        title: "Business finance", 
        url: "/use-cases/business-finance", 
        icon: "/assets/icons/business-finance.svg" 
      },
    ],
  },
  {
    title: "Developers",
    sublinks: [
      { 
        title: "Get started", 
        url: "/developers/get-started", 
        icon: "/assets/icons/get-started.svg" 
      },
      { 
        title: "Developer docs", 
        url: "/developers/developer-docs", 
        icon: "/assets/icons/developer-docs.svg" 
      },
      { 
        title: "API reference", 
        url: "/developers/api-reference", 
        icon: "/assets/icons/api-reference.svg" 
      },
      { 
        title: "Libraries and SDKs", 
        url: "/developers/libraries-and-sdks", 
        icon: "/assets/icons/libraries-and-sdks.svg" 
      },
      { 
        title: "Developer community", 
        url: "/developers/developer-community", 
        icon: "/assets/icons/developer-community.svg" 
      },
      { 
        title: "API status", 
        url: "/developers/api-status", 
        icon: "/assets/icons/api-status.svg" 
      },
    ],
  },
  {
    title: "Company",
    sublinks: [
      { 
        title: "Careers", 
        url: "/company/careers", 
        icon: "/assets/icons/careers.svg" 
      },
      { 
        title: "Customers", 
        url: "/company/customers", 
        icon: "/assets/icons/customers.svg" 
      },
      { 
        title: "For consumers", 
        url: "/company/for-consumers", 
        icon: "/assets/icons/for-consumers.svg" 
      },
      { 
        title: "Contact us", 
        url: "/company/contact-us", 
        icon: "/assets/icons/contact-us.svg" 
      },
      { 
        title: "Blog", 
        url: "/company/blog", 
        icon: "/assets/icons/blog.svg" 
      }
    ],
  },
  {
    title: "Legal",
    sublinks: [
      { 
        title: "Developer policy", 
        url: "/legal/developer-policy", 
        icon: "/assets/icons/developer-policy.svg" 
      },
      { 
        title: "Privacy policy", 
        url: "/legal/privacy-policy", 
        icon: "/assets/icons/privacy-policy.svg" 
      },
      { 
        title: "Okra IMS", 
        url: "/legal/okra-ims", 
        icon: "/assets/icons/okra-ims.svg" 
      },      
      { 
        title: "Cookies policy", 
        url: "/legal/cookies-policy", 
        icon: "/assets/icons/cookies-policy.svg" 
      },
      { 
        title: "End user agreement", 
        url: "/legal/end-user-agreement", 
        icon: "/assets/icons/end-user-agreement.svg" 
      },
      { 
        title: "End user privacy policy", 
        url: "/legal/end-user-privacy-policy", 
        icon: "/assets/icons/end-user-privacy-policy.svg" 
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