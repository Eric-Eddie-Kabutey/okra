// components/site-header.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useScrollTracker } from "@/hooks/use-scroll-tracker";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { NAV_CATEGORIES } from "@/lib/data/navigation-data"; // Assuming you have this data file
import type { NavLink } from '@/types/navigation'; // Assuming you have this types file
import { Menu, X, ArrowRight } from "lucide-react";
import DesktopNav from "./menu/DesktopNav";
import Image from "next/image";


// --- Reusable NavLinkItem (from previous step, for consistency) ---
function NavLinkItem({ link }: { link: NavLink }) {
  // ... (code for this helper component remains the same)
  return (
    <Link href={link.href} className="group flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex-shrink-0 mt-1">
        <span className="h-5 w-5 text-gray-500 group-hover:text-green-500 transition-colors">
          <link.icon />
        </span>
      </div>
      <div>
        <p className="font-semibold text-gray-800 flex items-center gap-2">
          {link.label}
          {link.isBeta && (
            <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-0.5 rounded-full">BETA</span>
          )}
        </p>
        <p className="text-sm text-gray-500">{link.description}</p>
      </div>
    </Link>
  );
}


// --- Mobile Dropdown Menu ---
function MobileDropdownMenu({ isBannerVisible, onClose }: { isBannerVisible: boolean, onClose: () => void }) {
  return (
    // This is the core of the fix.
    // We use `cn` to conditionally set the `top` position and `height`.
    <div
      className={cn(
        "fixed left-0 w-full bg-white z-40 animate-in slide-in-from-top-2 duration-300",
        // When banner is visible, header height is h-12 + h-20 = h-32 (8rem)
        {
          "top-32 h-[calc(100vh-8rem)]": isBannerVisible,
          "top-20 h-[calc(100vh-5rem)]": !isBannerVisible,
        }
      )}
    >
      {/* The content is now in a scrollable container */}
      <div className="h-full overflow-y-auto p-4">
        <Accordion type="single" collapsible className="w-full">
          {NAV_CATEGORIES.map((category) => (
            <AccordionItem value={category.title} key={category.title}>
              <AccordionTrigger className="text-lg font-medium hover:no-underline py-4">
                {category.title}
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-4">
                  {category.links.map((link) => (
                    <NavLinkItem key={link.label} link={link} />
                  ))}
                </div>
                <Link href="#" className="inline-flex items-center gap-2 text-green-600 text-xl font-medium p-3" onClick={onClose}>
                  See all {category.title.toLowerCase()} <ArrowRight className="h-4 w-4" />
                </Link>
              </AccordionContent>
            </AccordionItem>
          ))}
          <Link href="/pricing" className="flex w-full items-center py-4 text-lg font-medium border-b" onClick={onClose}>
            Pricing
          </Link>
        </Accordion>
      </div>
    </div>
  );
}


// --- REFACTORED: MainNavigation now passes down banner state ---
function MainNavigation({ isBannerVisible }: { isBannerVisible: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  return (
    <nav className="relative bg-white border-b border-gray-200">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-20">
          <Link href="/" className="flex-shrink-0" onClick={() => isMenuOpen && setIsMenuOpen(false)}>
            <Image src="/assets/logo/logo.svg" alt="site logo" width={100} height={100} className="w-22 h-22 md:w-24 md:h-24 lg:w-28 lg:h-28" />
          </Link>

          {/* Desktop Navigation (un-comment if you have it) */}
          
          {/* <div className="hidden lg:flex items-center space-x-4">
             <DesktopNav /> 
          </div>  */}

          {/* --- THIS IS THE KEY CHANGE --- */}
          {/* We wrap DesktopNav in a div that centers it and takes up space */}
          <div className="hidden lg:flex flex-1 items-center justify-center">
            <DesktopNav />
          </div>
         

          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="ghost">Login</Button>
            <Button className="bg-green-500 hover:bg-green-600 text-white">Contact sales</Button>
          </div>

          {/* Mobile/Tablet Trigger - a single button that toggles */}
          <div className="flex items-center lg:hidden">
             {/* The Login/Contact Sales buttons that are part of the header */}
             <div className="hidden items-center space-x-2">
                <Button variant="ghost">Login</Button>
                <Button className="bg-green-500 hover:bg-green-600 text-white">Contact sales</Button>
             </div>
             {/* The close button (X) is now part of the header itself */}
             <Button
               variant="ghost"
               size="icon"
               className="ml-2"
               onClick={() => setIsMenuOpen(!isMenuOpen)}
             >
               {isMenuOpen ? <X className="h-20 w-20" /> : <Menu className="h-20 w-20" />}
               <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
             </Button>
          </div>
        </div>
      </div>
      
      {/* Conditionally render the dropdown menu, passing the banner state */}
      {isMenuOpen && <MobileDropdownMenu isBannerVisible={isBannerVisible} onClose={() => setIsMenuOpen(false)} />}
    </nav>
  );
}


// --- REFACTORED: SiteHeader now passes state to MainNavigation ---
export function SiteHeader() {
  const { isAtTop, scrollDirection } = useScrollTracker();
  const isVisible = isAtTop || scrollDirection === "up";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out",
        {
          "translate-y-0": isVisible,
          "-translate-y-full": !isVisible,
        }
      )}
    >
      <Banner isVisible={isAtTop} />
      {/* Pass the banner's visibility state down to the navigation component */}
      <MainNavigation isBannerVisible={isAtTop} />
    </header>
  );
}


// --- Banner Component (Unchanged) ---
function Banner({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className={cn(
        "bg-black transition-[height] duration-300 ease-in-out overflow-hidden flex items-center justify-between",
        {
          "h-12": isVisible, // 3rem
          "h-0": !isVisible,
        }
      )}
    >
          {/* ... banner content ... */}
      {/* <Banner isVisible={isVisible} /> */}
      <span className="hidden md:block opacity-100">
                    {/* special banner pattern */}
        {/* <BannerPattern /> */}
        <Image src="/assets/icons/banner/banner-pattern.svg" alt="banner patter left" width={100} height={100} className="w-62 h-full" />
            </span>
            <span className="hidden md:block opacity-100">
        {/* <BannerPattern className="transform -scale-x-100" /> */}
        <Image src="/assets/icons/banner/banner-pattern2.svg" alt="banner patter left" width={100} height={100} className="w-62 h-full" />
            </span>
    </div>
  );
}