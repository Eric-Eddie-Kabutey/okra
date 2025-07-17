// components/site-footer.tsx
import Link from 'next/link';
import { SocialIcons } from '@/components/ui/icons';
import { navLinks } from '@/lib/data';
import { NavLink } from '@/lib/types';
import Image from 'next/image';
                   

// Helper component for rendering a single column of links
const FooterLinkColumn = ({ category }: { category: NavLink }) => (
  <div>
    <h4 className="font-semibold text-gray-900 mb-4">{category.title}</h4>
    <ul className="space-y-3">
      {category.sublinks?.map((link) => (
        <li key={link.title}>
          <Link href={link.url} className="text-gray-600 hover:text-gray-900 transition-colors">
            {link.title}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export function SiteFooter() {
  // Separate the data for easier layout management
  const products = navLinks.find((c) => c.title === 'Products')!;
  const useCases = navLinks.find((c) => c.title === 'Use Cases')!;
  const developers = navLinks.find((c) => c.title === 'Developers')!;
  const company = navLinks.find((c) => c.title === 'Company')!;
  const legal = navLinks.find((c) => c.title === 'Legal')!;

  return (
    <footer className="bg-white border-t">
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* --- Top Footer --- */}
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* 1. Social Links Section */}
          <div className="lg:flex-1 lg:pr-12">
            <Link href="/" className="inline-block mb-6">
              <Image src="/assets/logo/logo.svg" alt="site logo" width={100} height={100} className="w-22 h-22 md:w-24 md:h-24 lg:w-28 lg:h-28" />
            </Link>
            <div className="flex items-center space-x-5">
              <Link href="#" aria-label="Twitter"><SocialIcons.Twitter className="h-5 w-5 text-gray-500 hover:text-gray-900" /></Link>
              <Link href="#" aria-label="LinkedIn"><SocialIcons.LinkedIn className="h-5 w-5 text-gray-500 hover:text-gray-900" /></Link>
              <Link href="#" aria-label="GitHub"><SocialIcons.GitHub className="h-5 w-5 text-gray-500 hover:text-gray-900" /></Link>
              <Link href="#" aria-label="Slack"><SocialIcons.Slack className="h-5 w-5 text-gray-500 hover:text-gray-900" /></Link>
            </div>
          </div>

          {/* 2. Main Footer Content (Sitemap) */}
          <div className="lg:flex-[3]">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-32">
              
              {/* Products Column (spans 2 cols on tablet, 1 on laptop) */}
              <div className="sm:col-span-1 lg:col-span-1">
                <FooterLinkColumn category={products} />
              </div>

              {/* Use Cases + Developers Column */}
              <div className="space-y-10">
                <FooterLinkColumn category={useCases} />
                <FooterLinkColumn category={developers} />
              </div>

              {/* Company Column */}
              <div className="space-y-10">
                <FooterLinkColumn category={company} />
                <FooterLinkColumn category={legal} />                
              </div>

              {/* Legal Column */}
              {/* <div className='hidden md:block'>
                <FooterLinkColumn category={legal} />
              </div> */}

            </div>
          </div>
        </div>

        {/* --- Bottom Footer --- */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Okra, Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}