import { useEffect, useState } from "react";

import Link from "next/link";
import Image from "next/image";

import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";

import MobileDropdownMenu from "./MobileDropdownMenu";
import DesktopNav from "./DesktopNav";

// --- Main Navigation Component ---
export default function MainNavigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    // The nav bar itself. It's now the anchor for the mobile menu.
    <nav className="relative bg-white border-b border-gray-200">
      <div className="container max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-20">
                  {/* site logo */}
                  <div>
                      <Link
                          href="/" className="flex-shrink-0"
                          onClick={() => isMenuOpen && setIsMenuOpen(false)}>                          
                          <Image
                              src="/assets/logo/logo.svg"
                              alt="Okra Logo"
                              width={32}
                              height={32}
                              className="h-8 w-auto"
                          />
                      </Link>
                  </div>
                    
                  {/* site nav link which is hidden by default and visible on Large screen */}
            <div className="hidden lg:ml-10 lg:flex">
              <DesktopNav />
            </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="ghost">Login</Button>
            <Button className="bg-green-500 hover:bg-green-600 text-white">Contact sales</Button>
          </div>
          
          {/* --- Mobile & Tablet Header --- */}
          <div className="flex items-center lg:hidden">
            {/* Tablet/Small Laptop: Show Login/Contact in the header */}
            <div className="hidden md:flex items-center space-x-2">
              <Button variant="ghost">Login</Button>
              <Button className="bg-green-500 hover:bg-green-600 text-white">Contact sales</Button>
            </div>

            {/* Hamburger/Close button */}
            <Button
              variant="outline"
              size="icon"
              className="ml-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Conditionally render the new dropdown menu */}
      {isMenuOpen && <MobileDropdownMenu onClose={() => setIsMenuOpen(false)} />}
    </nav>
  );
}