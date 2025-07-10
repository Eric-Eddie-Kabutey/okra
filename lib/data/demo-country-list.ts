// --- 4. Demo Implementation ---

import { CountryDemo } from "@/types/demo-country";

export const countriesData: CountryDemo[] = [
    {
      name: "Nigeria",
      flagUrl: "/assets/icons/nigeria.svg",
      demos: [
        {
          title: "Financial data",
          description: "Preview a customer connecting their bank account via Okra to share financial data with a merchant.",
          icons: ["/assets/icons/heritage-bank-circular.svg", "/assets/icons/uba-circular.svg", "/assets/icons/revenue-circular.svg", "/assets/icons/identity-circular.svg"],
          isComingSoon: false,
        },
        {
          title: "Payments",
          description: "Preview a customer making a payment via Okra for a good or service.",
          icons: ["/assets/icons/union-bank-circular.svg", "/assets/icons/fcmb-circular.svg",  "/assets/icons/wallet-circular.svg"],
          isComingSoon: false,
        }
      ]
    },
    {
      name: "South Africa",
      flagUrl: "/assets/icons/south-africa.svg",
      demos: [
        {
          title: "Financial data",
          description: "Preview a customer connecting their bank account via Okra to share financial data with a merchant.",
          icons: ["/assets/icons/african-bank-circular.svg", "/assets/icons/absa-bank-circular.svg", "/assets/icons/revenue-circular.svg", "/assets/icons/identity-circular.svg"],
          isComingSoon: false,
        },
        {
          title: "Payments",
          description: "Preview a customer making a payment via Okra for a good or service.",
          icons: ["/assets/icons/fbn-circular.svg", "/assets/icons/chippercash-circular.svg", "/assets/icons/wallet-circular.svg"],
          isComingSoon: true,
        }
      ]
    },
    {
      name: "Kenya",
      flagUrl: "/assets/icons/kenya.svg",
      demos: [
        {
          title: "Financial data",
          description: "Preview a customer connecting their bank account via Okra to share financial data with a merchant.",
          icons: ["/assets/icons/wallet-circular.svg", "/assets/icons/stanbic-circular.svg", "/assets/icons/revenue-circular.svg", "/assets/icons/identity-circular.svg"],
          isComingSoon: true,
        },
        {
          title: "Payments",
          description: "Preview a customer making a payment via Okra for a good or service.",
          icons: ["/assets/icons/standard-chartered-circular.svg", "/assets/icons/absa-bank-circular.svg", "/assets/icons/wallet-circular.svg"],
          isComingSoon: true,
        }
      ]
    }
  ];