import Link from "next/link";

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "../ui/navigation-menu";

import { navigationMenuTriggerStyle } from "./navigationMenuTriggerStyle";
import { ListItem } from "./list-item";

import { navLinks } from "@/lib/data";

// --- DesktopNav and ListItem helpers ---
export default function DesktopNav() {
    return (
       <NavigationMenu>
        <NavigationMenuList>
          {navLinks.map((link) =>
            link.sublinks ? (
              <NavigationMenuItem key={link.title}>
                <NavigationMenuTrigger>{link.title}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[200px] lg:w-[300px]">
                    {link.sublinks.map((sublink) => (
                      <ListItem key={sublink.title} href={sublink.url} title={sublink.title} />
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ) : (
              <NavigationMenuItem key={link.title}>
                <Link href={link.href!} legacyBehavior passHref>
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                    {link.title}
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            )
          )}
        </NavigationMenuList>
      </NavigationMenu>
    );
  }