import { SVGProps } from "react";

// logo component for clone site: replace the real site logo
export const OkraLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg width="112" height="32" viewBox="0 0 112 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M16 32C7.16344 32 0 24.8366 0 16C0 7.16344 7.16344 0 16 0C24.8366 0 32 7.16344 32 16C32 24.8366 24.8366 32 16 32Z" fill="#3DD98C"/>
    <path d="M16 26C21.5228 26 26 21.5228 26 16C26 10.4772 21.5228 6 16 6C10.4772 6 6 10.4772 6 16C6 21.5228 10.4772 26 16 26Z" stroke="#0B132B" strokeWidth="2"/>
    <path d="M12.666 19.333L19.3327 12.6663" stroke="#0B132B" strokeWidth="2" strokeLinecap="round"/>
    <path d="M43.08 12.5V23H40.04V12.5H43.08Z" fill="#0B132B"/>
    <path d="M57.6973 17.58C57.6973 20.9 55.4373 23.24 51.9373 23.24C48.4373 23.24 46.1773 20.9 46.1773 17.58C46.1773 14.22 48.4373 11.92 51.9373 11.92C55.4373 11.92 57.6973 14.22 57.6973 17.58ZM54.7773 17.58C54.7773 15.6 53.7173 14.18 51.9373 14.18C50.1573 14.18 49.0973 15.6 49.0973 17.58C49.0973 19.56 50.1573 21 51.9373 21C53.7173 21 54.7773 19.56 54.7773 17.58Z" fill="#0B132B"/>
    <path d="M68.5123 17.76C68.5123 19.38 67.8923 20.36 66.5723 20.96L69.1723 23H66.2123L63.8923 20.42H62.5123V23H59.4723V12.5H62.5123V17.3H63.6523L66.0123 12.5H69.0523L66.3923 17.06C67.7523 17.2 68.5123 17.44 68.5123 17.76ZM62.5123 14.76V15.04H65.2323C66.1923 15.04 66.7323 14.66 66.7323 14.04C66.7323 13.22 65.8523 12.9 64.6323 12.9H62.5123V14.76Z" fill="#0B132B"/>
    <path d="M80.1438 23.24C76.4238 23.24 73.9238 20.78 73.9238 17.5C73.9238 14.26 76.4238 11.92 80.1438 11.92C81.8238 11.92 83.2238 12.38 84.0838 13.26L82.2638 15.12C81.7638 14.64 81.1238 14.36 80.2038 14.36C78.4838 14.36 77.2238 15.54 77.2238 17.5C77.2238 19.5 78.4838 20.8 80.2038 20.8C81.1238 20.8 81.7638 20.52 82.2638 20.04L84.0838 21.9C83.2238 22.78 81.8238 23.24 80.1438 23.24Z" fill="#0B132B"/>
    <path d="M96.0963 12.5L92.0163 23H88.8563L92.9363 12.5H96.0963Z" fill="#0B132B"/>
    <path d="M101.492 12.5V23H98.4519V12.5H101.492Z" fill="#0B132B"/>
    <path d="M111.411 12.5V14.76H106.611V16.82H110.691V18.98H106.611V20.74H111.711V23H103.571V12.5H111.411Z" fill="#0B132B"/>
  </svg>
);

// banner pattern component for clone site: replace the real site banner pattern
export const BannerPattern = (props: SVGProps<SVGSVGElement>) => (
  <svg width="220" height="48" viewBox="0 0 220 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M-10 48L40 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M10 48L60 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M30 48L80 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M50 48L100 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M70 48L120 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M90 48L140 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M110 48L160 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M130 48L180 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M150 48L200 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
    <path d="M170 48L220 -1.90735e-06" stroke="#3DD98C" strokeWidth="2"/>
  </svg>
);

// Add these alongside the existing OkraLogo and BannerPattern
import { Twitter, Linkedin, Github, MessageSquare, type LucideProps } from "lucide-react";

export const SocialIcons = {
  Twitter: (props: LucideProps) => <Twitter {...props} />,
  LinkedIn: (props: LucideProps) => <Linkedin {...props} />,
  GitHub: (props: LucideProps) => <Github {...props} />,
  Slack: (props: LucideProps) => <MessageSquare {...props} />, // Using MessageSquare as a proxy for Slack
};

export const DecorativeProductShape = (props: React.SVGProps<SVGSVGElement>) => (
  <svg width="100" height="180" viewBox="0 0 100 180" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect width="100" height="180" rx="24" fill="#FBBF24" />
    <path d="M20 60L80 60" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
    <path d="M30 90L70 90" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
    <path d="M20 120L80 120" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
  </svg>
);


// --- 1. SVG Icons (Placeholders based on the image) ---

export const CalculatorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 14h.01M9 11h.01M12 11h.01M15 11h.01M5.75 3h12.5A2.75 2.75 0 0121 5.75v12.5A2.75 2.75 0 0118.25 21H5.75A2.75 2.75 0 013 18.25V5.75A2.75 2.75 0 015.75 3z" />
  </svg>
);

export const LendingIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    <circle cx="15.5" cy="15.5" r="2.5" fill="#a7f3d0" stroke="#10b981" strokeWidth={1.5} />
  </svg>
);

export const BusinessIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 20v-5" fill="#a7f3d0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20v-8" fill="#a7f3d0" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 20v-11" fill="#a7f3d0" />
  </svg>
);

// --- Helper Icon Components for Bank data circle---
export const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-emerald-500 bg-emerald-100 rounded-full p-0.5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

export const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// --- Helper Components for Animation & UI ---

// Wavy background for the card header
export const WavyBackground = () => (
  <svg className="absolute inset-0 w-full h-full text-indigo-500/10 -z-10"
    xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <defs>
      <pattern id="wavy-lines" patternUnits="userSpaceOnUse" width="40" height="40">
        <path d="M-10 20 Q 0 10 10 20 T 30 20" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#wavy-lines)" />
  </svg>
);