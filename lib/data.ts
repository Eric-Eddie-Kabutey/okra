import { NavLink } from "./types";

export const navLinks: NavLink[] = [
    {
      title: "Products",
      sublinks: ["Auth", "Transactions", "Balance", "Identity"],
    },
    {
      title: "Use cases",
      sublinks: ["Lending", "Personal Finance", "Payments", "KYC & Onboarding"],
    },
    {
      title: "Developers",
      sublinks: ["Documentation", "API Reference", "Status", "SDKs"],
    },
    {
      title: "Company",
      sublinks: ["About Us", "Contact", "Careers", "Blog"],
    },
    { title: "Pricing", href: "/pricing" },
  ];