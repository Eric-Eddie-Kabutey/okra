import Link from "next/link";

import { Button } from "../ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

import { navLinks } from "@/lib/data";

// --- Mobile Dropdown Menu Component ---
export default function MobileDropdownMenu({ onClose }: { onClose: () => void }) {
  return (
    // This is the dropdown container.
    // - `fixed`: Positions relative to the viewport.
    // - `top-30`: Starts 30 units (the height of the navbar) from the top.
    // - `left-0 w-full`: Spans the full width.
    // - `h-[calc(100vh-5rem)]`: Fills the REMAINING viewport height. 5rem = h-20.
    // - `z-40`: Sits just below the header's z-index (50).
    <div className="fixed top-25 left-0 w-full h-[calc(100vh-8rem)] bg-white z-40 animate-in slide-in-from-top-2 duration-300 outline">
      <div className="flex flex-col h-full">
        {/* Scrollable area for the accordion links */}
        <div className="flex-grow overflow-y-auto p-6">          
          <Accordion type="single" collapsible className="w-full pb-24">
            {navLinks.map((link) =>
              link.sublinks ? (
                <AccordionItem value={link.title} key={link.title}>
                  <AccordionTrigger className="text-lg font-medium hover:no-underline py-4">
                    {link.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="pl-4 pt-2 space-y-4">
                      {link.sublinks.map((sublink) => (
                        <li key={sublink.title}>
                          <Link href={sublink.url} className="text-gray-600 hover:text-gray-900" onClick={onClose}>
                            {sublink.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <Link
                  key={link.title}
                  href={link.href!}
                  onClick={onClose}
                  className="flex w-full items-center py-4 text-lg font-medium border-b"
                >
                  {link.title}
                </Link>
              )
            )}
          </Accordion>
        </div>

        {/* --- Sticky Footer for MOBILE ONLY --- */}
        {/* - `md:hidden`: This footer only appears on screens smaller than the 'md' breakpoint. */}
        {/* - `p-4 border-t`: Provides spacing and a separator line. */}
        <div className="md:hidden p-6 border-t bg-white">
          <div className="space-y-4">
            <Button className="w-full bg-green-500 hover:bg-green-600 text-white h-12 text-base">Contact sales</Button>
            <Button variant="ghost" className="w-full h-12 text-base">Login</Button>
          </div>
        </div>
      </div>
    </div>
  );
}